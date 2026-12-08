"""Draw the atlas's local evidence plates with Pillow and shared geography."""
from functools import lru_cache
import json
import math
import os
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "docs/017-pre-qin-atlas"
GEO = ROOT / "docs/003-huaxia-yinanping/geography"
SIZE = (900, 600)
MAP = (20, 88, 880, 533)
PAPER = "#f7f1df"
INK = "#243f37"
MUTED = "#56736b"
RED = "#93523e"
BLUE = "#4f7987"
GOLD = "#987236"
EDGE = "#b4c0a8"
WHITE = "#fff9e9"
FONT_DIR = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"


@lru_cache
def font(size, serif=False):
    family = "STSONG.TTF" if serif else "simhei.ttf"
    return ImageFont.truetype(str(FONT_DIR / family), size)


def load_geography():
    # Read the same browser-side data used by the main atlas.
    extract = """
const fs = require('node:fs'), vm = require('node:vm');
const context = {window:{}};
for (const file of process.argv.slice(1)) vm.runInNewContext(fs.readFileSync(file,'utf8'), context);
const {GEO_BASE, TERRITORY_SHAPES, PRE_QIN_VISUALS, PRE_QIN} = context.window;
process.stdout.write(JSON.stringify({
    rivers:GEO_BASE.rivers, history:TERRITORY_SHAPES, refs:PRE_QIN_VISUALS.references, events:PRE_QIN.events
}));
"""
    args = ["node", "-e", extract, *(str(GEO / name) for name in (
        "basemap.js", "territory-shapes.js", "territory-guide-transition-shapes.js")),
        str(SITE / "data.js"), str(SITE / "visual-data.js")]
    return json.loads(subprocess.check_output(args, encoding="utf-8"))


def page(title, footer):
    im = Image.new("RGB", SIZE, PAPER)
    draw = ImageDraw.Draw(im)
    draw.text((27, 18), title, fill=INK, font=font(46, True))
    draw.line((20, 76, 880, 76), fill=EDGE, width=2)
    draw.line((20, 542, 880, 542), fill=EDGE, width=2)
    draw.text((27, 558), footer, fill=MUTED, font=font(23))
    return im


def marker(lon, lat, label, color=INK, approx=False, shift=(15,-41)):
    return lon,lat,label,color,approx,shift


