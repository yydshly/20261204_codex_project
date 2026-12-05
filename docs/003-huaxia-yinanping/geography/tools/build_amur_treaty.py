"""Split the atlas's northeast transfer area at the lower Amur for the 1858 scene.

Run with Natural Earth's ne_10m_rivers_lake_centerlines.zip and Shapely/pyshp.
The original transfer area and the modern reference river are both generalized.
"""

import hashlib
import json
from pathlib import Path
import sys

import shapefile
from shapely import make_valid, set_precision
from shapely.geometry import Point, Polygon, shape
from shapely.ops import linemerge, substring, unary_union


ROOT = Path(__file__).resolve().parents[1]
RIVERS_SHA256 = "ded71b01870855ccfe19b51f2ec14c9bb48fae23c0e9f3c11974d426433b5c38"


def lower_amur(archive):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != RIVERS_SHA256:
        raise ValueError("Expected Natural Earth 5.0.0 rivers and lake centerlines")
    with shapefile.Reader(str(archive)) as data:
        lines = [shape(row.shape.__geo_interface__) for row in data.iterShapeRecords()
                 if row.record["name"] == "Amur"]
    river = linemerge(set_precision(unary_union(lines), 0.001))
    if river.geom_type != "LineString":
        raise ValueError("The lower Amur must contain a connected downstream centerline")
    if river.coords[0][0] > river.coords[-1][0]:
        river = river.reverse()
    junction = river.project(Point(135.04, 48.49))
    return list(substring(river, junction, river.length).simplify(0.04).coords)


def rings(geometry):
    parts = [geometry] if geometry.geom_type == "Polygon" else list(geometry.geoms)
    return [[[round(x, 3), round(y, 3)] for x, y in ring.coords]
            for part in parts if part.geom_type == "Polygon" and part.area > 0.035
            for ring in (part.exterior, *part.interiors)]


def main(archive):
    compiled = (ROOT / "territory-changes.js").read_text(encoding="utf-8")
    shapes = json.loads(compiled.split("=", 1)[1].strip().removesuffix(";"))
    transfer = Polygon()
    for ring in shapes["amur-frontier"]["0-1"][0]["rings"]:
        transfer = transfer.symmetric_difference(make_valid(Polygon(ring)))
    river = lower_amur(archive)
    # The clipping envelope closes away from the east-bank change; its river edge
    # follows the lower Amur from the Ussuri junction to the estuary.
    east_bank = Polygon([(131, 39), (132, 45), (133.9, 47.6), *river,
                         (150, river[-1][1]), (151, 39)])
    east = transfer.intersection(east_bank)
    north = transfer.difference(east_bank)
    if east.area < 10 or north.area < 10:
        raise ValueError("Both treaty areas must have a substantial mapped extent")
    output = {"north": rings(north), "east": rings(east)}
    (ROOT / "territory-amur-shapes.js").write_text(
        "// Generalized treaty illustration. See tools/build_amur_treaty.py and territory-data.md.\n"
        "window.TERRITORY_AMUR_EVIDENCE=" + json.dumps(output, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
