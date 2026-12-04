"""Extract time slices from the published Cliopatria v0.2.1 GeoJSON zip.

Run: python tools/build_territories.py /path/to/cliopatria.geojson.zip
Requires Shapely 2. Data source, version and terms are in ../territory-data.md.
"""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

from shapely import make_valid, set_precision
from shapely.geometry import shape
from shapely.ops import unary_union


SOURCE_HASH = "e10a4e429fca708788ff9e7572a95fce801fae55852d217cffabc1c59cd4eed4"
SLICES = {
    -200: ["Han Dynasty", "Xiongnu", "Nanyue"],
    -50: ["Han Dynasty", "Xiongnu", "Wusun"],
    180: ["Han Dynasty", "Xianbei"],
    250: ["Cao Wei", "Shu Han", "Eastern Wu"],
    587: ["Sui Dynasty", "Chen Dynasty"],
    600: ["Sui Dynasty"],
    750: ["Tang Dynasty", "Tibetan Empire", "Balhae"],
    923: ["Former Shu", "Southern Wu", "Wuyue", "Min", "Southern Chu", "Southern Han",
          "Qi Kingdom", "Liao Dynasty", "Balhae"],
    1100: ["Northern Song", "Liao Dynasty", "Western Xia", "Kingdom of Dali"],
    1142: ["Southern Song", "Great Jin", "Western Xia", "Kingdom of Dali"],
    1300: ["Yuan Dynasty", "Chagatai Khanate"],
    1420: ["Ming Dynasty", "Northern Yuan", "Tibet"],
    1630: ["Ming Dynasty", "Later Jin Dynasty"],
    1700: ["Qing Dynasty", "Dzungar Khanate", "Tibet"],
    1740: ["Qing Dynasty", "Dzungar Khanate", "Tibet"],
    1790: ["Qing Dynasty", "Tibet"],
    1855: ["Qing Dynasty", "Russian Empire"],
    1870: ["Qing Dynasty", "Russian Empire"],
    1894: ["Qing Dynasty", "Empire of Japan"],
    1900: ["Qing Dynasty", "Empire of Japan"],
    1946: ["Republic of China"],
    1948: ["Republic of China", "Communist Party of China"],
    1955: ["People's Republic of China", "Republic of China"],
}
LABELS = {
    "Han Dynasty": "汉", "Xiongnu": "匈奴", "Wusun": "乌孙", "Nanyue": "南越", "Xianbei": "鲜卑",
    "Cao Wei": "魏", "Shu Han": "蜀汉", "Eastern Wu": "吴", "Sui Dynasty": "隋",
    "Chen Dynasty": "陈", "Tang Dynasty": "唐", "Tibetan Empire": "吐蕃", "Balhae": "渤海",
    "Former Shu": "前蜀", "Southern Wu": "吴", "Wuyue": "吴越", "Min": "闽",
    "Southern Chu": "马楚", "Southern Han": "南汉", "Qi Kingdom": "岐",
    "Northern Song": "北宋", "Liao Dynasty": "辽", "Western Xia": "西夏", "Kingdom of Dali": "大理",
    "Southern Song": "南宋", "Great Jin": "金", "Yuan Dynasty": "元", "Chagatai Khanate": "察合台汗国",
    "Ming Dynasty": "明", "Northern Yuan": "北元", "Later Jin Dynasty": "后金",
    "Qing Dynasty": "清", "Dzungar Khanate": "准噶尔汗国", "Russian Empire": "俄国",
    "Tibet": "西藏地方", "Empire of Japan": "日本", "Republic of China": "中华民国政府施政区",
    "Communist Party of China": "中共控制区", "People's Republic of China": "中华人民共和国施政区",
}


def polygons(geometry):
    if geometry.geom_type == "Polygon" and not geometry.is_empty:
        yield geometry
    elif hasattr(geometry, "geoms"):
        for part in geometry.geoms:
            yield from polygons(part)


def coordinates(ring):
    return [[round(x, 4), round(y, 4)] for x, y in ring.coords]


def convert(shapes, name, year, *, label=None):
    geometry = unary_union([make_valid(g) if not g.is_valid else g for g in shapes])
    # Topology-preserving simplification, to roughly 1–2 km at these latitudes.
    geometry = set_precision(geometry.simplify(0.018, preserve_topology=True), 0.0001)
    regions = sorted(polygons(geometry), key=lambda p: p.area, reverse=True)
    rings = [coordinates(r) for region in regions for r in (region.exterior, *region.interiors)]
    anchor = regions[0].representative_point()
    if label is None:
        label = ("西汉" if year < 0 else "东汉") if name == "Han Dynasty" else LABELS[name]
    return {"id": name, "label": label, "anchor": [round(anchor.x, 4), round(anchor.y, 4)], "rings": rings}


def collect_slices(archive, slices):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SOURCE_HASH:
        raise ValueError("Expected the official v0.2.1 cliopatria.geojson.zip")
    records = {year: {name: [] for name in names} for year, names in slices.items()}
    with zipfile.ZipFile(archive) as zipped, zipped.open(zipped.namelist()[0]) as features:
        for line in features:
            # The published file puts each feature on a single line.
            if not line.startswith(b'{ "type": "Feature"'):
                continue
            attributes = json.loads(line.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            name = attributes["Name"]
            if attributes["Type"] != "POLITY":
                continue
            years = [y for y in records if name in records[y] and attributes["FromYear"] <= y <= attributes["ToYear"]]
            if years:
                feature = json.loads(line.rstrip().rstrip(b","))
                geometry = shape(feature["geometry"])
                for y in years:
                    records[y][name].append(geometry)
    for year, groups in records.items():
        if not all(groups.values()):
            raise ValueError(f"Missing records at {year}: {[key for key, value in groups.items() if not value]}")
    return records


def main(archive):
    records = collect_slices(archive, SLICES)
    output = {year: [convert(groups[name], name, year) for name in SLICES[year]] for year, groups in records.items()}
    destination = Path(__file__).resolve().parents[1] / "territory-shapes.js"
    compact = json.dumps(output, ensure_ascii=False, separators=(",", ":"))
    destination.write_text("// Derived from Cliopatria v0.2.1, CC BY 4.0. See territory-data.md.\n"
                           + "window.TERRITORY_SHAPES=" + compact + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