MAP_PLATES = {
    "zhou-zhao-south": (
        "从成周向汉水一带看", (109.1,29.25,115.82,35.8),
        [marker(112.66,34.64,"成周",BLUE,shift=(14,-42)),marker(112.53,33.01,"南阳盆地",GOLD,True,shift=(16,-40)),
         marker(112.34,31.70,"汉水一带",RED,True,shift=(-120,-36)),
         marker(113.20,31.72,"叶家山 · 曾",BLUE,shift=(14,22))],
        [],
        "约前10世纪 · 今地帮助理解汉水与汉东的方位",
        "先把西周东都成周与汉水放到一张图上，再看汉东的叶家山墓地。具体行军路线及涉汉地点仍有讨论。"
    ),
    "yue-after-wu": (
        "会稽、太湖与江汉", (109.2,27.6,123.3,35.8),
        [marker(120.58,29.99,"会稽一带",RED,True,shift=(-68,26)),
         marker(120.60,31.32,"旧吴地 · 苏州",BLUE,shift=(-105,-42)),
         marker(119.21,33.35,"淮泗参照",GOLD,True,shift=(-57,-42)),
         marker(112.19,30.42,"江汉 · 楚郢",INK,shift=(-43,22))],
        [],
        "越灭吴后 · 这四处用来辨认方位和先后变化",
        "越灭吴之后在江淮活动，后来又与楚交争。各点标今地方位，楚越交战的纪年有不同考证。"
    ),
    "ba-local-society": (
        "巴人墓葬与秦的治理记录", (102.2,28.4,110.25,33.85),
        [marker(107.48,29.55,"涪陵 · 小田溪",RED,shift=(14,20)),
         marker(107.85,31.48,"宣汉 · 罗家坝",GOLD,shift=(14,-43)),
         marker(105.24,32.58,"青川 · 秦木牍",BLUE,shift=(15,-45)),
         marker(104.06,30.66,"成都平原",INK,shift=(-48,-42))],
        [],
        "战国 · 前316年秦入巴蜀 · 三处考古材料各有年代",
        "小田溪和罗家坝提供地方工艺与礼俗的实物线索。青川木牍则记录秦在地方执行的田律。"
    ),
    "handan-relief": (
        "从长平到邯郸解围", (111.3,32.2,117.2,38.3),
        [marker(112.93,35.8,"上党长平",INK,shift=(-58,-42)),
         marker(114.47,36.61,"赵都邯郸",RED),
         marker(114.31,34.80,"魏都大梁",BLUE,shift=(-120,-43)),
         marker(114.88,33.73,"楚都陈",GOLD,shift=(14,17))],
        [],
        "前259—前257年 · 长平与三处都邑只标方位",
        "秦军围攻赵都，赵获魏、楚援助。魏都大梁和楚都陈是位置参照，便于把三国放在一张地图上理解。"
    ),
    "yingang": (
        "东江流域的制陶地点", (111.7,21.5,118.0,25.1),
        [marker(113.85,23.31,"增城西瓜岭",BLUE,shift=(-139,-41)),
         marker(114.20,23.14,"博罗银岗",RED,True,shift=(16,18)),
         marker(116.37,23.55,"揭阳中厦",GOLD)],
        [],
        "战国 · 古窑址与粤东墓群 · 底图使用现代地形",
        "银岗与西瓜岭是东江流域的制陶遗址。揭阳中厦的墓葬可用来对照粤东随葬的器物。"
    ),
    "jieyang-zhongxia": (
        "粤东墓群与东江窑址", (112.3,21.6,118.7,25.9),
        [marker(114.20,23.14,"东江 · 银岗制陶",BLUE,True,shift=(-67,22)),
         marker(116.37,23.55,"榕江一带 · 中厦墓群",RED,True,shift=(-138,23))],
        [],
        "战国中晚期 · 标点为今地参照",
        "两处都记录战国岭南生活。银岗保存生产设施，中厦保存墓葬器物。"
    ),
    "guogailing": (
        "右江出土的铜鼓", (104.8,21.2,118.7,26.8),
        [marker(106.98,23.67,"田东 · 锅盖岭",RED,True,shift=(-64,-43)),
         marker(114.20,23.14,"博罗 · 银岗",BLUE,True,shift=(-103,24)),
         marker(116.37,23.55,"揭阳 · 中厦",BLUE,True)],
        [],
        "战国岭南 · 各河谷分别留下墓葬或窑址",
        "从广西右江到广东东江、榕江，比较墓葬中的铜器和坡地窑炉。"
    ),
    "zhao-yunzhong": (
        "邯郸以北的云中与代地", (108,34.7,117,42.3),
        [marker(114.47,36.61,"赵都邯郸",BLUE,shift=(-48,24)),
         marker(113.18,39.30,"代地一带",GOLD,True),
         marker(111.21,40.30,"云中故城一带",RED,True,shift=(-65,-45))],
        [((114.47,36.61),(113.18,39.30),GOLD),((113.18,39.30),(111.21,40.30),GOLD)],
        "战国中晚期 · 线条用于读方位",
        "顺着邯郸、代地、云中的位置，观察赵在北方的政治联系。故城留有多个时期的遗存。"
    ),
    "yan-liaoxi": (
        "燕山南面与辽西", (113.8,36.8,123.15,43.64),
        [marker(115.46,39.33,"燕下都",BLUE,shift=(-56,22)),marker(119.67,41.06,"辽西",RED,True)],
        [],
        "战国中晚期 · 都城与考古区域参照",
        "燕下都用来定位燕国中心。辽西墓葬出土带有不同地方风格的器物。"
    ),
    "qin-yiqu": (
        "咸阳与陇东义渠", (105.5,32.7,111,37.8),
        [marker(108.81,34.40,"秦 · 咸阳",BLUE,shift=(15,20)),
         marker(107.66,35.72,"义渠活动区参照",RED,True,shift=(-125,-41))],
        [],
        "约前272年 · 点位只标义渠活动区的大致位置",
        "义渠与秦长期接触。由咸阳往西北看陇东，义渠都邑位置另有不同考证。"
    ),
    "aluchaideng": (
        "黄河两岸的墓葬与城址", (105.45,37.6,113.6,42.57),
        [marker(107.95,39.89,"阿鲁柴登墓地参照",RED,True,shift=(-102,23)),
         marker(111.21,40.30,"云中故城参照",BLUE,True,shift=(-18,-43))],
        [],
        "战国中晚期 · 鄂尔多斯与土默川的相对位置",
        "在黄河河套两侧，金饰与墓葬提供一组证据，云中故城与文献提供另一组证据。"
    ),
    "xiao-battle": (
        "关中东出的崤山走廊", (106.5,32.75,115.2,37.4),
        [marker(107.38,34.49,"秦 · 雍城",BLUE,shift=(-27,24)),
         marker(111.39,34.68,"崤山一带",RED,True,shift=(-57,22)),
         marker(113.74,34.40,"郑 · 新郑",INK,shift=(4,22))],
        [((107.38,34.49),(111.39,34.68),GOLD),((111.39,34.68),(113.74,34.40),GOLD)],
        "前627年 · 由现代河线定位秦、晋争夺的交通走廊",
        "空心圈标出崤山地带，连线用于理解关中与郑国的方位。"
    ),
    "wuqi-chu": (
        "吴起在魏、楚两地", (107,28.9,115.7,37.9),
        [marker(110.15,35.237,"魏任西河守",BLUE,True),marker(112.19,30.42,"楚都郢",RED,shift=(14,22))],
        [((110.15,35.237),(112.19,30.42),GOLD)],
        "战国初期 · 两地联系线表示任职先后",
        "把吴起为魏镇守的西河和推行改革的楚都并排看。"
    ),
    "mengzi": (
        "孟子与齐、魏两座都城", (111.3,32.8,121.5,39),
        [marker(114.31,34.80,"魏 · 大梁",RED,shift=(-55,25)),marker(118.33,36.81,"齐 · 临淄",BLUE)],
        [],
        "约前4世纪后期 · 游说地点参照",
        "《孟子》记下与梁惠王和齐宣王的问答，两处分别在今开封和淄博。"
    ),
    "xunzi": (
        "从临淄讲学到兰陵任官", (115.3,33.25,120.8,38.3),
        [marker(118.33,36.81,"齐 · 临淄",BLUE),marker(118.05,34.85,"兰陵一带",RED,True,shift=(12,22))],
        [],
        "前3世纪 · 今地仅作位置参照",
        "临淄与兰陵对应荀子在齐国和楚国的不同经历。"
    ),
    "hanfei": (
        "韩非出使涉及的两座都城", (106.8,32.4,116.2,36.8),
        [marker(108.81,34.4,"秦 · 咸阳",RED,shift=(-45,23)),marker(113.74,34.4,"韩 · 新郑",BLUE,shift=(-58,-44))],
        [((113.74,34.4),(108.81,34.4),GOLD)],
        "前233年 · 新郑与咸阳的方位",
        "韩非出使时，韩国都邑在新郑，秦的政治中心在咸阳。"
    ),
    "zhou-east-campaign": (
        "从牧野到经营东方", (107.8,32.8,119.2,37.1),
        [marker(108.75,34.20,"丰镐",INK,shift=(-52,21)),marker(113.9,35.29,"牧野",BLUE,shift=(-28,20)),
         marker(114.34,35.99,"殷商故地",RED,True),marker(112.47,34.68,"洛邑",BLUE,shift=(-25,20)),
         marker(116.98,35.59,"鲁 · 曲阜",GOLD,shift=(15,23))],
        [],
        "西周初年 · 出兵、营都与封国是先后展开的过程",
        "先看关中与商人旧地的相对位置，再看河洛与东方封国。西周在牧野获胜后的东方经营持续多年。"
    ),
    "hexifort": (
        "魏从河东向河西扩展", (108.45,33.65,112.35,36.53),
        [marker(111.21,35.118,"魏 · 安邑",BLUE),marker(110.15,35.237,"河西一带",RED,True,shift=(-92,-43)),
         marker(108.82,34.4,"今关中",INK,shift=(13,18))],
        [((111.21,35.118),(110.15,35.237),BLUE)],
        "以现代黄河为地理参照 · 方向线表示战国早期魏的扩展",
        "安邑位于黄河以东。河西指今陕西东部的黄河西岸。空心圆表示约略区域，箭头用于理解方向。"
    ),
    "qin-retakes-hexi": (
        "秦魏之间的河西易手", (108.0,33.45,112.9,36.6),
        [marker(108.81,34.4,"秦 · 咸阳",RED,shift=(12,21)),marker(110.05,35.00,"河西一带",GOLD,True),
         marker(111.21,35.118,"魏旧都安邑",BLUE,shift=(13,19))],
        [((108.81,34.4),(110.05,35.0),RED)],
        "前330年魏纳河西地 · 旧都安邑仅作地理参照",
        "对照战国初期魏在河西的优势和前330年河西易手。箭头标出秦取得河西后活动范围变化的方向。"
    ),
    "hangu-coalition": (
        "关中东口与诸侯合兵", (107.3,32.1,116.7,37.3),
        [marker(108.81,34.40,"秦 · 咸阳",RED,shift=(-67,19)),marker(110.93,34.63,"函谷关",INK),
         marker(113.74,34.4,"韩 · 新郑",BLUE,shift=(13,18)),marker(114.47,36.61,"赵 · 邯郸",BLUE,shift=(12,-40))],
        [],
        "前318年 · 函谷关及相关都邑的方位参照",
        "把关中东口与东方诸侯的都邑并读。古书记载存在差异，此图标示地理位置。"
    ),
    "qin-chu-alignment": (
        "秦、楚与齐的位置", (106,28.1,121,39.1),
        [marker(108.81,34.4,"秦 · 咸阳",RED,shift=(12,-43)),marker(112.19,30.42,"楚 · 郢",GOLD,shift=(12,18)),
         marker(118.31,36.82,"齐 · 临淄",BLUE,shift=(-37,-43))],
        [],
        "前312年前后 · 以都邑方位理解合纵与连横",
        "看秦、楚、齐三个政治中心的相对位置。把张仪游说和随后秦楚交战分开，理解关系为何会变化。"
    ),
    "daxi": (
        "从长江三峡到江汉平原", (107.8,28.1,114.8,33.9),
        [marker(109.879,31.091,"巫山大溪",RED),marker(112.92,30.81,"后来的屈家岭",BLUE,shift=(13,25))],
        [],
        "地形和河线为现代参照 · 两处遗址分属不同阶段",
        "沿长江区分三峡山地与下游的江汉平原。图中的屈家岭用于对照更晚的江汉聚落。"
    ),
    "qin-yong": (
        "秦的三处都邑", (106.65,33.45,109.85,35.18),
        [marker(107.38,34.49,"雍城",RED,shift=(-64,-42)),marker(109.20,34.62,"栎阳",BLUE,shift=(5,-43)),
         marker(108.81,34.4,"咸阳",INK,shift=(-46,25))],
        [((107.38,34.49),(109.20,34.62),GOLD),((109.20,34.62),(108.81,34.4),GOLD)],
        "先居雍城，再迁栎阳、咸阳 · 沿渭河对读",
        "三处都邑都在关中。先看较早的雍城，再沿渭河看后来的栎阳与咸阳。"
    ),
    "chu-west": (
        "周原甲骨与楚季钟", (105.8,29.1,114.2,35.5),
        [marker(107.95,34.45,"周原 · 甲骨",BLUE,shift=(0,-43)), marker(111.25,30.66,"万福垴 · 编钟",RED)],
        [],
        "两处均标材料出土地 · 早期楚都地望另有讨论",
        "两处发现分别把周原甲骨与万福垴编钟定位到关中、江汉。图中的两点表示材料出土地。"
    ),
    "western-end": (
        "关中失守，王室东迁", (106.9,32.95,114.5,36.4),
        [marker(108.75,34.2,"丰镐",RED,shift=(-56,25)), marker(112.47,34.68,"洛邑",INK)],
        [((108.75,34.2),(112.47,34.68),RED)],
        "前771年幽王败亡 · 前770年平王东迁 · 方向示意",
        "从关中旧都看到河洛的洛邑。两站相隔一年，箭头描述王室重心东移的大方向。"
    ),
    "zhou-zheng": (
        "洛邑、郑与繻葛", (111.0,33.38,115.02,35.43),
        [marker(112.47,34.68,"洛邑",BLUE,shift=(-55,-43)), marker(113.74,34.40,"郑都",INK,shift=(14,-45)),
         marker(113.77,34.22,"繻葛一带",RED,True,shift=(14,30))],
        [((112.47,34.68),(113.77,34.22),BLUE)],
        "周王室向郑出兵 · 战地用大致位置表示",
        "洛邑是周王室中心，郑都与繻葛在河洛以东。用三处相对位置理解周、郑交战。"
    ),
    "qi-hegemon": (
        "齐与葵丘会盟", (113.7,33.5,120.4,38),
        [marker(118.33,36.81,"齐 · 临淄",BLUE,shift=(10,-43)),
         marker(114.83,34.83,"葵丘一带",RED,True,shift=(-61,25)),
         marker(115.64,34.39,"宋 · 商丘",INK,shift=(12,27))],
        [((118.33,36.81),(114.83,34.83),BLUE)],
        "定位齐国、会盟地与宋国 · 连线表示关系方向",
        "会盟地点及其附近的宋与齐有明显距离。队伍位置、会盟地点和参加国各是不同的史实。"
    ),
    "chengpu": (
        "城濮的大致战区", (110.8,29.6,119.6,38.6),
        [marker(111.37,35.62,"晋 · 关河一带",BLUE,shift=(7,-52)),
         marker(115.50,35.34,"城濮地望待考",RED,True,shift=(14,-44)),
         marker(115.64,34.39,"宋 · 商丘",INK,shift=(-39,28)),
         marker(112.19,30.42,"楚 · 郢",GOLD,shift=(9,12))],
        [],
        "晋、楚争夺中原 · 空心圆表示大致地望",
        "把城濮放在晋、楚与宋的地理关系中理解。空心标记表示豫东北、鲁西南方向的约略地望。"
    ),
    "chu-zhuang": (
        "邲之战在郑国附近", (109.2,29.5,117.8,37.6),
        [marker(111.36,35.62,"晋",BLUE,shift=(-34,-43)),
         marker(113.65,34.92,"邲一带",RED,True,shift=(14,-43)),
         marker(113.74,34.40,"郑都",INK,shift=(13,16)),
         marker(112.19,30.42,"楚 · 郢",GOLD,shift=(11,16))],
        [((111.36,35.62),(113.65,34.92),BLUE),((113.14,32.63),(113.65,34.92),GOLD)],
        "箭头用来观察晋、楚关系 · 战地位置为约略参照",
        "两方从不同方向进入郑附近。将邲和郑都放在同一视图中，便于理解晋、楚为何反复争夺这片区域。"
    ),
    "wu-chu": (
        "从吴地到楚都郢", (110.4,27.8,122.25,33.65),
        [marker(120.6,31.32,"吴地",BLUE,shift=(-55,-42)),marker(112.19,30.42,"楚都郢",RED,shift=(13,17))],
        [((120.6,31.32),(112.19,30.42),RED)],
        "柏举交战后吴进入楚都 · 箭头标相对方向",
        "图上连接长江下游的吴与江汉的郢。柏举交战和进入郢是先后发生的两件事，图不画逐段行军路线。"
    ),
    "maling": (
        "魏、齐与马陵地望", (112.15,32.95,120.1,37.9),
        [marker(114.31,34.8,"魏 · 大梁",GOLD,shift=(-70,26)),
         marker(118.33,36.81,"齐 · 临淄",BLUE,shift=(-50,-45)),
         marker(115.68,35.6,"马陵地望待考",RED,True,shift=(15,-41))],
        [],
        "大梁、临淄为都城参照 · 战地与纪年有不同考证",
        "都城给出魏、齐的相对方位。马陵标记只指示豫东、鲁西方向的地望范围。"
    ),
    "bashu": (
        "秦入四川盆地", (100.7,28.5,110.5,36.2),
        [marker(108.81,34.4,"秦 · 咸阳",RED,shift=(-80,-44)),
         marker(104.06,30.66,"成都平原",BLUE,shift=(-65,21)),
         marker(106.55,29.56,"重庆一带",INK,shift=(13,-50))],
        [((108.81,34.4),(104.06,30.66),RED),((108.14,33.15),(106.55,29.56),RED)],
        "两处地名提示巴蜀范围 · 箭头标秦向盆地推进",
        "对照关中、成都平原和今重庆一带，理解秦的活动范围如何进入长江上游。线段表达两处方向。"
    ),
    "yan-qi": (
        "燕攻齐与齐复地", (115.05,34.1,121.7,40.55),
        [marker(116.25,39.88,"燕 · 蓟",RED,shift=(14,8)),
         marker(118.33,36.81,"齐 · 临淄",INK,shift=(-80,18)),
         marker(118.84,35.59,"莒",BLUE,shift=(-18,19)),
         marker(119.95,36.82,"古即墨一带",BLUE,True,shift=(12,-43))],
        [((116.25,39.88),(118.33,36.81),RED),((119.95,36.82),(118.33,36.81),BLUE)],
        "赤线标燕向齐推进 · 蓝线标齐从即墨一带复地",
        "《史记》记载燕军攻入临淄，莒与即墨仍守。对照东西两线可以理解受攻与后来收复是两个阶段。"
    ),
    "ying": (
        "楚的政治重心东移", (108.9,28.35,119.5,35),
        [marker(112.19,30.42,"郢 · 江汉",RED,shift=(-70,21)),
         marker(114.88,33.74,"陈",INK,shift=(-22,-46)),
         marker(116.79,32.58,"寿春",BLUE,shift=(13,17))],
        [((112.19,30.42),(114.88,33.74),RED),((114.88,33.74),(116.79,32.58),RED)],
        "前278年郢失守 · 陈、寿春为后来楚都参照",
        "图把江汉的郢、河南淮阳一带的陈、安徽寿县一带的寿春放在一起。箭头表示此后数十年间的政治重心变化。"
    ),
    "changping": (
        "长平与上党位置", (108.0,33.1,116.7,38.4),
        [marker(108.81,34.4,"秦 · 咸阳",RED,shift=(12,22)),
         marker(112.93,35.8,"长平 · 上党",GOLD,shift=(14,-42)),
         marker(114.47,36.61,"赵 · 邯郸",BLUE,shift=(13,-43))],
        [],
        "前260年秦赵交战 · 对照两国中心与上党",
        "把上党夹在两个政治中心之间看。这个位置能帮助理解争夺的重要性，史书的伤亡数字另行辨析。"
    ),
}

