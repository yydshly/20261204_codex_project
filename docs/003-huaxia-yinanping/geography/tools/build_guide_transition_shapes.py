"""Extract guide-only historical map slices. Pass the Cliopatria v0.2.1 zip."""

import json
import sys
from pathlib import Path

from shapely import make_valid, symmetric_difference_all
from shapely.geometry import Point, Polygon, box
from shapely.ops import unary_union
from build_territories import collect_slices, convert, polygons


LABELS = {
    -460: {"Jin": "晋", "Qin": "秦", "Chu": "楚", "Qi": "齐", "Yan": "燕"},
    -400: {"Zhao": "赵", "Wei": "魏", "Han": "韩", "Qin": "秦", "Chu": "楚", "Qi": "齐", "Yan": "燕"},
    -112: {"Han Dynasty": "西汉", "Nanyue": "南越", "Xiongnu": "匈奴"},
    -110: {"Han Dynasty": "西汉", "Xiongnu": "匈奴"},
    -203: {"Han": "汉王刘邦", "Western Chu": "西楚"},
    -202: {"Han Dynasty": "西汉", "Nanyue": "南越", "Xiongnu": "匈奴"},
    22: {"Xin Dynasty": "新", "Xiongnu": "匈奴"},
    37: {"Han Dynasty": "东汉", "Xiongnu": "匈奴"},
    265: {"Western Jin": "西晋", "Eastern Wu": "孙吴"},
    283: {"Western Jin": "西晋"},
    576: {"Northern Zhou": "北周", "Northern Qi": "北齐", "Chen Dynasty": "陈"},
    577: {"Northern Zhou": "北周", "Chen Dynasty": "陈"},
    617: {"Sui Dynasty": "隋"},
    623: {"Sui Dynasty": "隋残余势力", "Tang Dynasty": "唐"},
    628: {"Tang Dynasty": "唐"},
    1115: {"Liao Dynasty": "辽", "Northern Song": "北宋", "Western Xia": "西夏", "Kingdom of Dali": "大理"},
    1126: {"Great Jin": "金", "Northern Song": "北宋", "Western Xia": "西夏", "Kingdom of Dali": "大理"},
    1139: {"Great Jin": "金", "Southern Song": "南宋", "Western Xia": "西夏", "Kingdom of Dali": "大理"},
    1206: {"Mongol Empire": "大蒙古国", "Great Jin": "金", "Southern Song": "南宋", "Western Xia": "西夏", "Kingdom of Dali": "大理"},
    1272: {"Mongol Empire": "元及其他蒙古政权", "Southern Song": "南宋"},
    1619: {"Later Jin Dynasty": "后金", "Ming Dynasty": "明"},
    1636: {"Later Jin Dynasty": "清", "Ming Dynasty": "明"},
    1645: {"Qing Dynasty": "清", "Southern Ming": "南明"},
    1910: {"Qing Dynasty": "清", "Empire of Japan": "日本", "Russian Empire": "俄国"},
    1936: {"Republic of China": "中国方面", "Empire of Japan": "日本帝国及其控制区"},
    1944: {"Republic of China": "中国方面", "Empire of Japan": "日本帝国及其控制区"},
    1946: {"Republic of China": "国民政府控制区", "Communist Party of China": "中共控制区"},
    1948: {"Republic of China": "国民政府控制区", "Communist Party of China": "中共控制区"},
    1949: {"Republic of China": "国民政府控制区", "Communist Party of China": "中共领导一方控制区"},
    1950: {"Republic of China": "中华民国政府管辖区", "People's Republic of China": "中华人民共和国"},
}


def overlap(maps, before, after, label):
    old, new = (unary_union([make_valid(g) for g in maps[year][name]]) for year, name in (before, after))
    matched = convert([old.intersection(new)], "transfer", after[0], label=label)
    return [{"label": label, "rings": matched["rings"], "kind": "transfer"}]


def rendered_area(item):
    """Match the map's even-odd fill, including islands and interior holes."""
    return symmetric_difference_all([make_valid(Polygon(ring)) for ring in item["rings"]])


def occupation_change(shapes):
    # Both dates already use the same mainland/Hainan coastal clip. Subtract
    # the outlines as rendered, without simplifying their shared edges again.
    def outline(year, key):
        return rendered_area(next(item for item in shapes[year] if item["id"] == key))

    occupied = outline(1944, "Occupation in China").difference(outline(1936, "Occupation in China"))
    gained = occupied.intersection(outline(1936, "Republic of China"))
    # Preserve intersections between already rounded outlines. A second grid
    # snap could move vertices across the edge of the occupation layer.
    parts = sorted(polygons(gained), key=lambda p: p.area, reverse=True)
    rings = [list(r.coords) for part in parts for r in (part.exterior, *part.interiors)]
    return [{"label": "1936—1944年例显示的新增日军控制范围", "rings": rings, "kind": "transfer"}]


