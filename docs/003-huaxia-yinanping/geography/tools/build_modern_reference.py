"""Build the atlas's fixed land reference from Natural Earth 5.1.1.

Usage: python tools/build_modern_reference.py ne_10m_admin_0_map_units.zip
Requires Shapely 2 and pyshp. The same source is used by the contemporary map.
"""

import json
import sys
from pathlib import Path

import shapefile
from shapely import make_valid, set_precision
from shapely.geometry import shape
from shapely.ops import unary_union

from build_late_territories import MAP_UNITS, MAP_UNITS_HASH, verify
from build_territories import coordinates, polygons


def build_reference(archive):
    verify(archive, MAP_UNITS_HASH)
    with shapefile.Reader(str(archive)) as reader:
        units = {
            record.record["GU_A3"]: make_valid(shape(record.shape.__geo_interface__))
            for record in reader.iterShapeRecords()
            if record.record["GU_A3"] in MAP_UNITS
        }
    if units.keys() != MAP_UNITS.keys():
        raise ValueError(f"Missing Natural Earth map units: {MAP_UNITS.keys() - units.keys()}")
    # Dissolve internal administrative edges. Keep smaller offshore rings at a
    # finer tolerance so the same overlay remains useful in local views.
    merged = unary_union(list(units.values()))
    land = sorted(polygons(merged), key=lambda part: part.area, reverse=True)
    outlines = [
        set_precision(part.simplify(0.022 if part.area >= 1 else 0.004, preserve_topology=True), 0.0001)
        for part in land
    ]
    return [
        {"coordinates": coordinates(part.exterior), "closed": True}
        for outline in outlines for part in polygons(outline)
    ]


def main(archive):
    records = build_reference(archive)
    destination = Path(__file__).resolve().parents[1] / "territory-modern-reference.js"
    compact = json.dumps(records, ensure_ascii=False, separators=(",", ":"))
    destination.write_text(
        "// Natural Earth 5.1.1, public domain. Locational reference. See territory-data.md.\n"
        "window.TERRITORY_MODERN_REFERENCE=" + compact + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