STORY_PLATES = {
    "mashan": (
        "一件楚衣的织料与纹样", "江陵马山一号楚墓 · 不同工艺可以出现在同一件衣服上",
        [("织造","锦与绢","锦可作袍面，绢可作里衬"),("镂空织料","罗","织物留有透气的小孔"),("织成后加工","刺绣","绣线在布面构成纹样")],
        None,
        "这幅示意图把织造和刺绣拆开。点出处可查看湖北省博物馆的马山出土锦袍。"
    ),
    "wei-reforms": (
        "魏国早期改革", "《史记·魏世家》与《汉书·食货志》分别提供线索",
        [("《史记》","任用人才","魏文侯时期"),("《汉书》","耕作与粮价","李悝的主张")],
        None,
        "两栏展示两种文献分别提供的线索。可与后来秦的商鞅变法对读，比较不同诸侯国改革的侧重点。"
    ),
    "tian-qi": (
        "齐都仍在临淄", "从姜姓齐君到田氏齐君 · 据《史记·田敬仲完世家》",
        [("春秋时期","姜姓齐君","以临淄为中心"),("前 386 年","田和","列为诸侯")],
        False,
        "齐国政治家族发生更替，临淄继续是重要都邑。前386年是田和被立为诸侯的时间点。"
    ),
    "gonghe": (
        "厉王出奔、共和与宣王", "前841年常用作连续纪年的起点 · 据《史记·周本纪》",
        [("此前","周厉王","出奔于彘"),("前 841 年","共和","进入共和纪年"),("前 827 年","周宣王","宣王元年")],
        False,
        "时间线显示史事先后。图里用“共和”标纪年阶段，其主持者仍有不同解释。"
    ),
    "song-peace": (
        "宋国调停晋楚", "前546年 · 据《左传·襄公二十七年》",
        [("北方大国","晋","参与约定"),("会盟地","宋","从中协调"),("南方大国","楚","参与约定")],
        True,
        "图中两条线表示晋、楚都参加在宋的会盟。会盟是一种协调，大国仍有各自的利益。"
    ),
    "mozi": (
        "墨家看人、国家与战争", "《墨子》以“兼相爱、交相利”说明应如何相待",
        [("兼爱","相互关照","及于他国他人"),("非攻","反对攻伐","看百姓的损失"),("尚贤","任用贤者","重才与德")],
        None,
        "三栏分别对应不同篇目的主张。把它们放在一起可读出墨家如何评价战争与治理。"
    ),
    "zhou-end": (
        "两次终结有先后", "前256年与前249年 · 据《史记·秦本纪》",
        [("前 256 年","西周国","周赧王卒"),("前 249 年","东周国","秦灭东周国")],
        False,
        "先读周赧王和西周国，再读东周国的终结。两处称谓指战国晚期的政治实体。"
    ),
}

