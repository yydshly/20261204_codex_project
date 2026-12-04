"""Extract the 400 mm CHELSA bio12 contour for the atlas in WGS84.

Requires requests, numpy, contourpy and shapely. Only reads HTTP byte ranges
for the latitude band that intersects the atlas.
"""

from concurrent.futures import ThreadPoolExecutor
import json
import math
from pathlib import Path
import struct
import zlib

import contourpy
import numpy as np
import requests
from shapely.geometry import LineString


URL = ("https://os.zhdk.cloud.switch.ch/chelsav2/GLOBAL/climatologies/1981-2010/"
       "bio/CHELSA_bio12_1981-2010_V.2.1.tif")


def get_bytes(start, last):
    with requests.get(URL, params={"range": f"{start}-{last}"},
                      headers={"Range": f"bytes={start}-{last}", "Accept-Encoding": "identity"},
                      timeout=70, stream=True) as response:
        response.raise_for_status()
        if response.status_code != 206 or not response.headers.get("Content-Range", "").startswith(f"bytes {start}-{last}/"):
            raise ValueError("CHELSA server did not return the requested TIFF byte range")
        return response.content


def extract_samples():
    header = get_bytes(0, 524287)
    signature, version, offset = struct.unpack_from("<2sHI", header)
    if (signature, version) != (b"II", 42):
        raise ValueError("Expected a classic little-endian TIFF")
    count, = struct.unpack_from("<H", header, offset)
    tags = {}
    for index in range(count):
        tag, field_type, length, pointer = struct.unpack_from("<HHII", header, offset + 2 + index * 12)
        tags[tag] = (field_type, length, pointer)
    if [tags[tag][2] for tag in (258, 259, 278, 317)] != [16, 8, 1, 2]:
        raise ValueError("Expected uint16 Deflate strips with horizontal prediction")
    columns, rows = tags[256][2], tags[257][2]
    strip_offsets = np.frombuffer(header, dtype="<u4", count=rows, offset=tags[273][2])
    strip_lengths = np.frombuffer(header, dtype="<u4", count=rows, offset=tags[279][2])
    step_x, step_y, _ = struct.unpack_from("<ddd", header, tags[33550][2])
    px, py, _, lon0, lat0, _ = struct.unpack_from("<dddddd", header, tags[33922][2])
    west, south, east, north = 82, 26, 128, 53
    x_indices = np.arange(math.floor((west - lon0) / step_x + px),
                          math.ceil((east - lon0) / step_x + px), 6)
    y_indices = np.arange(math.floor((lat0 - north) / step_y + py),
                          math.ceil((lat0 - south) / step_y + py), 6)
    sample_batches = [part for part in np.array_split(y_indices, 16) if len(part)]

    def read_strip_group(samples):
        start = int(strip_offsets[samples].min())
        last = int((strip_offsets[samples] + strip_lengths[samples]).max()) - 1
        raw = get_bytes(start, last)
        data = []
        for row in samples:
            first = int(strip_offsets[row]) - start
            values = np.frombuffer(zlib.decompress(raw[first:first + int(strip_lengths[row])]), dtype="<u2")
            if len(values) != columns:
                raise ValueError(f"Invalid CHELSA strip at row {row}")
            selected = np.cumsum(values, dtype=np.uint16)[x_indices]
            # CHELSA bio12 encodes tenths of kg/m² (mm of water), with a uint16 no-data marker.
            data.append(np.where(selected == 65535, np.nan, selected * .1))
        return data

    with ThreadPoolExecutor(max_workers=6) as pool:
        grid = np.concatenate(list(pool.map(read_strip_group, sample_batches)), axis=0)
    return (lon0 + (x_indices + .5 - px) * step_x,
            lat0 - (y_indices + .5 - py) * step_y, grid)


def main():
    longitudes, latitudes, grid = extract_samples()
    contours = contourpy.contour_generator(x=longitudes, y=latitudes, z=grid).lines(400)
    paths = []
    for coordinates in contours:
        line = LineString(coordinates)
        if line.is_ring or line.length < 2.1:
            continue
        paths.append(line.simplify(.09, preserve_topology=False))
    paths.sort(key=lambda line: line.length, reverse=True)
    if not paths:
        raise ValueError("No regional 400 mm contour was extracted")
    output = [[(round(x, 4), round(y, 4)) for x, y in path.coords] for path in paths]
    path = Path(__file__).resolve().parents[1] / "territory-climate.js"
    path.write_text("// CHELSA v2.1 bio12, 1981–2010, CC0. See tools/build_rain_contours.py.\n"
                    "window.TERRITORY_RAIN_400 = " + json.dumps(output, separators=(",", ":")) + ";\n",
                    encoding="utf-8")
    print(f"{len(output)} contour lines, {sum(map(len, output))} vertices")


if __name__ == "__main__":
    main()
