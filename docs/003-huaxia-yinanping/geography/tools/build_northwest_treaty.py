"""Build the late Qing northwest treaty chapter from Cliopatria v0.2.1.

Run with the published cliopatria.geojson.zip as the only argument. The 1881
scene illustrates the settlement after local surveys, using the 1885 outlines.
The area overlays are comparisons of historical reconstructions, not surveys.
"""

import hashlib
import json
import sys
from pathlib import Path
from zipfile import ZipFile

from shapely import box, make_valid
from shapely.geometry import shape
from shapely.ops import unary_union

from build_territories import SOURCE_HASH, convert, coordinates, polygons


QING = "Qing Dynasty"
RUSSIA = "Russian Empire"
KOKAND = "Khanate of Kokand"
LABELS = {QING: "清", RUSSIA: "俄罗斯帝国", KOKAND: "浩罕汗国"}
SLICES = {1820: (QING,), 1860: (QING, RUSSIA, KOKAND), 1871: (QING, RUSSIA, KOKAND),
          1881: (RUSSIA,), 1885: (QING, RUSSIA)}


def read_slices(archive):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SOURCE_HASH:
        raise ValueError("Expected the official Cliopatria v0.2.1 cliopatria.geojson.zip")
    slices = {(year, polity): [] for year, polities in SLICES.items() for polity in polities}
    with ZipFile(archive) as zipped, zipped.open(zipped.namelist()[0]) as rows:
        for row in rows:
            if not row.startswith(b'{ "type": "Feature"'):
                continue
            props = json.loads(row.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            if props["Type"] != "POLITY":
                continue
            matches = [key for key in slices if key[1] == props["Name"] and props["FromYear"] <= key[0] <= props["ToYear"]]
            if matches:
                geometry = make_valid(shape(json.loads(row.rstrip().rstrip(b","))["geometry"]))
                for key in matches:
                    slices[key].append(geometry)
    if not all(slices.values()):
        raise ValueError("One of the required northwest slices or polities is missing")
    return {key: unary_union(parts) for key, parts in slices.items()}


def clipped_line(geometry, bounds):
    part = geometry.boundary.intersection(box(*bounds))
    lines = [part] if part.geom_type == "LineString" else [line for line in part.geoms if line.geom_type == "LineString"]
    line = max(lines, key=lambda item: item.length)
    return coordinates(line.simplify(0.021))


def area_rings(geometry, minimum_area):
    return [coordinates(ring) for part in polygons(geometry.simplify(0.02, preserve_topology=True))
            if part.area >= minimum_area for ring in (part.exterior, *part.interiors)]


def main(archive):
    shapes = read_slices(archive)
    before_outer = shapes[1820, QING]
    after_qing = shapes[1885, QING]
    after_russia = shapes[1885, RUSSIA]
    occupation = shapes[1881, RUSSIA]
    maps = {
        1860: [convert([shapes[1860, name]], name, 1860, label=LABELS[name]) for name in SLICES[1860]],
        1871: [convert([shapes[1871, name]], name, 1871, label=LABELS[name]) for name in SLICES[1871]],
        1881: [convert([shapes[1885, name]], name, 1885, label=LABELS[name]) for name in SLICES[1885]],
    }
    northwest = box(70, 39.8, 90, 53)
    upper_ili = box(78.5, 42.5, 84.8, 45.2)
    outward_loss = before_outer.intersection(after_russia).difference(after_qing).intersection(northwest)
    restored_ili = occupation.intersection(after_qing).difference(after_russia).intersection(upper_ili)
    occupied_ili = (shapes[1871, RUSSIA].difference(shapes[1860, RUSSIA])
                   .intersection(before_outer).intersection(upper_ili))
    evidence = {
        "oldEdge": clipped_line(before_outer, (72, 41, 85, 51)),
        "iliEdge": clipped_line(after_qing, (79.8, 43.8, 80.8, 44.85)),
        "lossRings": area_rings(outward_loss, 0.08),
        "occupiedRings": area_rings(occupied_ili, 0.022),
        "returnRings": area_rings(restored_ili, 0.022),
    }
    if not all(evidence.values()):
        raise ValueError("The treaty overlays must all retain visible geometry")
    destination = Path(__file__).resolve().parents[1] / "territory-era-northwest-shapes.js"
    compact = {"ensure_ascii": False, "separators": (",", ":")}
    destination.write_text(
        "// Cliopatria v0.2.1, CC BY 4.0. See tools/build_northwest_treaty.py and the chapter sources.\n"
        f"Object.assign(window.TERRITORY_SHAPES,{json.dumps(maps, **compact)});\n"
        f"window.TERRITORY_NORTHWEST_EVIDENCE={json.dumps(evidence, **compact)};\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
