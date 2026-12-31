"""Extract all political ranges in the atlas's basemap region for its dated views.

Usage: python tools/build_territory_neighbors.py cliopatria.geojson.zip ne_10m_admin_0_map_units.zip
Requires Shapely 2 and pyshp. See ../territory-data.md for map scope and attribution.
"""

from bisect import bisect_left, bisect_right
from collections import defaultdict
import json
from pathlib import Path
import sys
from zipfile import ZipFile

import shapefile
from shapely import make_valid, set_precision
from shapely.geometry import box, shape
from shapely.ops import unary_union

from build_late_territories import MAP_UNITS_HASH, verify
from build_territories import LABELS, SOURCE_HASH, align_aigun, correct_strait_maps, polygons


# Same coverage as territory-asia.webp. Runtime clips to the visible portion.
BASEMAP = box(-20, -5, 180, 80)
YEARS = [
    -1200, -950, -550, -460, -400, -250, -221, -210, -203, -202, -200, -112, -110, -50,
    22, 37, 180, 208, 214, 215, 219, 250, 265, 283, 310, 318, 450, 576, 577, 587, 600,
    617, 623, 628, 750, 754, 800, 905, 923, 960, 979, 980, 1005, 1040, 1100, 1115, 1126, 1127, 1139, 1142,
    1206, 1272, 1300, 1420, 1619, 1630, 1636, 1644, 1645, 1700, 1740, 1759, 1790, 1820,
    1855, 1858, 1860, 1864, 1870, 1871, 1881, 1885, 1894, 1900, 1910, 1912, 1936, 1944, 1945, 1946, 1948,
    1949, 1950, 1955, 1996, 1998, 2000,
]
NAMES = {
    **LABELS,
    "Goguryeo": "高句丽", "Baekje": "百济", "Silla": "新罗", "Unified Silla": "新罗",
    "Asuka Japan": "日本（飞鸟）", "Nara Japan": "日本（奈良）", "Heian Japan": "日本（平安）",
    "Kamakura Shogunate": "日本（镰仓幕府）", "Ashikaga Shogunate": "日本（室町幕府）",
    "Tokugawa Shogunate": "日本（江户幕府）", "Japan": "日本", "Empire of Japan": "日本帝国",
    "Goryeo": "高丽", "Joseon": "朝鲜王朝", "Korean Empire": "大韩帝国",
    "Democratic People's Republic of Korea": "朝鲜", "Republic of Korea": "韩国",
    "Nanzhao": "南诏", "Uyghur Khaganate": "回鹘汗国", "Rouran Khaganate": "柔然",
    "Abbasid Caliphate": "阿拔斯王朝", "Umayyad Caliphate": "倭马亚王朝", "Sasanian Empire": "萨珊波斯",
    "Achaemenid Empire": "阿契美尼德王朝", "Seleucid Empire": "塞琉古王朝",
    "Maurya Empire": "孔雀王朝", "Gupta Empire": "笈多王朝", "Kushan Empire": "贵霜帝国",
    "Greco-Bactrian Kingdom": "希腊化巴克特里亚王国", "Parthian Empire": "安息帝国",
    "Yuezhi": "月氏", "Satavahana Dynasty": "萨塔瓦哈纳王朝", "Âu Lạc": "瓯雒",
    "Mughal Empire": "莫卧儿帝国", "Maratha Empire": "马拉塔", "Sikh Empire": "锡克帝国",
    "British Raj": "英属印度", "British East India Company": "英属东印度公司辖区",
    "East India Company": "东印度公司辖区", "British Empire": "大英帝国",
    "Russian Empire": "俄罗斯帝国", "Tsardom of Russia": "俄罗斯沙皇国",
    "Union of Soviet Socialist Republics": "苏联", "Russian Federation": "俄罗斯",
    "Dzungar Khanate": "准噶尔", "Kazakh Khanate": "哈萨克汗国", "Khanate of Kokand": "浩罕汗国",
    "Emirate of Bukhara": "布哈拉酋长国", "Khanate of Bukhara": "布哈拉汗国",
    "Khanate of Khiva": "希瓦汗国", "Durrani Empire": "杜兰尼王朝", "Emirate of Afghanistan": "阿富汗",
    "Qajar Iran": "卡扎尔王朝", "Qajar Dynasty": "卡扎尔王朝", "Ottoman Empire": "奥斯曼帝国",
    "Champa": "占城", "Chámpa": "占城", "Funan": "扶南", "Khmer Empire": "吴哥王朝",
    "Land Chenla": "陆真腊", "Water Chenla": "水真腊", "Pyu City-States": "骠国诸城邦",
    "Majapahit": "满者伯夷", "Srivijaya": "室利佛逝",
    "Pagan Kingdom": "蒲甘王朝", "Toungoo Dynasty": "东吁王朝", "Konbaung Dynasty": "贡榜王朝",
    "Burma": "缅甸", "Chalukya Dynasty": "遮娄其王朝", "Pala Empire": "波罗王朝",
    "Chola Empire": "朱罗王朝", "Kara-Khitans": "西辽", "Great Seljuk Empire": "塞尔柱帝国",
    "Ayutthaya Kingdom": "阿瑜陀耶王朝", "Rattanakosin Kingdom": "曼谷王朝",
    "Dai Viet": "大越", "Nguyễn dynasty": "越南阮朝", "Kingdom of Vietnam": "越南",
    "Trịnh lords": "郑主", "Nguyễn lords": "阮主", "Kingdom of Bhutan": "不丹",
    "Kingdom of Luang Phrabang": "琅勃拉邦王国", "Vientiane": "万象王国",
    "Socialist Republic of Vietnam": "越南", "French Indochina": "法属印度支那",
    "Netherlands": "荷兰", "Dutch Empire": "荷兰帝国", "Dutch East Indies": "荷属东印度",
    "Spain": "西班牙", "Spanish Empire": "西班牙帝国", "United States of America": "美国",
    "Great Mongol State": "外蒙古地方政权", "Mongolia": "蒙古", "Kingdom of Nepal": "尼泊尔王国",
    "Bhutan": "不丹", "Nepal": "尼泊尔", "India": "印度", "Malaysia": "马来西亚", "Indonesia": "印度尼西亚",
    "Mongolian People's Republic": "蒙古人民共和国", "Kingdom of Thailand": "泰国",
    "Republic of India": "印度", "Islamic Republic of Pakistan": "巴基斯坦", "Union of Myanmar": "缅甸",
    "Republic of Indonesia": "印度尼西亚", "Republic of the Philippines": "菲律宾",
    "Kazakhstan": "哈萨克斯坦", "Kyrgyzstan": "吉尔吉斯斯坦",
    "Republic of Uzbekistan": "乌兹别克斯坦", "Republic of Tajikistan": "塔吉克斯坦",
    "Panthay Rebellion": "滇西杜文秀政权", "Kashmir and Jammu": "查谟和克什米尔",
}


