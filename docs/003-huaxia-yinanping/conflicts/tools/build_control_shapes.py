"""Extract East Asia theater snapshots from the verified Cliopatria archive.

Run with the archive path as the sole argument. Requires Shapely 2.
The generated JS lets the theater maps display the data with no network requests.
"""

import hashlib
import json
import sys
import zipfile
from pathlib import Path

from shapely import make_valid
from shapely.geometry import box, shape
from shapely.ops import unary_union

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parents[2] / "geography" / "tools"))
from build_territories import SOURCE_HASH, coordinates, polygons

EAST_ASIA = box(71, 15, 144, 57)
NORTH_CHINA = ["Northern Song", "Liao Dynasty"]
SONG_XIA = ["Northern Song", "Western Xia", "Liao Dynasty"]
SONG_JIN = ["Southern Song", "Great Jin", "Western Xia"]
MING_QING = ["Ming Dynasty", "Later Jin Dynasty"]
SOUTHERN_MING = ["Qing Dynasty", "Southern Ming"]
RESISTANCE = ["Republic of China", "Empire of Japan"]
SLICES = {
    979: NORTH_CHINA, 986: NORTH_CHINA, 1005: NORTH_CHINA,
    1037: SONG_XIA, 1044: SONG_XIA, 1082: ["Northern Song", "Western Xia"], 1142: SONG_JIN,
    1630: MING_QING, 1643: MING_QING, 1645: SOUTHERN_MING, 1662: SOUTHERN_MING,
    1931: RESISTANCE, 1933: RESISTANCE,
    1936: RESISTANCE, 1938: RESISTANCE, 1943: RESISTANCE, 1944: RESISTANCE,
    1946: ["Republic of China"],
}


def extract(archive):
    digest = hashlib.sha256()
    with archive.open("rb") as source:
        for block in iter(lambda: source.read(1 << 20), b""):
            digest.update(block)
    if digest.hexdigest() != SOURCE_HASH:
        raise ValueError("Expected the verified Cliopatria v0.2.1 archive")

    slices = {year: {name: [] for name in names} for year, names in SLICES.items()}
    with zipfile.ZipFile(archive) as zipped, zipped.open(zipped.namelist()[0]) as source:
        for line in source:
            if not line.startswith(b'{ "type": "Feature"'):
                continue
            props = json.loads(line.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            if props["Type"] != "POLITY":
                continue
            name, start, end = props["Name"], props["FromYear"], props["ToYear"]
            years = [year for year in slices if name in slices[year] and start <= year <= end]
            if not years:
                continue
            geometry = shape(json.loads(line.rstrip().rstrip(b","))["geometry"])
            clipped = make_valid(geometry).intersection(EAST_ASIA)
            for year in years:
                slices[year][name].append((start, end, clipped))

    output = {}
    for year, groups in slices.items():
        output[year] = {}
        for name, records in groups.items():
            if not records:
                raise ValueError(f"No source record for {name}, {year}")
            combined = unary_union([geometry for _, _, geometry in records])
            simplified = combined.simplify(.026, preserve_topology=True)
            rings = [coordinates(ring) for polygon in polygons(simplified) for ring in [polygon.exterior, *polygon.interiors]]
            if not rings:
                raise ValueError(f"No East Asia geometry for {name}, {year}")
            ranges = sorted({(start, end) for start, end, _ in records})
            output[year][name] = {"ranges": ranges, "rings": rings}
    return output


if __name__ == "__main__":
    geometries = extract(Path(sys.argv[1]))
    payload = json.dumps(geometries, ensure_ascii=False, separators=(",", ":"))
    path = HERE.parents[1] / "control-shapes.js"
    path.write_text("// Cliopatria v0.2.1, CC BY 4.0. See the conflict atlas README.\n"
                    f"window.ConflictAtlas.areaShapes = {payload};\n", encoding="utf-8")
