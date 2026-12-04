"""Assemble the art chronicle while retaining the original work permalinks."""
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
CURRENT_TRAILS = {
    "voices-crossing": ("三种歌声怎样传到新听众身边", "从贵州歌班、蒙古高原和萨普米，追查唱法如何经歌手、师徒、艺术节和广播被接续。"),
}
RECENT_RECHECK_TRAILS = {
    "recheck-early": ("手稿、口传与早期技艺", "沿实物、抄本、发掘记录或后世表演，追查哪些做法留下了可以核验的接续线索。"),
    "recheck-editions": ("书页、译本与跨海传播", "从版本、文字、印刷和记谱看作品怎样进入新语言与新读者的生活。"),
    "learning-arts": ("怎样在教室学会看、听与做", "沿歌本、教具、影片和展览，追查老师怎样把看、听和制作变成可传下去的课程。"),
    "recheck-modern": ("地方语言、公众与当代传承", "追查现代社群、创作者与机构怎样接续作品，使它进入新的公共生活。"),
}
CHRONICLE_REWORK_TRAILS = {
    "emotion-humor": ("笑声、反讽与一起发笑", "看笑话、皮影、表演与银幕怎样给人留出说不便说的话的空间。"),
    "emotion-solitude": ("独处、城市与现代自我", "沿自我书写、图像与剧场看人如何为孤独或焦虑找到可以分享的形式。"),
    "emotion-grief": ("灾疫、恐惧与集体哀悼", "看书页、手工合做与纪念行动怎样留下被失去的人。"),
    "emotion-care": ("脆弱、身体与照护", "从身体经验、障碍与日常照料追查谁得到新的表达和参与机会。"),
    "tangent-civil": ("文明薄弱带与中世纪长卷", "从西南社群、东亚边缘、东非海岸、蒙古高原和1200至1499年读起。"),
    "emotion-media": ("媒介怎样改变人的感受", "把邮政、留声机、网络符号和平台规则放回具体读者、听众与创作者的生活。"),
}
IMPACT_COVERAGE_TRAILS = {
    "impact-audit-early": (
        "早期法典、星表、医书与算法",
        "从西亚、非洲、中亚和东亚的抄本、印本与观测记录，查后人怎样改编、校订和教学。",
    ),
    "impact-audit-methods": (
        "数表、航海、观测与公共决定",
        "沿泥板、地图、天文底片、仪器与报告，找出研究如何进入教学、工程、治理与公共服务。",
    ),
    "impact-audit-modern": (
        "非洲、美洲、太平洋与北极的制度实践",
        "对照原来的主张、后来的法条或机构记录，查教育与公共生活发生了什么可见的变化。",
    ),
    "impact-audit-regions": (
        "亚洲与太平洋的测绘、教育和公共卫生",
        "从旧海图、读本、课程和污染调查出发，查谁把一项知识或地方经验接续成公共行动。",
    ),
}
PRIOR_COVERAGE_TRAILS = {
    "sparse-china": (
        "中国的早期器物、书画谱本与近现代工艺",
        "沿甲骨、拓本、传世书画与手艺追查后代如何考释、临写、再造和教学。",
    ),
    "sparse-steppe-ne": (
        "蒙古高原、南西伯利亚、日本与朝鲜半岛的传承",
        "从碑铭、造像和出版物读到绘画、歌唱、电影及舞台合作。",
    ),
    "sparse-ocean-north": (
        "太平洋与北极的器物、图像和社群传递",
        "看当地作者、工匠与研究者怎样保存、改编或重读早期与现代作品。",
    ),
    "sparse-afro-indo-americas": (
        "非洲、南亚、西亚及拉美的作品再读",
        "沿原物、档案、表演和书页，追查研究、复作、译介和出版留下的证据。",
    ),
}
THIN_TRAILS = {
    "thin-china": (
        "中国早期的书写、造像、建筑与声腔",
        "看古人留下的字帖、乐谱和造像，怎样被后世编校、演奏、修护或重新归位。",
    ),
    "thin-steppe-arctic": (
        "蒙古高原、南西伯利亚与北极的作品",
        "从草原碑刻、手工艺到北极社区的口述与档案，追踪释读、修复与再传。",
    ),
    "thin-oceania-americas": (
        "太平洋与美洲的早期营造和近现代再创作",
        "沿遗存、工艺、设计和影像找出续用、重建及解释它们的人。",
    ),
    "thin-asia-africa": (
        "南亚、东南亚、西亚与非洲的早期遗存和图像传播",
        "从印章、纺织、建筑与彩绘读到声音和动画，区分古代用法与后人能核实的接续。",
    ),
}
CONTINUITY_TRAILS = {
    "continuity-china": (
        "中国的书籍、画论与文学改写",
        "从诗、画谱、刻帖和小说追到具体的抄刊者、批评者、译者及改编者。",
    ),
    "continuity-eurasia": (
        "亚洲与非洲的译本、舞台和思想接续",
        "沿不同语言和媒介，追踪读者、表演者与编选者怎样把旧材料交给新的受众。",
    ),
    "continuity-americas": (
        "美洲、加勒比与太平洋的再写作",
        "看作者、编校者、音乐家、导演和社区怎样重读既有文本或整理社群记忆。",
    ),
    "continuity-reading": (
        "欧洲经典的图解、演绎与跨洋传播",
        "从原书、版画、录音和演出中，观察同一部作品怎样被另一代人重新使用。",
    ),
}
INHERITANCE_TRAILS = {
    "inheritance-east": (
        "东亚的人物、书籍与思想往来",
        "从作者和讲学者读到学生、编选者、译者和反驳者，追问谁把一种想法交到下一代手中。",
    ),
    "inheritance-afro": (
        "非洲、西亚和南亚的思想与文本传承",
        "沿手稿、辩论、抄本和口述记录，看文本怎样被讲授、译介并引出新的问题。",
    ),
    "inheritance-atlantic": (
        "欧洲、美洲、加勒比与太平洋的再写作",
        "沿著作、改编、课程和公共讨论，找接续旧材料的具体人和机构。",
    ),
    "inheritance-reading": (
        "从诗、书与理论到舞台和电视",
        "看译者、导演、评论家、演员和学生怎样把文本里的方法用到新的媒介。",
    ),
}
CIVIL_TRAILS = {
    "civil-ancient": (
        "早期文明的石构、文字与器物",
        "从古代城址、铭文和器物追到学习、复原、研究及返还的记录。",
    ),
    "civil-medieval": (
        "700至1799年的城市、书写与表演",
        "沿寺院、宫廷、海路和社群的作品，找后来谁继承、改写或重新使用了它们。",
    ),
    "civil-modern": (
        "近现代艺术在不同社群的传播",
        "看歌曲、影像、表演和设计如何走进学校、展馆、社区和跨国媒体。",
    ),
    "civil-east": (
        "东亚与蒙古高原的艺术、译本和表演",
        "沿壁画、史诗、仪轨、歌舞和银幕，查作品怎样跨越年代、语言与观看场所。",
    ),
}
CROSS_TRAILS = {
    "cross-early": (
        "1200年以前的图像、器物与公共营造",
        "从美洲土工和壁画读到东亚金工、太平洋石构。留意实物怎样进入复原、返还、保护和教学。",
    ),
    "cross-middle": (
        "1200至1949年的南亚、东南亚、非洲及其他地区",
        "沿建筑、碑刻、书写和表演，追到使用实物的工匠、学生与当地社群。",
    ),
    "cross-late": (
        "1950年以来的亚洲艺术思想与公共实践",
        "看艺术家、设计者与机构如何通过作品、展览和教育改变谁能参与和观看。",
    ),
    "cross-latin": (
        "拉美电影、装置与公共空间",
        "沿放映、展馆、唱片和社区活动找接受者，观察作品怎样从一个场合进入另一个场合。",
    ),
}
DEPTH_TRAILS = {
    "depth-before-common-era": (
        "公元前的建筑、器物与文字",
        "最早三个时段原有条目最少。沿遗址、器物与文字找实际用途，也可追到现代复原、保存与教学的记录。",
    ),
    "depth-pacific-east": (
        "早期太平洋与东亚",
        "沿建筑、绘画、航海图和地方遗存，读太平洋岛民以及日本、朝鲜半岛使用、传递这些作品的办法。",
    ),
    "depth-latin-america": (
        "拉美与加勒比的建筑、图像与小说",
        "从19世纪原有的少数案例往外查，再看近现代的建筑怎样为居民提供图书、活动和公共空间。",
    ),
    "depth-ideas-and-media": (
        "1990至2009年的艺术批评与网络艺术",
        "从批评文章、策展和网页作品读起。留意谁采用一种观看方法，谁将网页改作新作品，又是谁为旧作品恢复了可访问的版本。",
    ),
    "depth-africa-arctic": (
        "近现代非洲、北极及相关地区",
        "沿博物馆、图书馆、剧场与出版项目，查作品怎样在当地被使用，也看哪些公共空间和机构由此有了新用途。",
    ),
}
RE_AUDIT_TRAILS = {
    "re-audit-ancient": (
        "史前至1499年 · 新增",
        "从实物与手稿读起。留意哪些曾被传抄或沿贸易路线流通，哪些又在现代被重新辨认、研究或用于创作。",
    ),
    "re-audit-earlymodern": (
        "1500至1899年 · 新增",
        "看印本、图版、展览和公共空间怎样改变学习与观看的机会，也看这些改变如何分配给不同人。",
    ),
    "re-audit-modern": (
        "1900年至今 · 新增",
        "沿课程、展演、社区项目和制度记录追问，谁采用了新的表达方式，后来发生了什么。",
    ),
}
CLOSURE_TRAILS = {
    "closure-eurasian-textiles": (
        "欧亚北极的早期织物",
        "从北欧陶片上的织纹线索到西伯利亚保存的缝衣与织物。留意哪些细节来自实物，哪些来自复原实验，哪些还有不同解释。",
    ),
    "closure-tuvalu": (
        "图瓦卢的现代音乐",
        "顺着表演、田野录音和新作品的年份，找图瓦卢的歌唱怎样在岛屿、移民社群和国际舞台上传开。",
    ),
    "closure-nauru": (
        "瑙鲁的现代音乐",
        "循档案录音、公开演出及当代作品追踪歌者、听众和使用场合。口传曲目的记录年份标在时间线上。",
    ),
}
FRONTIER_TRAILS = {
    "frontier-arctic": (
        "北极原住民的工艺",
        "从木作、雕刻与缝制的痕迹读起，再看当地制作者怎样教下一代辨认材料，怎样决定作品的使用和归属。",
    ),
    "frontier-central-asia": (
        "中亚的音乐与织物",
        "循织纹、乐器、乐谱和演出记录查找使用它们的人。可以对照古代实物怎样远行，近现代的乐师与织工又怎样传授各自的技艺。",
    ),
    "frontier-pacific": (
        "太平洋岛屿的现代音乐",
        "按演出、录音、广播或开课的年份读。留意歌舞怎样沿岛际迁徙传开，又怎样回到节庆、语言教学与公共生活。",
    ),
}
AUDIT_TRAILS = {
    "audit-ancient": ("史前至1499年", "从遗址、器物和手稿追问，哪些形象曾被礼拜、传抄或带到远处。"),
    "audit-earlymodern": ("1500至1899年", "留意书坊、工坊、展览与新媒介怎样把一件作品送到新读者手里。"),
    "audit-modern": ("1900年至今", "从重演、改编、公共讨论与实际项目追踪作品的后续用途。"),
}
TRAILS = {
    "regional-opera": (
        "中国地方戏",
        "顺着声腔、戏班和剧本读。一个故事到了另一地，唱词、身段和人物可以跟着地方观众变。学校、巡演、电影和网络又让这些本地的声音抵达别处。",
    ),
    "latam-translation": (
        "拉美小说的翻译传播",
        "从译本出版或产生回响的年份读起。留意谁选中了原作，译者如何处理语言和叙事，作品又通过评论、新译、课程或读书会进入怎样的公共讨论。",
    ),
    "player-creation": (
        "电子游戏里的玩家创作",
        "从关卡、模组到影片和公共空间模型。沿作品追踪玩家怎样分享自己的做法，其他人怎样接手，以及平台、版权与收益规则怎样左右创作。",
    ),
}
READER_TRAILS = {**CURRENT_TRAILS, **RECENT_RECHECK_TRAILS, **CHRONICLE_REWORK_TRAILS, **IMPACT_COVERAGE_TRAILS, **PRIOR_COVERAGE_TRAILS, **THIN_TRAILS, **CONTINUITY_TRAILS, **INHERITANCE_TRAILS, **CIVIL_TRAILS, **CROSS_TRAILS, **DEPTH_TRAILS, **RE_AUDIT_TRAILS, **CLOSURE_TRAILS, **FRONTIER_TRAILS, **AUDIT_TRAILS, **TRAILS}
EARLIER_ADDITIONS = {
    "places": "佩饰、土地与社群记忆",
    "lived": "亚洲的工艺、居住与民间演出",
    "soundstage": "声音、舞台与银幕",
    "publicdesign": "版面、标识与公共艺术",
}
AREAS = {
    "中国": ("中国", "台湾", "敦煌", "香港"),
    "蒙古高原与南西伯利亚": ("蒙古高原", "蒙古国", "南西伯利亚", "图瓦共和国"),
    "日本与朝鲜半岛": ("日本", "朝鲜", "韩国"),
    "南亚与东南亚": ("南亚", "东南亚", "印度", "印尼", "爪哇", "柬埔寨", "缅甸", "越南", "泰国", "尼泊尔", "巴基斯坦", "斯里兰卡", "菲律宾", "马来西亚", "新加坡", "孟加拉", "老挝", "不丹", "马尔代夫", "文莱", "东帝汶"),
    "西亚与中亚": ("西亚", "中亚", "波斯", "伊朗", "两河", "伊拉克", "叙利亚", "耶路撒冷", "土耳其", "奥斯曼", "阿富汗", "黎巴嫩", "巴勒斯坦", "以色列", "伊斯法罕", "哈萨克斯坦", "乌兹别克斯坦", "塔吉克斯坦", "吉尔吉斯斯坦", "土库曼斯坦", "帕米尔", "粟特", "亚美尼亚", "格鲁吉亚", "阿塞拜疆"),
    "非洲": ("非洲", "东非", "西非", "北非", "南非", "埃及", "卢旺达", "坦桑尼亚", "埃塞俄比亚", "肯尼亚", "摩洛哥", "马里", "尼日利亚", "加纳", "塞内加尔", "刚果", "突尼斯", "喀麦隆", "苏丹", "阿尔及利亚"),
    "欧洲": ("欧洲", "北欧", "希腊", "法国", "英国", "英格兰", "德国", "德语", "意大利", "西班牙", "瑞士", "荷兰", "乌克兰", "奥地利", "比利时", "爱尔兰", "葡萄牙", "挪威", "瑞典", "芬兰", "丹麦", "波兰", "捷克", "莫斯科", "圣彼得堡", "列宁格勒"),
    "美国与加拿大": ("美国", "加拿大", "阿拉斯加"),
    "拉丁美洲与加勒比": ("拉丁美洲", "墨西哥", "南美洲", "中美洲", "加勒比", "阿根廷", "巴西", "智利", "哥伦比亚", "古巴", "秘鲁", "危地马拉", "乌拉圭", "波多黎各", "委内瑞拉", "厄瓜多尔", "玻利维亚", "海地", "多米尼加", "牙买加"),
    "大洋洲与太平洋": ("大洋洲", "太平洋", "夏威夷", "澳大利亚", "新西兰", "萨摩亚", "塔希提", "斐济", "汤加", "瓦努阿图", "新喀里多尼亚", "关岛", "北马里亚纳", "巴布亚新几内亚", "所罗门群岛", "基里巴斯", "图瓦卢", "瑙鲁", "密克罗尼西亚"),
    "北极及亚北极": ("北极", "因纽特", "格陵兰", "努纳武特", "努纳维克", "努纳齐亚武特", "伊努皮亚特", "尤皮克", "楚科奇", "阿留申", "白令海", "乌纳干", "乌南干", "萨普米", "萨米", "阿拉斯加"),
}
AREA_PATTERNS = {
    "北极": r"北极(?!以南)",
    "哥伦比亚": r"(?<!不列颠)哥伦比亚(?!河|高原)",
    "希腊": r"希腊(?!语)",
    "芬兰": r"(?<!纽)芬兰",
    "西亚": r"(?<!尼)(?<!来)西亚",
    "马里": r"马里(?!亚纳|兰)",
    "古巴": r"古巴(?!比伦|克特里亚)",
}
AREA_MATCHERS = {
    area: re.compile("|".join(AREA_PATTERNS.get(name, re.escape(name)) for name in names))
    for area, names in AREAS.items()
}
FORMS = {
    "绘画、版画与漫画": ("绘画", "岩画", "壁画", "版画", "版刻", "木刻", "年画", "插图", "插画", "山水画", "图像", "镶嵌画", "风俗画", "手绘", "树皮画", "漫画", "历史画", "石印", "绘图", "油画", "组画", "细密画", "诗画"),
    "雕塑与装置": ("雕塑", "浮雕", "陶塑", "石雕", "玉雕", "木雕", "画像石", "纪念碑", "装置", "现成品", "造像", "雕刻", "塑像"),
    "工艺、服饰与器物": ("服饰", "服装", "器物", "工艺", "纺织", "织造", "织绣", "编织", "编构", "刺绣", "拼布", "剪纸", "蜡染", "手艺", "织物", "珠饰", "陶艺", "陶瓷", "铸造", "贝珠", "青铜器", "镶嵌", "面具", "文面", "彩色玻璃", "航海教具", "编带"),
    "建筑与公共空间": ("建筑", "园林", "公共景观", "城市设计", "聚落布局", "庙宇", "公共空间", "礼仪空间", "园景", "石构", "会堂"),
    "文学、口传与翻译": ("小说", "文学", "诗歌", "诗学", "歌诗", "史诗", "叙事诗", "说书", "口头", "口述", "翻译", "译本", "英译", "写作", "重译", "传说", "戏文", "故事", "戏剧理论", "散文", "文库", "抒情诗", "自译", "游记", "回忆录"),
    "音乐与声音": ("音乐", "民歌", "歌曲", "歌唱", "声乐", "吟诵", "乐谱", "民谣", "礼乐", "歌舞", "合唱", "歌剧", "唱片", "录音", "说唱", "木琴", "音响", "曲调", "广播", "节奏", "交响乐", "螺号", "声学", "乐器", "器乐", "乐舞", "弦乐", "吟唱", "乐团", "手鼓", "彩绘鼓", "管弦乐", "爵士乐", "配乐"),
    "戏剧、戏曲与舞蹈": ("戏剧", "舞蹈", "现代舞", "芭蕾", "歌舞", "乐舞", "剧场", "戏曲", "舞剧", "舞台", "话剧", "唱腔", "偶戏", "皮影", "昆腔", "目连戏", "南戏", "弋阳腔", "梨园戏", "藏戏", "徽班", "梆子", "秦腔", "花鼓戏", "梅戏", "公案戏", "歌仔戏", "莆仙戏", "越剧", "豫剧", "京剧", "楚剧", "晋剧", "评剧", "昆剧", "粤剧", "潮剧", "琼剧", "滇剧", "龙江剧", "川剧", "歌剧", "音乐剧", "广播剧", "武戏", "地方戏", "身体表演", "酬神演出"),
    "摄影、电影与动画": ("摄影", "电影", "影像", "动画", "纪录片", "电视", "纪录影像"),
    "设计、文字与印刷": ("设计", "书法", "文字", "石刻", "铭文", "书写", "书籍", "印刷", "期刊", "报刊", "出版", "地图", "海报", "手抄", "手卷", "图形", "印本", "刊印", "排印", "写本"),
    "电子游戏与数字创作": ("游戏", "玩家", "关卡", "数字", "编程", "生成艺术", "网络艺术", "像素美术", "虚拟"),
    "艺术思想与批评": ("美学", "艺术教育", "哲学", "伦理", "批评", "理论", "画论", "诗学", "文学思想", "图像思想", "思想评论", "教育思想", "观看规范", "教育与艺术实践", "艺术思想"),
    "展览、策展与纪念": ("展览", "巡展", "策展", "博物馆", "馆藏", "纪念", "收藏", "档案", "展演", "展陈"),
    "数学、科学与工程": ("数学", "几何证明", "静水力学", "天文学", "物理学", "化学", "生物学", "地质学", "科学史", "电气工程", "通信工程", "考古测年", "生态恢复"),
    "医学、护理与公共卫生": ("公共卫生", "流行病学", "护理", "人道组织", "医疗", "医学"),
    "社会思想、教育与制度": ("政治思想", "法律思想", "法政文书", "公共制度", "权利思想", "教育思想", "制度研究", "公共资源治理", "妇女组织", "国际制度", "发展经济学", "成人识字"),
    "计算、统计与信息传播": ("计算思想", "机械计算", "人口统计", "信息处理", "信息传播", "信息论", "信息系统", "超文本", "通信标准", "统计地图", "统计图表", "社会指标", "金融模型"),
}