FORM_PLATES = {
    "dingcun": ("丁村三棱尖状器", "形态示意 · 据中国国家博物馆藏品介绍",
        "左图画器身一般形态，右图画横断面的三角关系。馆藏页附出土石器原图，可继续对照。"),
    "qingchuan": ("青川木牍的形制和内容", "按馆藏记录绘制尺寸和书写栏位示意",
        "图以线条标出狭长木板上的书写栏位。四川省文物考古研究院的青川郝家坪墓地资料可查看木牍原件照片。"),
    "fall-wei": ("引水入大梁", "前225年 · 过程示意 · 具体河沟走向待考",
        "《史记》记秦军引水灌大梁。图示水进入城的关系，实地河沟走向和城市轮廓没有按此画法复原。"),
}


def media_item(id, title, kind, note, refs, im):
    key = id + "-plate"
    ref = refs[id]
    src = "media/preqin-" + key + ".webp"
    im.save(SITE / src, "WEBP", quality=89, method=5)
    return key, dict(event=id, src=src, title=title, kind=kind, tab="读图示意", note=note,
        width=im.width, height=im.height, source=ref["source"], sourceTitle="依据 · " + ref["citation"],
        author="先秦时空图", format="diagram")


def main():
    geo = load_geography()
    with Image.open(GEO / "terrain-east.webp") as image:
        terrain = image.convert("RGB")
    refs = geo["refs"]
    results = []
    for id,(title,bounds,markers,directions,footer,note) in MAP_PLATES.items():
        im = map_plate(title,footer,geo,terrain,bounds,markers,directions)
        results.append(media_item(id,title,"历史位置示意",note,refs,im))
    for id,(title,footer,steps,hub,note) in STORY_PLATES.items():
        im = cards(title,footer,steps,hub)
        results.append(media_item(id,title,"史事关系示意",note,refs,im))
    for id,(title,footer,note) in FORM_PLATES.items():
        key, item = media_item(id,title,"形制与过程示意",note,refs,artifact(title,footer,id))
        if id == "qingchuan":
            item.update(original="https://www.sckg.com/uploads/allimg/20230530/2-230530153020132.jpg",
                originalTitle="看考古所公布的青川木牍原件")
        results.append((key,item))
    title = "晋与韩、赵、魏的复原对照"
    key, item = media_item("jin-split",title,"历史范围对照",
        "两幅图采用约前460年与约前400年的同范围复原。对读从晋国到韩、赵、魏并列的变化，再看前403年周王的正式承认。",
        refs,jin_plate(geo,terrain))
    item.update(license="底图 CC BY 4.0", terms="https://creativecommons.org/licenses/by/4.0/",
        author="先秦时空图据 Cliopatria v0.2.1 改绘")
    results.append((key,item))

    manifest = SITE / "media-data.js"
    existing = json.loads(manifest.read_text(encoding="utf-8").split("=",1)[1].strip().removesuffix(";"))
    for key, row in results:
        existing[key] = row
    body = json.dumps(existing,ensure_ascii=False,indent=2)
    manifest.write_text("window.PRE_QIN_MEDIA = " + body + ";\n",encoding="utf-8")
    print(f"Rendered {len(results)} evidence plates")

