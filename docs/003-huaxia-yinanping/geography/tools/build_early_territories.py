"""Extract the fourth-, fifth- and eighth-century slices used by the atlas.

Run: python tools/build_early_territories.py cliopatria.geojson.zip Tuoba-Wei.svg
Requires Shapely 2, svgpathtools and Node. See ../territory-data.md.
"""
import hashlib
import json
import subprocess
import sys
import zipfile
from math import ceil
from pathlib import Path
from xml.etree import ElementTree

from shapely import box, make_valid, set_precision
from shapely.geometry import LineString, Point, Polygon, shape
from shapely.ops import substring, unary_union
from svgpathtools import parse_path

from build_territories import SOURCE_HASH, coordinates, polygons


LABELS = {
    "Western Jin": "西晋",
    "Former Zhao": "汉赵",
    "Cheng Han": "成汉",
    "Northern Wei": "北魏",
    "Liu Song Dynasty": "刘宋",
    "Tang Dynasty": "唐",
    "Tibetan Empire": "吐蕃",
    "Nanzhao": "南诏",
    "Balhae": "渤海",
    "Uyghur Khaganate": "回鹘汗国",
}
SLICES = {
    310: ["Western Jin", "Former Zhao", "Cheng Han"],
    318: ["Western Jin", "Former Zhao", "Cheng Han"],
    754: ["Tang Dynasty", "Tibetan Empire", "Nanzhao", "Balhae", "Uyghur Khaganate"],
    800: ["Tang Dynasty", "Tibetan Empire", "Nanzhao", "Balhae", "Uyghur Khaganate"],
    905: ["Tang Dynasty", "Balhae"],
}
DESTINATION = Path(__file__).resolve().parents[1] / "territory-era-early-shapes.js"
WEI_SOURCE_HASH = "11eaf7996e5c4790ea761f9b351475c77f39eeded0a787051a26b1f75af1ac7d"


def read_slices(archive):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SOURCE_HASH:
        raise ValueError("Expected the official v0.2.1 cliopatria.geojson.zip")
    records = {year: {name: [] for name in names} for year, names in SLICES.items()}
    with zipfile.ZipFile(archive) as zipped, zipped.open(zipped.namelist()[0]) as features:
        for line in features:
            if not line.startswith(b'{ "type": "Feature"'):
                continue
            attributes = json.loads(line.split(b'"properties": ', 1)[1].split(b', "geometry":', 1)[0])
            if attributes["Type"] != "POLITY":
                continue
            name = attributes["Name"]
            for year, entries in records.items():
                if name in entries and attributes["FromYear"] <= year <= attributes["ToYear"]:
                    entries[name].append(make_valid(shape(json.loads(line.rstrip().rstrip(b","))["geometry"])))
    for year, entries in records.items():
        for name, parts in entries.items():
            if not parts:
                raise ValueError(f"Missing {name} at {year}")
            entries[name] = set_precision(unary_union(parts).simplify(.018, preserve_topology=True), .0001)
    return records


def feature(name, geometry, label):
    regions = sorted(polygons(geometry), key=lambda p: p.area, reverse=True)
    anchor = regions[0].representative_point()
    rings = [coordinates(ring) for region in regions for ring in (region.exterior, *region.interiors)]
    return {"id": name, "label": label, "anchor": [round(anchor.x, 4), round(anchor.y, 4)], "rings": rings}


def wei_song_shapes(svg):
    if hashlib.sha256(svg.read_bytes()).hexdigest() != WEI_SOURCE_HASH:
        raise ValueError("Expected the 27 September 2016 revision of Tuoba-Wei et Liu-Song.svg")
    paths = {element.get("id"): element.get("d") for element in ElementTree.parse(svg).iter()}

    def samples(name):
        path = parse_path(paths[name])
        points = []
        for segment in path:
            count = max(1, ceil(segment.length() / 2))
            points.extend(segment.point(index / count) for index in range(count))
        return [(point.real, point.imag) for point in [*points, path.end]]

    divide = samples("path3126")
    north = samples("path3113")
    song_west = samples("path3898")
    divide_line = LineString(divide)
    junction = divide_line.project(Point(song_west[0]))
    song_north = list(substring(divide_line, junction, 0).coords)
    # The published strokes meet at the edge of the map or at sea. Close the
    # ends beyond the shore so the renderer can fill the adjoining land.
    wei_outline = [*north, (-30, 440), *reversed(divide), (1550, 335), (1630, 250)]
    song_outline = [*song_north, (1850, 385), (1900, 800), (1900, 2187), (493, 2187), *reversed(song_west[1:])]
    # Kanguole's source is equirectangular from 99.5°E to 125.7°E and
    # 18°N to 42.5°N. Zunkir's SVG scales the image to 2000 × 2187 px.
    def geographic(outline):
        ring = [(99.5 + 26.2 * x / 2000, 42.5 - 24.5 * y / 2187) for x, y in outline]
        return make_valid(Polygon(ring)).intersection(box(99.5, 18, 125.7, 42.5))

    basemap_path = DESTINATION.with_name("basemap.js")
    command = "global.window=global;require(process.argv[1]);process.stdout.write(JSON.stringify(window.GEO_BASE.land));"
    land = json.loads(subprocess.check_output(["node", "-e", command, str(basemap_path)]))
    mainland = max((Polygon(ring) for ring in land), key=lambda polygon: polygon.area)
    # Only the continent is shown. Offshore administration requires finer
    # historical evidence than these continental strokes offer.
    return [feature(name, make_valid(mainland).intersection(geographic(outline)).simplify(.018), LABELS[name])
            for name, outline in [("Northern Wei", wei_outline), ("Liu Song Dynasty", song_outline)]]


def main(archive, wei_svg):
    records = read_slices(archive)
    shapes = {
        year: [feature(name, geometry, "东晋" if (year, name) == (318, "Western Jin") else LABELS[name])
               for name, geometry in entries.items()]
        for year, entries in records.items()
    }
    shapes[450] = wei_song_shapes(wei_svg)
    tang_before = records[754]["Tang Dynasty"]
    tibet_after = records[800]["Tibetan Empire"]
    hexi = box(92, 34, 105, 43)
    territory_lost = tang_before.intersection(tibet_after).difference(records[800]["Tang Dynasty"])
    lost_corridor = territory_lost.intersection(hexi).simplify(.025, preserve_topology=True)
    larger_parts = sorted((part for part in polygons(lost_corridor) if part.area >= .05), key=lambda part: part.area, reverse=True)
    losses = [{"label": "河西与陇右西段转入吐蕃的图示范围",
               "kind": "loss",
               "rings": [coordinates(ring) for ring in (part.exterior, *part.interiors)]}
              for part in larger_parts]
    changes = {"late-tang-contraction": {"0-1": losses, "0-2": losses}}
    DESTINATION.write_text(
        "// Cliopatria v0.2.1 (CC BY 4.0); 450 slice from Zunkir (CC BY-SA 4.0). See territory-data.md.\n"
        "Object.assign(window.TERRITORY_SHAPES, " + json.dumps(shapes, ensure_ascii=False, separators=(",", ":")) + ");\n"
        "window.TERRITORY_EARLY_CHANGES = " + json.dumps(changes, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