def read(relative):
    return json.loads((ROOT / relative).read_text(encoding="utf-8-sig"))

def assemble():
    periods = read("art-periods.json")
    pairs = read("art-pairs.json")
    records = read("catalogue.json")
    for i, record in enumerate(records, 1):
        record["id"] = f"work-{i}"
    for file in sorted(ROOT.glob("art-expansion-*.json")):
        section = file.stem.removeprefix("art-expansion-")
        for record in read(file):
            digest = hashlib.sha256(record["title"].encode()).hexdigest()[:12]
            record["id"] = f"work-{digest}"
            group = section.removesuffix("-extra")
            if section.startswith("audit-"):
                if record["year"] < 1500:
                    group = "audit-ancient"
                elif record["year"] < 1900:
                    group = "audit-earlymodern"
                else:
                    group = "audit-modern"
            if group in READER_TRAILS or group in EARLIER_ADDITIONS:
                record["newSection"] = group
            records.append(record)
    for record in records:
        assert all(record.get(key) for key in ("date", "title", "medium", "region", "idea", "mechanism", "effect", "limit", "evidence", "topic", "source", "url"))
        assert isinstance(record["year"], int) and record["year"] != 0, record["title"]
        for label, key in (("source", "url"), ("source2", "url2")):
            url = record.get(key)
            if url:
                assert record.get(label) and urlsplit(url).scheme in ("https", "http"), record["title"]
        record["periodId"] = next(p["id"] for p in reversed(periods) if p["start"] <= record["year"])
        region = record["region"]
        record["areas"] = [area for area, matcher in AREA_MATCHERS.items() if matcher.search(region)]
        assert record["areas"], record["region"]
        medium = record["medium"]
        record["forms"] = [form for form, terms in FORMS.items() if any(term in medium for term in terms)]
        assert record["forms"], (record["title"], medium)
    records.sort(key=lambda r: r["year"])
    titles = {r["title"] for r in records}
    assert len(titles) == len({r["id"] for r in records}) == len(records)
    assert all(pair[k] in titles for pair in pairs for k in ("leftTitle", "rightTitle"))
    assert {p["id"] for p in periods} == {r["periodId"] for r in records}
    data = dict(periods=periods, records=records, pairs=pairs,
                currentTrails=list(CURRENT_TRAILS), readerTrails=list(READER_TRAILS))
    (ROOT / "art-timeline-data.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return data

if __name__ == "__main__":
    data = assemble()
    print(len(data["periods"]), "chapters,", len(data["records"]), "works")