def arrow(draw, a, b, color, dotted=False):
    x, y = a
    u, v = b
    distance = math.hypot(u-x, v-y)
    if distance < 9:
        return
    dx, dy = (u-x)/distance, (v-y)/distance
    offset = 17
    head = (u-offset*dx, v-offset*dy)
    stop = distance-offset-12
    if dotted:
        for start in range(10, int(stop), 18):
            end = min(start+10, stop)
            draw.line((x+start*dx, y+start*dy, x+end*dx, y+end*dy), fill=color, width=4)
    else:
        draw.line((x+9*dx, y+9*dy, *head), fill=color, width=5)
    hx, hy = head
    draw.polygon((head, (hx-19*dx+9*dy,hy-19*dy-9*dx),
                       (hx-19*dx-9*dy,hy-19*dy+9*dx)), fill=color)


def placed_label(draw, point, word, shift=(15, -41), color=INK):
    x, y = point
    dx, dy = shift
    text_font = font(27)
    length = draw.textlength(word, font=text_font)
    l = max(9, min(x+dx, draw.im.size[0]-length-24))
    top = max(8, min(y+dy, draw.im.size[1]-44))
    draw.rounded_rectangle((l-5, top-3, l+length+8, top+32), radius=4, fill=WHITE)
    draw.text((l, top), word, font=text_font, fill=color)


