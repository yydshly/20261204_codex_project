"""Reproject Ian Remsen's two CC0 SVGs into WGS84 polygon rings.

Run with Python, pyproj, svgpathtools and Shapely. Pass the original
Warring States and Qin SVGs, in that order. See ../territory-data.md.
"""
from hashlib import sha256
from math import ceil
from pathlib import Path
import json
import sys
import xml.etree.ElementTree as ET

from pyproj import Proj
from shapely import STRtree, set_precision
from shapely.geometry import LineString
from shapely.ops import polygonize, unary_union
from svgpathtools import parse_path


PROJECTION = Proj("+proj=aea +lat_1=25 +lat_2=37 +lat_0=30 +lon_0=110 +ellps=WGS84")
PX_PER_KM = 0.400065705
ORIGIN = (432.983089, 685.965271)
WARRING = {
    "#f5ab3a": ("Qin", "秦"), "#e85bbf": ("Zhao", "赵"), "#83608e": ("Yan", "燕"),
    "#c35356": ("Wei", "魏"), "#44c27d": ("Qi", "齐"), "#dfe0df": ("Han", "韩"),
    "#00adbc": ("Chu", "楚"),
}
HASHES = ("736b1fe6313cfe8733f93c2c8e86471cc881583989a75da2502e3baecfadc304",
          "c37befe576d20479eb9dfde09179b562a17e918734812e256274642bde6f75d5")


def flatten(geometry):
    if geometry.geom_type == "Polygon" and not geometry.is_empty:
        yield geometry
    elif hasattr(geometry, "geoms"):
        for item in geometry.geoms:
            yield from flatten(item)


def unproject(point):
    x = 1000 * (point.real - ORIGIN[0]) / PX_PER_KM
    y = 1000 * (ORIGIN[1] - point.imag) / PX_PER_KM
    return PROJECTION(x, y, inverse=True)


def winding(ring, x, y):
    number = 0
    for (ax, ay), (bx, by) in zip(ring, ring[1:]):
        if ay <= y < by or by <= y < ay:
            crossing = ax + (y - ay) * (bx - ax) / (by - ay)
            if crossing > x:
                number += 1 if by > ay else -1
    return number


def polygon_geometry(path):
    paths = []
    for section in parse_path(path).continuous_subpaths():
        points = []
        for segment in section:
            steps = max(1, ceil(segment.length() / 0.8))
            points.extend(unproject(segment.point(i / steps)) for i in range(steps))
        points.append(unproject(section.end))
        if len(set(points)) < 3:
            continue
        if points[-1] != points[0]:
            points.append(points[0])
        paths.append(points)
    # SVG's default nonzero rule preserves inland holes and disjoint islands.
    edges = [LineString(p) for p in paths]
    tree = STRtree(edges)
    faces = []
    for cell in polygonize(unary_union(edges)):
        probe = cell.representative_point()
        if sum(winding(paths[i], probe.x, probe.y) for i in tree.query(probe)):
            faces.append(cell)
    return unary_union(faces).simplify(0.001, preserve_topology=True)


def feature(geometry, key, label):
    # Snap topology before serializing so narrow coastal features cannot collapse
    # into self-intersecting or zero-area outlines when coordinates are rounded.
    parts = sorted(flatten(set_precision(geometry, 0.00001)), key=lambda g: g.area, reverse=True)
    anchor = parts[0].representative_point()
    rings = [[[round(x, 5), round(y, 5)] for x, y in ring.coords]
             for part in parts for ring in (part.exterior, *part.interiors)]
    return {"id": key, "label": label, "anchor": [round(anchor.x, 4), round(anchor.y, 4)], "rings": rings}


def main(files):
    if len(files) != 2 or tuple(sha256(p.read_bytes()).hexdigest() for p in files) != HASHES:
        raise SystemExit("Expected the February 2025 published Warring States and Qin SVG files.")
    states, empire = [ET.parse(p).getroot() for p in files]
    elements = [element for element in states.iter() if element.get("fill", "").lower() in WARRING]
    # SVG paints the last fill on top; outlines of adjacent states can overlap.
    before = []
    cover = None
    for element in reversed(elements):
        region = polygon_geometry(element.attrib["d"])
        visible = region if cover is None else region.difference(cover)
        before.append(feature(visible, *WARRING[element.attrib["fill"].lower()]))
        cover = region if cover is None else cover.union(region)
    before.reverse()
    empire_regions = [polygon_geometry(element.attrib["d"])
             for element in empire.iter() if element.get("fill", "").lower() == "#f5a93d"]
    if len(before) != 7 or len(empire_regions) != 1:
        raise ValueError("Unexpected number of mapped political regions")
    empire_region = empire_regions[0]
    after = [feature(empire_region, "Qin Dynasty", "秦朝")]
    # Schematic first union: keep only areas already covered by the seven
    # states and shown in the later Qin map. This is not a dated survey.
    united = [feature(cover.intersection(empire_region), "Qin Dynasty", "秦统一主体范围")]
    values = json.dumps({"-250": before, "-210": after, "-221": united}, ensure_ascii=False, separators=(",", ":"))
    target = Path(__file__).resolve().parents[1] / "territory-qin-shapes.js"
    target.write_text("// Reprojected from Ian Remsen's CC0 historical maps. See territory-data.md.\n"
                      + "Object.assign(window.TERRITORY_SHAPES," + values + ");\n", encoding="utf-8")


if __name__ == "__main__":
    main([Path(arg) for arg in sys.argv[1:]])