def on_basemap(geometry):
    west, south, east, north = geometry.bounds
    if west >= 180 or east <= -20 or south >= 80 or north <= -5:
        return []
    simplified = make_valid(geometry).intersection(BASEMAP).simplify(0.15, preserve_topology=True)
    return list(polygons(simplified))


def historical(archive):
    years = {year: defaultdict(list) for year in YEARS}
    with ZipFile(archive) as zipped, zipped.open(zipped.namelist()[0]) as rows:
        for row in rows:
            if not row.startswith(b'{ "type": "Feature"'):
                continue
            properties = json.loads(row.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            # Cliopatria publishes composite envelopes alongside their component polygons.
            if properties["Type"] != "POLITY" or properties["Components"]:
                continue
            start = bisect_left(YEARS, properties["FromYear"])
            end = bisect_right(YEARS, properties["ToYear"])
            if start == end:
                continue
            geometry = shape(json.loads(row.rstrip().rstrip(b","))["geometry"])
            parts = on_basemap(geometry)
            if parts:
                for year in YEARS[start:end]:
                    years[year][properties["Name"]].extend(parts)
    return years


def contemporary(archive):
    units = defaultdict(list)
    labels = {}
    with shapefile.Reader(str(archive)) as reader:
        for record in reader.iterShapeRecords():
            code = record.record["GU_A3"]
            parts = on_basemap(shape(record.shape.__geo_interface__))
            if parts:
                units[code].extend(parts)
                labels[code] = record.record["NAME_ZH"] or record.record["NAME"]
    return units, labels


def pack(years, modern_names):
    features = []
    ids = {}
    slices = {}
    for year, groups in years.items():
        slices[year] = []
        for name, parts in sorted(groups.items()):
            label = (modern_names if year == "contemporary" else NAMES).get(name)
            if name == "Khmer Empire" and year >= 1600:
                label = "柬埔寨王国"
            if name == "Eastern Wu" and year < 221:
                label = "孙权势力"
            if name == "Western Xia" and year < 1038:
                label = "党项李氏辖区"
            if name == "French Indochina" and year < 1887:
                label = "法国在交趾支那等地的管辖"
            # The same geometry often applies to multiple selected years.
            key = (name, label, tuple(part.wkb for part in parts))
            if key not in ids:
                merged = set_precision(unary_union(parts), 0.001)
                regions = sorted(polygons(merged), key=lambda polygon: -polygon.area)
                if not regions:
                    continue
                anchor = regions[0].representative_point()
                rings = [[[round(x, 3), round(y, 3)] for x, y in ring.coords]
                         for region in regions for ring in (region.exterior, *region.interiors)]
                area = merged.area + align_aigun(rings, year, name)
                ids[key] = len(features)
                features.append({"id": name, "label": label, "anchor": [round(anchor.x, 3), round(anchor.y, 3)],
                                 "bounds": [round(value, 3) for value in merged.bounds], "area": round(area, 4),
                                 "rings": rings})
            slices[year].append(ids[key])
        slices[year].sort(key=lambda index: -features[index]["area"])
    return {"features": features, "slices": slices}


def main(cliopatria, natural_earth):
    verify(cliopatria, SOURCE_HASH)
    verify(natural_earth, MAP_UNITS_HASH)
    years = historical(cliopatria)
    correct_strait_maps(years)
    years["contemporary"], modern_names = contemporary(natural_earth)
    output = pack(years, modern_names)
    path = Path(__file__).resolve().parents[1] / "territory-neighbor-shapes.js"
    path.write_text(
        "// Cliopatria v0.2.1, CC BY 4.0. Penghu, map units and Amur bend: Natural Earth, public domain.\n"
        + "window.TERRITORY_NEIGHBOR_ATLAS="
        + json.dumps(output, ensure_ascii=False, separators=(",", ":"))
        + ";\n", encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