def fitted_bounds(bounds, width, height):
    west, south, east, north = bounds
    lon, lat = (west+east)/2, (south+north)/2
    target = width / height / math.cos(math.radians(lat))
    lon_half = max((east-west)/2, (north-south)/2*target)
    lat_half = lon_half / target
    return lon-lon_half, lat-lat_half, lon+lon_half, lat+lat_half


def map_box(geo, terrain, bounds, size, markers, directions=(), shapes=()):
    width, height = size
    west, south, east, north = fitted_bounds(bounds, width, height)
    xy = lambda point: ((point[0]-west)/(east-west)*width, (north-point[1])/(north-south)*height)
    w, h = terrain.size
    crop = ((west-89)*w/44, (47-north)*h/30, (east-89)*w/44, (47-south)*h/30)
    land = terrain.resize(size, Image.Resampling.BICUBIC, box=crop)
    land = Image.blend(land, Image.new("RGB", size, PAPER), .45)
    if shapes:
        tint = Image.new("RGBA", size)
        overlay = ImageDraw.Draw(tint)
        colors = {"Jin":"#77609a", "Zhao":"#48758f", "Wei":"#597440", "Han":"#ae762c"}
        for region in shapes:
            key = region["id"]
            if key not in colors:
                continue
            for ring in region["rings"]:
                overlay.polygon([xy(point) for point in ring], fill=colors[key]+"84", outline=colors[key]+"dc", width=3)
        land = Image.alpha_composite(land.convert("RGBA"), tint).convert("RGB")
    draw = ImageDraw.Draw(land)
    for river in geo["rivers"]:
        if river["rank"] > 3 and river.get("name") not in {"Fen","Han","Wei","Huai","Jinsha"}:
            continue
        route = river["path"]
        if any(west-.35 <= lon <= east+.35 and south-.35 <= lat <= north+.35 for lon,lat in route):
            draw.line([xy(point) for point in route], fill="#739eaa", width=3 if river["rank"] <= 3 else 2)
    for a,b,color in directions:
        arrow(draw, xy(a), xy(b), color, dotted=True)
    for lon,lat,name,color,approx,shift in markers:
        x,y = xy((lon,lat))
        radius = 14 if approx else 9
        ring = (x-radius,y-radius,x+radius,y+radius)
        if approx:
            for angle in range(0, 360, 60):
                draw.arc(ring, angle, angle+42, fill=color, width=4)
        else:
            draw.ellipse(ring, fill=color, outline=WHITE, width=3)
        placed_label(draw,(x,y),name,shift,color)
    draw.rectangle((0,0,width-1,height-1), outline=EDGE, width=2)
    return land