def postwar_shapes(maps, shapes, geography):
    # The coastlines group the published wartime polygons by geographic area.
    # They do not supply historical borders or front lines.
    text = geography.read_text(encoding="utf-8").split("Object.assign(window.TERRITORY_SHAPES,", 1)[1]
    geographies = json.loads(text.strip().removesuffix(");"))["contemporary"]
    units = {
        item["id"]: rendered_area(item)
        for item in geographies if item["id"] in {"CHN", "TWN"}
    }
    mainland = units["CHN"]
    taiwan = units["TWN"].intersection(box(119.08, 21.6, 122.15, 25.5))
    hainan = next(part for part in polygons(mainland) if part.covers(Point(109.6, 19.22)))
    shapes["postwar-geography"] = [
        convert([taiwan], "Taiwan-Penghu", 1945, label="台湾、澎湖"),
        convert([hainan], "Hainan-Island", 1950, label="海南岛"),
    ]

    def area(year, name):
        return unary_union([make_valid(geometry) for geometry in maps[year][name]])

    china_coast = unary_union([mainland.buffer(0.025), taiwan.buffer(0.025)])
    for year in (1936, 1944):
        japan = area(year, "Empire of Japan")
        partitions = [
            ("Occupation in China", "大陆及海南日占区", japan.intersection(mainland)),
            ("Japan outside mainland and Taiwan", "日本本土及其他控制区", japan.difference(china_coast)),
        ]
        shapes[year].extend(convert([geometry], key, year, label=label) for key, label, geometry in partitions)
    transfer = (area(1949, "Communist Party of China").difference(area(1948, "Communist Party of China"))
                .intersection(area(1948, "Republic of China")).intersection(mainland))
    changed = convert([transfer], "civil-control-change", 1949, label="1948—1949年例显示的控制变化")
    return [{"label": changed["label"], "rings": changed["rings"], "kind": "transfer"}]


def main(source):
    maps = collect_slices(source, LABELS)
    shapes = {
        year: [convert(groups[name], name, year, label=label) for name, label in LABELS[year].items()]
        for year, groups in maps.items()
    }
    nanyue = unary_union([make_valid(g) for g in maps[-112]["Nanyue"]])
    han = unary_union([make_valid(g) for g in maps[-110]["Han Dynasty"]])
    incorporated = convert([nanyue.intersection(han)], "nanyue-into-han", -110, label="南越转入汉的范围")
    areas = [{"label": "南越与并入后西汉轮廓的重叠部分", "rings": incorporated["rings"], "kind": "gain"}]
    song_jin = {
        "liao": overlap(maps, (1115, "Liao Dynasty"), (1126, "Great Jin"), "年图对照：转入金的辽旧地"),
        "song": overlap(maps, (1126, "Northern Song"), (1139, "Great Jin"), "年图对照：转入金的北宋旧境"),
    }
    root = Path(__file__).resolve().parents[1]
    civil_areas = postwar_shapes(maps, shapes, root / "territory-era-late-shapes.js")
    war_areas = occupation_change(shapes)
    destination = root / "territory-guide-transition-shapes.js"
    compact = json.dumps(shapes, ensure_ascii=False, separators=(",", ":"))
    changes = json.dumps(areas, ensure_ascii=False, separators=(",", ":"))
    transfers = json.dumps(song_jin, ensure_ascii=False, separators=(",", ":"))
    war = json.dumps(war_areas, ensure_ascii=False, separators=(",", ":"))
    civil = json.dumps(civil_areas, ensure_ascii=False, separators=(",", ":"))
    destination.write_text("// Dated outlines from Cliopatria v0.2.1, CC BY 4.0. See territory-data.md.\n"
                           f"Object.assign(window.TERRITORY_SHAPES,{compact});\n"
                           f"window.TERRITORY_GUIDE_NANYUE_AREAS={changes};\n"
                           f"window.TERRITORY_GUIDE_SONG_JIN_AREAS={transfers};\n"
                           f"window.TERRITORY_GUIDE_WAR_AREAS={war};\n"
                           f"window.TERRITORY_GUIDE_CIVIL_AREAS={civil};\n", encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
