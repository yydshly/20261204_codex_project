"""Extract time slices from the published Cliopatria v0.2.1 GeoJSON zip.

Run: python tools/build_territories.py /path/to/cliopatria.geojson.zip
Run build_late_territories.py first if the Natural Earth map units have changed.
Requires Shapely 2. Data source, version and terms are in ../territory-data.md.
"""
import hashlib
import json
import sys
import zipfile
from functools import lru_cache
from pathlib import Path

from shapely import make_valid, set_precision
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.ops import linemerge, substring, unary_union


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


def correct_strait_maps(maps, contemporary=None):
    # Cliopatria v0.2.1 repeats a seven-part 1950 ROC geometry through 2023.
    # Of these parts only Taiwan applies to the post-1950 samples below. The
    # other six overlap mainland administration, including Hainan and Zhoushan.
    # Keep the early 1950 sample intact. Kinmen and Matsu use separate markers.
    if contemporary is None:
        path = Path(__file__).resolve().parents[1] / "territory-era-late-shapes.js"
        text = path.read_text(encoding="utf-8").split("Object.assign(window.TERRITORY_SHAPES,", 1)[1]
        contemporary = json.loads(text.strip().removesuffix(");"))["contemporary"]
    # Use whole Natural Earth land components for the Penghu islands. The
    # selection window is not used to draw any administrative boundary.
    tw = next(item for item in contemporary if item["id"] == "TWN")
    window = box(119.3, 23.1, 119.85, 23.9)
    penghu = [part for ring in tw["rings"] if window.covers(part := Polygon(ring))]
    if not any(part.covers(Point(119.57, 23.57)) for part in penghu):
        raise ValueError("Expected a Natural Earth land component containing Magong")
    taipei = Point(121.52, 25.04)
    for year in (1955, 1996, 1998, 2000):
        if year not in maps:
            continue
        groups = maps[year]
        island = [part for g in groups["Republic of China"] for part in polygons(g) if part.contains(taipei)]
        if len(island) != 1:
            raise ValueError(f"Expected one Taiwan outline in {year}")
        groups["Republic of China"] = island + penghu


def convert(shapes, name, year, *, label=None):
    geometry = unary_union([make_valid(g) if not g.is_valid else g for g in shapes])
    # Topology-preserving simplification, to roughly 1–2 km at these latitudes.
    geometry = set_precision(geometry.simplify(0.018, preserve_topology=True), 0.0001)
    regions = sorted(polygons(geometry), key=lambda p: p.area, reverse=True)
    rings = [coordinates(r) for region in regions for r in (region.exterior, *region.interiors)]
    align_aigun(rings, year, name)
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


@lru_cache(maxsize=1)
def amur_river():
    raw = (Path(__file__).resolve().parents[1] / "basemap.js").read_text(encoding="utf-8")
    lines, _ = json.JSONDecoder().raw_decode(raw.split("rivers:", 1)[1].lstrip())
    return linemerge([r["path"] for r in lines if r["name"] in {"Amur", "Heilong Jiang"}])


def align_aigun(rings, year, name):
    # Cliopatria reuses one generalized bend for both sides of the Amur.
    # Match its vertex in the detailed and overview grids. Occupation outlines
    # crossing the river (1900 and 1946) and modern map units do not match.
    if not isinstance(year, int) or year < 1860:
        return 0
    if [127.4848, 49.7807] not in rings[0] and [127.485, 49.781] not in rings[0]:
        return 0
    # Keep the historical outline outside the two nearest river crossings.
    river = amur_river()
    site = Point(127.49, 49.978)
    shell = LineString(rings[0])
    cuts = sorted(river.project(p) for p in river.intersection(shell).geoms)
    position = river.project(site)
    reach = substring(river, max(t for t in cuts if t < position), min(t for t in cuts if t > position))
    a, b = (shell.project(Point(p)) for p in (reach.coords[0], reach.coords[-1]))
    if reach.length > 1 or abs(a - b) > 1:
        raise ValueError(f"Unexpected Amur reach at Aigun in {year}, {name}")
    vertices = (coordinates(substring(shell, 0, min(a, b)))[:-1] +
                coordinates(reach if a < b else reach.reverse()) +
                coordinates(substring(shell, max(a, b), shell.length))[1:])
    area = Polygon(vertices)
    left_bank = name in {"Russian Empire", "Union of Soviet Socialist Republics", "Russian Federation"}
    if not area.is_valid or area.contains(site) == left_bank:
        raise ValueError(f"Wrong bank at Aigun in {year}, {name}")
    rings[0] = vertices
    return area.area - Polygon(shell).area


def main(archive):
    records = collect_slices(archive, SLICES)
    correct_strait_maps(records)
    output = {year: [convert(groups[name], name, year) for name in SLICES[year]] for year, groups in records.items()}
    destination = Path(__file__).resolve().parents[1] / "territory-shapes.js"
    compact = json.dumps(output, ensure_ascii=False, separators=(",", ":"))
    destination.write_text("// Cliopatria v0.2.1, CC BY 4.0. Penghu, Aigun river bend: Natural Earth, public domain. See territory-data.md.\n"
                           + "window.TERRITORY_SHAPES=" + compact + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
