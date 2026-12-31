"""Calculate the selected change areas from the same polygons rendered by the atlas."""

import json
from functools import lru_cache
from pathlib import Path
import subprocess

from shapely import box, make_valid
from shapely.geometry import Polygon
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[1]


def read_data():
    files = ["territory-shapes.js", "estuary-shapes.js", "territory-qin-shapes.js",
             "territory-guide-transition-shapes.js"]
    program = """
        global.window = global;
        const [...paths] = process.argv.slice(1);
        const supplementary = paths.pop();
        for (const path of paths) require(path);
        const existing = { ...window.TERRITORY_SHAPES };
        require(supplementary);
        Object.assign(window.TERRITORY_SHAPES, existing);
        process.stdout.write(JSON.stringify(window.TERRITORY_SHAPES));
    """
    return json.loads(subprocess.check_output(
        ["node", "-e", program, *(str(ROOT / name) for name in files if (ROOT / name).exists())]
    ))


GEOMETRY = read_data()


@lru_cache(maxsize=None)
def shape(year, names):
    features = [f for f in GEOMETRY[year] if f["id"] in names]
    missing = set(names) - {feature["id"] for feature in features}
    if missing:
        raise ValueError(f"{year}: missing {missing}")
    geometries = []
    for feature in features:
        # Apply the renderer's even–odd fill to islands and holes.
        footprint = Polygon()
        for ring in feature["rings"]:
            footprint = footprint.symmetric_difference(make_valid(Polygon(ring)))
        geometries.append(footprint)
    return unary_union(geometries)


def polygons(geometry):
    if geometry.geom_type == "Polygon":
        yield geometry
    elif hasattr(geometry, "geoms"):
        for part in geometry.geoms:
            yield from polygons(part)


OUTPUT = {}


def change(chapter, pair, label, after, *, before=None, via=None, difference=False, region=None, min_area=.025):
    if after[0] not in GEOMETRY or (before and before[0] not in GEOMETRY):
        return
    result = shape(*after)
    if before:
        other = shape(*before)
        result = result.difference(other) if difference else result.intersection(other)
    if via:
        # A return to the starting side is only a change if the middle snapshot also covers it.
        result = result.intersection(shape(*via))
    if region:
        result = result.intersection(box(*region))
    # Keep the shared river bend by Aigun intact in the change mask.
    tolerance = {"hong-kong-macao": .002, "amur-frontier": 0}.get(chapter, .025)
    for polygon in polygons(result.simplify(tolerance, preserve_topology=True)):
        if polygon.area < min_area:
            continue
        rings = [[(round(x, 4), round(y, 4)) for x, y in ring.coords]
                 for ring in (polygon.exterior, *polygon.interiors)]
        OUTPUT.setdefault(chapter, {}).setdefault(pair, []).append({"label": label, "rings": rings})


def of(year, *names):
    return str(year), names


change("qin-unification", "0-1", "六国旧地中纳入秦治的区域", of(-210, "Qin Dynasty"),
       before=of(-250, "Chu", "Zhao", "Wei", "Han", "Qi", "Yan"))
change("han-hexi", "0-1", "河西新进入汉朝图层的区域", of(-50, "Han Dynasty"),
       before=of(-200, "Han Dynasty"), difference=True, region=(93, 35.5, 105, 42.5))
change("sui-reunion", "0-1", "577年 · 北齐旧境并入北周", of(577, "Northern Zhou"),
       before=of(576, "Northern Qi"))
change("sui-reunion", "2-3", "589年 · 陈旧境并入隋", of(600, "Sui Dynasty"),
       before=of(587, "Chen Dynasty"))
change("tang-west", "0-1", "唐在西域扩大的图层范围", of(750, "Tang Dynasty"),
       before=of(600, "Sui Dynasty"), difference=True, region=(74, 36.5, 98, 46.5))
change("song-jin", "0-1", "北宋旧境中转入金控制的区域", of(1142, "Great Jin"),
       before=of(1100, "Northern Song"))
change("yuan-unification", "0-2", "南宋、大理旧境中纳入元朝的部分", of(1300, "Yuan Dynasty"),
       before=of(1142, "Southern Song", "Kingdom of Dali"))
change("yuan-unification", "1-2", "南宋旧境并入元朝 · 1272与1300年例重合区", of(1300, "Yuan Dynasty"),
       before=of(1272, "Southern Song"))
change("yuan-ming", "0-1", "元旧境中转归明朝的部分", of(1420, "Ming Dynasty"),
       before=of(1300, "Yuan Dynasty"))
change("ming-qing", "0-1", "明朝旧境中转归清朝的部分", of(1700, "Qing Dynasty"),
       before=of(1630, "Ming Dynasty"))
change("qing-northwest", "0-1", "准噶尔旧境中纳入清朝的部分", of(1790, "Qing Dynasty"),
       before=of(1740, "Dzungar Khanate"))
change("amur-frontier", "0-1", "东北条约前后转入俄国的区域", of(1870, "Russian Empire"),
       before=of(1855, "Qing Dynasty"), region=(118, 40, 151, 57))
strait = (118.9, 21.5, 122.5, 26.5)
change("taiwan-penghu", "0-1", "台湾本岛转入日本管辖", of(1900, "Empire of Japan"),
       before=of(1894, "Qing Dynasty"), region=strait)
change("taiwan-penghu", "1-2", "台湾本岛由中华民国政府接收", of(1946, "Republic of China"),
       before=of(1900, "Empire of Japan"), region=strait)
change("taiwan-penghu", "0-2", "对读年份间经历两次管辖更替的台湾本岛", of(1946, "Republic of China"),
       before=of(1894, "Qing Dynasty"), via=of(1900, "Empire of Japan"), region=strait)
change("strait-government", "0-1", "1948 年国民政府在大陆的辖区中转入中华人民共和国管辖的部分",
       of(1955, "People's Republic of China"), before=of(1948, "Republic of China"))
change("hong-kong-macao", "0-1", "香港 · 1997 年交接", of("estuary", "HKG"), min_area=.00008)
change("hong-kong-macao", "1-2", "澳门 · 1999 年交接", of("estuary", "MAC"), min_area=.00008)
change("hong-kong-macao", "0-2", "香港、澳门先后交接", of("estuary", "HKG", "MAC"), min_area=.00008)

(ROOT / "territory-changes.js").write_text(
    "// Selected before/after intersections and extents. See territory-data.md.\n"
    "window.TERRITORY_CHANGE_AREAS = " + json.dumps(OUTPUT, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8",
)
