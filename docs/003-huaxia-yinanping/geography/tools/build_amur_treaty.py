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
    # Preserve the precision of the source outline and both common endpoints.
    return [list(ring.coords) for ring in (geometry.exterior, *geometry.interiors)]


def treaty_areas(transfer, river):
    west, south, east, _ = transfer.bounds
    # Extend the river across the generalized junction and out to sea. Close
    # the mask beyond the entire transfer area so the Primorye coast is intact.
    approach = (133.9, 47.6)
    mask = Polygon([(west - 1, south - 1), (west - 1, approach[1]), approach,
                    *river, (east + 1, river[-1][1]), (east + 1, south - 1)])
    crossings = mask.boundary.intersection(transfer.boundary)
    if crossings.geom_type != "MultiPoint" or len(crossings.geoms) != 2:
        raise ValueError("The Amur divider must cross the transfer outline exactly twice")
    north_bank = transfer.difference(mask)
    coast = transfer.intersection(mask)
    if any(part.geom_type != "Polygon" or not part.is_valid or part.area < 10
           for part in (north_bank, coast)):
        raise ValueError("Expected two connected treaty areas")
    if (north_bank.intersection(coast).area > 0 or
            north_bank.union(coast).symmetric_difference(transfer).area > 1e-10):
        raise ValueError("Treaty areas must partition the original transfer area")
    # Opposite bank from Aigun, and the coast at Vladivostok (Haishenwai).
    if not (north_bank.contains(Point(127.5, 51)) and coast.contains(Point(131.88, 43.12))):
        raise ValueError("The northern bank and the southern coast must be on opposite sides")
    return {"north": rings(north_bank), "east": rings(coast)}


def main(archive):
    compiled = (ROOT / "territory-changes.js").read_text(encoding="utf-8")
    shapes = json.loads(compiled.split("=", 1)[1].strip().removesuffix(";"))
    transfer = Polygon()
    for ring in shapes["amur-frontier"]["0-1"][0]["rings"]:
        transfer = transfer.symmetric_difference(make_valid(Polygon(ring)))
    output = treaty_areas(transfer, lower_amur(archive))
    (ROOT / "territory-amur-shapes.js").write_text(
        "// Generalized treaty illustration. See tools/build_amur_treaty.py and territory-data.md.\n"
        "window.TERRITORY_AMUR_EVIDENCE=" + json.dumps(output, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