def map_plate(title, footer, geo, terrain, bounds, markers, directions):
    im = page(title, footer)
    l,t,r,b = MAP
    im.paste(map_box(geo, terrain, bounds, (r-l,b-t), markers, directions), (l,t))
    return im


def cards(title, footer, steps, hub=False):
    im = page(title, footer)
    draw = ImageDraw.Draw(im)
    count = len(steps)
    spacing = 286 if count == 3 else 420
    xs = [450+int((index-(count-1)/2)*spacing) for index in range(count)]
    if hub:
        arrow(draw,(xs[0]+104,296),(xs[1]-112,296),BLUE)
        arrow(draw,(xs[-1]-104,296),(xs[1]+112,296),RED)
    elif hub is False:
        for a,b in zip(xs,xs[1:]):
            arrow(draw,(a+104,296),(b-98,296),GOLD)
    for index,(x,(overline,label,caption)) in enumerate(zip(xs,steps)):
        chosen = index == (1 if count == 3 else 0)
        color = RED if chosen else INK
        draw.rounded_rectangle((x-106,190,x+106,404), 13, fill=WHITE, outline=color, width=3)
        draw.rectangle((x-105,210,x+105,249), fill=color)
        draw.text((x,229),overline,anchor="mm",fill=WHITE,font=font(22))
        draw.text((x,297),label,anchor="mm",fill=color,font=font(40,True))
        draw.text((x,356),caption,anchor="mm",fill=MUTED,font=font(23))
    return im


