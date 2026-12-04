"""Build approximate areas from the Cliopatria v0.2.1 polities-only ZIP."""

import json
from math import pi, radians, sin
from pathlib import Path
import sys
from zipfile import ZipFile


# The same polity name may cover multiple regimes. Restrict those matches by date.
# Labels here describe the reconstruction in the source. Gaps stay in the output.
POLITIES = (
    ("Shang Dynasty", "商", -1600, -1046),
    ("Zhou Dynasty", "西周", -1046, -771),
    ("Zhou Dynasty", "东周", -770, -256),
    ("Qi", "齐", -770, -221),
    ("Chu", "楚", -704, -223),
    ("Qin Dynasty", "秦", -221, -207),
    ("Han Dynasty", "西汉", -202, 8),
    ("Han Dynasty", "东汉", 25, 220),
    ("Cao Wei", "曹魏", 220, 265),
    ("Western Jin", "西晋", 265, 316),
    ("Northern Wei", "北魏", 386, 534),
    ("Southern Qi", "南齐", 479, 502),
    ("Sui Dynasty", "隋", 581, 618),
    ("Tang Dynasty", "唐", 618, 907),
    ("Tibetan Empire", "吐蕃", 623, 849),
    ("Northern Song", "北宋", 960, 1127),
    ("Western Xia", "西夏", 1038, 1227),
    ("Great Jin", "金", 1115, 1234),
    ("Southern Song", "南宋", 1127, 1279),
    ("Kingdom of Dali", "大理", 937, 1253),
    ("Yuan Dynasty", "元", 1271, 1368),
    ("Ming Dynasty", "明", 1368, 1644),
    ("Qing Dynasty", "清", 1636, 1911),
    ("Republic of China", "民国大陆政权", 1912, 1949),
)


def ring_area(coordinates):
    """Approximate the longitude/latitude polygon integral on a sphere in km²."""
    total = 0
    for (lon1, lat1), (lon2, lat2) in zip(coordinates, coordinates[1:]):
        delta = (radians(lon2 - lon1) + pi) % (2 * pi) - pi
        total += delta * (sin(radians(lat1)) + sin(radians(lat2)))
    return abs(total) * 6371.0088**2 / 2


def geometry_area(geometry):
    kind, coordinates = geometry["type"], geometry["coordinates"]
    if kind not in {"Polygon", "MultiPolygon"}:
        raise ValueError(f"Unexpected geometry: {kind}")
    polygons = [coordinates] if kind == "Polygon" else coordinates
    return sum(ring_area(shell) - sum(map(ring_area, holes)) for shell, *holes in polygons)


def build(archive):
    with ZipFile(archive) as source:
        with source.open("cliopatria_polities_only_v021.geojson") as file:
            features = json.load(file)["features"]
    for raw_name, label, start, end in POLITIES:
        periods = []
        for feature in features:
            props = feature["properties"]
            if props["Name"] != raw_name or props["Type"] != "POLITY":
                continue
            first, last = max(start, props["FromYear"]), min(end, props["ToYear"])
            if first <= last:
                periods.append([first, last, round(geometry_area(feature["geometry"]), -2)])
        periods.sort()
        if not periods or any(a[1] >= b[0] for a, b in zip(periods, periods[1:])):
            raise ValueError(f"Missing or overlapping {raw_name} intervals. Review source IDs.")
        yield [label, periods]


if __name__ == "__main__":
    rows = (json.dumps(row, ensure_ascii=False, separators=(",", ":")) for row in build(sys.argv[1]))
    output = "// Cliopatria v0.2.1 by James S. Bennett et al., CC BY 4.0. Areas computed from the original polygons.\n"
    output += "window.transitionTerritorySeries = [\n  " + ",\n  ".join(rows) + "\n];\n"
    Path(__file__).with_name("overview-territory.js").write_text(output, encoding="utf8")
