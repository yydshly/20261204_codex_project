"""Build the late chapters' WGS 84 rings from two pinned public archives.

Usage: python tools/build_late_territories.py cliopatria.geojson.zip ne_10m_admin_0_map_units.zip
Requires Shapely 2 and pyshp. See territory-data.md for attribution.
"""

import hashlib
import json
import sys
from pathlib import Path
from zipfile import ZipFile

import shapefile
from shapely.geometry import shape

from build_territories import SOURCE_HASH, convert, correct_strait_maps


MAP_UNITS_HASH = "45bebe2aaf8bf42b9daf4428594925bcb11eabd32fe9dc6e0acf681438053eb5"
HISTORICAL = {
    1759: {
        "Qing Dynasty": "清",
        "Tibet": "西藏地方",
    },
    1820: {
        "Qing Dynasty": "清",
        "Joseon": "朝鲜",
        "Tokugawa Shogunate": "江户幕府",
    },
    1912: {
        "Republic of China": "中华民国政府管辖范围",
        "Great Mongol State": "外蒙古地方政权",
        "Tibet": "西藏地方政府",
        "Empire of Japan": "日本帝国",
    },
    1996: {
        "People's Republic of China": "中华人民共和国政府管辖范围",
        "Republic of China": "台北方面实际管辖地区",
    },
    2000: {
        "People's Republic of China": "中华人民共和国政府管辖范围",
        "Republic of China": "台北方面实际管辖地区",
    },
}
MAP_UNITS = {
    "CHN": "中国大陆与海南等近岸岛屿",
    "HKG": "香港特别行政区",
    "MAC": "澳门特别行政区",
    "TWN": "台湾、澎湖及部分近岸岛屿",
    "PFA": "西沙群岛部分岛屿",
    "PGA": "南沙群岛部分岛礁",
}


def verify(path, expected_hash):
    if hashlib.sha256(path.read_bytes()).hexdigest() != expected_hash:
        raise ValueError(f"Unexpected source archive: {path}")


def as_feature(geometries, name, label, year):
    # Keep the normal topology-preserving simplification and label anchoring.
    return convert(geometries, name, year, label=label)


def historical_maps(archive, contemporary):
    records = {year: {name: [] for name in labels} for year, labels in HISTORICAL.items()}
    with ZipFile(archive) as source, source.open(source.namelist()[0]) as rows:
        for row in rows:
            if not row.startswith(b'{ "type": "Feature"'):
                continue
            properties = json.loads(row.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            if properties["Type"] != "POLITY":
                continue
            name = properties["Name"]
            years = [y for y in records if name in records[y] and properties["FromYear"] <= y <= properties["ToYear"]]
            if years:
                geometry = shape(json.loads(row.rstrip().rstrip(b","))["geometry"])
                for year in years:
                    records[year][name].append(geometry)
    correct_strait_maps(records, contemporary)
    maps = {}
    for year, labels in HISTORICAL.items():
        if not all(records[year].values()):
            raise ValueError(f"Missing source feature in {year}")
        maps[year] = [as_feature(records[year][name], name, label, year) for name, label in labels.items()]
    return maps


def contemporary_map(archive):
    with shapefile.Reader(str(archive)) as reader:
        shapes = {
            record.record["GU_A3"]: shape(record.shape.__geo_interface__)
            for record in reader.iterShapeRecords()
            if record.record["GU_A3"] in MAP_UNITS
        }
    return [as_feature([shapes[code]], code, label, "contemporary") for code, label in MAP_UNITS.items()]


def main(cliopatria, natural_earth):
    verify(cliopatria, SOURCE_HASH)
    verify(natural_earth, MAP_UNITS_HASH)
    contemporary = contemporary_map(natural_earth)
    maps = historical_maps(cliopatria, contemporary)
    maps["contemporary"] = contemporary
    destination = Path(__file__).resolve().parents[1] / "territory-era-late-shapes.js"
    records = json.dumps(maps, ensure_ascii=False, separators=(",", ":"))
    destination.write_text(
        "// Dated outlines: Cliopatria v0.2.1, CC BY 4.0. Penghu and contemporary land: Natural Earth 5.1.1, public domain.\n"
        "// Data and transformations are documented in territory-data.md.\n"
        f"Object.assign(window.TERRITORY_SHAPES,{records});\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
