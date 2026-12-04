"""Build the 960 and end-of-979 Northern Song chapter from Cliopatria v0.2.1.

Run: python tools/build_northern_song_territories.py /path/to/cliopatria.geojson.zip
The 980 source slice is the first to reflect all surrenders completed in 979.
"""

import hashlib
import json
import sys
from pathlib import Path
from zipfile import ZipFile

from shapely import box, make_valid, set_precision
from shapely.geometry import shape
from shapely.ops import unary_union

from build_territories import SOURCE_HASH, convert, coordinates, polygons


NAMES = {
    "Later Zhou": "后周", "Northern Han": "北汉", "Later Shu": "后蜀", "Jingnan": "荆南",
    "Southern Tang": "南唐", "Wuyue": "吴越", "Southern Han": "南汉", "Northern Song": "北宋",
    "Liao Dynasty": "辽", "Kingdom of Dali": "大理",
}
SOUTHERN_POLITIES = ("Later Shu", "Jingnan", "Southern Tang", "Wuyue", "Southern Han")
SLICES = {
    960: ("Later Zhou", *SOUTHERN_POLITIES, "Northern Han", "Liao Dynasty", "Kingdom of Dali"),
    980: ("Northern Song", "Liao Dynasty", "Kingdom of Dali"),
}
DESTINATION = Path(__file__).resolve().parents[1] / "territory-era-northern-song-shapes.js"


def read_years(archive):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SOURCE_HASH:
        raise ValueError("Expected the official v0.2.1 Cliopatria archive")
    records = {year: {name: [] for name in names} for year, names in SLICES.items()}
    with ZipFile(archive) as archive_zip, archive_zip.open(archive_zip.namelist()[0]) as rows:
        for row in rows:
            if not row.startswith(b'{ "type": "Feature"'):
                continue
            props = json.loads(row.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            if props["Type"] != "POLITY":
                continue
            name = props["Name"]
            for year, entries in records.items():
                if name in entries and props["FromYear"] <= year <= props["ToYear"]:
                    entries[name].append(make_valid(shape(json.loads(row.rstrip().rstrip(b","))["geometry"])))
    for year, entries in records.items():
        if not all(entries.values()):
            raise ValueError(f"Incomplete source slice: {year}")
    return records


def simplify(geometry):
    return set_precision(geometry.simplify(.018, preserve_topology=True), .0001)


def area(geometry, label):
    regions = sorted(polygons(simplify(geometry)), key=lambda region: region.area, reverse=True)
    rings = [coordinates(ring) for region in regions if region.area >= .025
             for ring in (region.exterior, *region.interiors)]
    return {"label": label, "kind": "gain", "rings": rings}


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def main(archive):
    records = read_years(archive)
    shapes = {
        979 if year == 980 else year: [convert(records[year][name], name, year, label=NAMES[name]) for name in names]
        for year, names in SLICES.items()
    }
    before = {name: simplify(unary_union(features)) for name, features in records[960].items()}
    after = {name: simplify(unary_union(features)) for name, features in records[980].items()}
    song = after["Northern Song"]
    annexed = song.difference(before["Later Zhou"]).difference(after["Liao Dynasty"])
    south = annexed.intersection(unary_union([before[name] for name in SOUTHERN_POLITIES]))
    north = song.intersection(before["Northern Han"]).difference(after["Liao Dynasty"])
    gain = [area(south, "荆湖、后蜀、南唐、南汉与吴越等地并入宋的年图范围"),
            area(north, "北汉原有辖区并入宋的年图范围")]
    # Mark an existing shared stretch near the Hebei plain, south of Yan/Yun.
    border = song.boundary.intersection(after["Liao Dynasty"].buffer(.02)).intersection(box(114, 38, 118, 39))
    paths = [line for line in getattr(border, "geoms", [border]) if line.geom_type == "LineString"]
    frontier = coordinates(max(paths, key=lambda line: line.length))
    DESTINATION.write_text(
        "// Cliopatria v0.2.1 (CC BY 4.0), 960 and 980 source slices. See territory-data.md.\n"
        f"Object.assign(window.TERRITORY_SHAPES, {encode(shapes)});\n"
        f"window.TERRITORY_NORTHERN_SONG_GEOMETRY = {encode({'gain': gain, 'frontier': frontier})};\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
