import json
import os
import sys
import tempfile
from pathlib import Path

import shapefile
from shapely.geometry import Point, shape
from shapely.strtree import STRtree


def main():
    if len(sys.argv) != 2:
        raise SystemExit("用法: python check-coastline.py ne_10m_land.zip")
    cache = Path(os.environ.get("HUAXIA_AUDIT_CACHE", Path(tempfile.gettempdir()) / "huaxia-003-audit"))
    input_path = Path(sys.argv[1])
    if not input_path.is_file():
        raise SystemExit("找不到 Natural Earth 陆地矢量文件")
    with shapefile.Reader(str(input_path)) as land:
        land_index = STRtree([shape(feature.__geo_interface__) for feature in land.shapes()])
    entries = json.loads((cache / "inventory.json").read_text(encoding="utf-8"))
    results = {}
    for entry in entries:
        for place in entry["emotion"]["visit"]:
            coordinates = place["coords"]
            key = "|".join([place["name"], *(format(value, "g") for value in coordinates)])
            outside = not land_index.query(Point(*coordinates), predicate="intersects").size
            results.setdefault(entry["id"], {})[key] = "陆地线外" if outside else "陆地线内"
    (cache / "coastline.json").write_text(json.dumps(results, ensure_ascii=False), encoding="utf-8")
    print(f"{len(entries)} 篇；陆地线外 {sum(v == '陆地线外' for row in results.values() for v in row.values())} 处，须结合海岸变化、地名和名录复核")


if __name__ == "__main__":
    main()