def artifact(title, footer, name):
    im = page(title, footer)
    draw = ImageDraw.Draw(im)
    if name == "dingcun":
        shape = [(139,379),(174,254),(230,183),(403,150),(374,262),(289,427),(183,426)]
        draw.polygon(shape, fill="#9f8e73", outline="#4d5f50", width=4)
        draw.polygon([(139,379),(230,183),(290,272),(289,427)], fill="#b8ad8c")
        draw.line((230,183,290,272,403,150), fill="#6e644b", width=3)
        draw.line((290,272,289,427), fill="#6e644b", width=3)
        draw.line((473,145,473,474), fill=EDGE, width=2)
        draw.polygon([(576,358),(670,194),(769,358)], fill="#a69f84", outline=INK, width=4)
        draw.text((272,482),"打制尖状器形",anchor="mm",fill=INK,font=font(31))
        draw.text((673,482),"三角形横断面",anchor="mm",fill=INK,font=font(31))
    elif name == "qingchuan":
        draw.text((450,160),"约 46 厘米",anchor="mm",fill=INK,font=font(32))
        draw.line((122,201,778,201), fill=INK,width=3)
        draw.line((122,187,122,215), fill=INK,width=3)
        draw.line((778,187,778,215), fill=INK,width=3)
        draw.rounded_rectangle((122,237,778,273), 4, fill="#c5a674", outline="#775f44", width=3)
        for y in [246,254,262]:
            draw.line((157,y,748,y), fill="#614b35",width=2)
        draw.text((448,310),"牍宽约 2.5 厘米",anchor="mm",fill=INK,font=font(28))
        for x, caption in [(238,"田界"),(450,"道路"),(660,"水渠")]:
            draw.line((x,343,x,388),fill=GOLD,width=3)
            draw.rounded_rectangle((x-72,384,x+72,459),9,fill=WHITE,outline=EDGE,width=2)
            draw.text((x,423),caption,anchor="mm",fill=INK,font=font(34))
    else:
        draw.polygon([(60,218),(292,218),(366,249),(417,253),(417,303),(359,299),(287,274),(60,274)], fill="#a8c2c2")
        draw.rectangle((465,154,818,479), fill="#ede0bc", outline=RED, width=8)
        draw.rectangle((510,207,773,435), outline="#ac8565",width=4)
        draw.polygon([(552,345),(589,320),(645,339),(683,317),(744,350),(744,400),(556,400)],fill="#aac2bd")
        arrow(draw,(298,258),(578,351),BLUE,dotted=True)
        draw.text((180,168),"河沟",anchor="mm",fill=BLUE,font=font(38))
        draw.text((637,245),"大梁",anchor="mm",fill=RED,font=font(43,True))
        draw.text((250,433),"引水入城的过程",anchor="mm",fill=INK,font=font(26))
    return im


def jin_plate(geo, terrain):
    im = page("晋与韩、赵、魏", "约前460年、约前400年复原图 · Cliopatria v0.2.1")
    draw = ImageDraw.Draw(im)
    view = (109.6,33.18,116.5,38.9)
    for left,year,label,points in [
        (25,"-460","约前 460 年",[(112.5,36.8,"晋","#614779",False,(14,-36))]),
        (460,"-400","约前 400 年",[(114.45,37.8,"赵",BLUE,False,(14,-38)),(111.48,36.28,"魏","#4b6332",False,(-44,-12)),
                                   (113.12,34.28,"韩",GOLD,False,(9,14))])
    ]:
        draw.text((left+205,120),label,fill=INK,font=font(28),anchor="mm")
        view_image = map_box(geo,terrain,view,(415,372),points,shapes=geo["history"][year])
        im.paste(view_image,(left,153))
    return im


if __name__ == "__main__":
    main()
