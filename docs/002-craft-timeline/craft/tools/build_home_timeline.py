"""Build the offline homepage index from the published craft research pages."""

from argparse import ArgumentParser
from collections import Counter
from dataclasses import dataclass, field
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
START = "    <!-- home timeline: start -->"
END = "    <!-- home timeline: end -->"
OPEN_DATE = 9999
VOID = set("area base br col embed hr img input link meta param source track wbr".split())


@dataclass
class Element:
    tag: str
    attrs: dict = field(default_factory=dict)
    children: list = field(default_factory=list)
    line: int = 0

    @property
    def text(self):
        return " ".join("".join(child.text if isinstance(child, Element) else child
                                for child in self.children).split())

    def elements(self, tag=None, css_class=None):
        for child in self.children:
            if isinstance(child, Element):
                if (not tag or child.tag == tag) and (
                    not css_class or css_class in child.attrs.get("class", "").split()
                ):
                    yield child
                yield from child.elements(tag, css_class)

    def first(self, tag=None, css_class=None):
        return next(self.elements(tag, css_class))

    def by_id(self, name):
        return next(node for node in self.elements() if node.attrs.get("id") == name)


class Document(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.root = Element("document")
        self.stack = [self.root]
        self.feed(filename.read_text(encoding="utf-8-sig"))

    def handle_starttag(self, tag, attrs):
        node = Element(tag, dict(attrs), line=self.getpos()[0])
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


@dataclass
class Entry:
    url: str
    year: int
    date: str
    title: str
    note: str
    topic: str
    category: str
    methods: tuple = ()


KINDS = {
    "society": "社会总线",
    "daily": "生活技艺",
    "process": "工序台账",
    "technique": "技法与构造",
    "workers": "手艺人",
    "subject": "单项技艺",
    "books": "书与实物",
}

PERIODS = [
    ("prehistoric", "早期技术与定居", "约 330 万年前至公元前 4000 年前后", -4000),
    ("ancient", "城市、交换与早期工程", "公元前 4000 年—公元前 1 年", 1),
    ("first-millennium", "专门工坊与跨地知识", "公元 1—999 年", 1000),
    ("preindustrial", "工艺书、作坊与市场", "1000—1799 年", 1800),
    ("industrial", "近代工厂和城市服务", "1800—1899 年", 1900),
    ("early-modern", "机械进入生产与生活", "1900—1949 年", 1950),
    ("postwar", "生产组织、标准与跨地区分工", "1950—1999 年", 2000),
    ("present", "当代工作、维护与传习", "2000 年以来（含无具体年份的当代案例）", OPEN_DATE + 1),
]

# Broad eras and contested dates keep their source label. These keys only place the
# records in an approximate reading order, with no inferred date in the output.
DATE_ORDER = {
    "wood.html#kaogong": -400,
    "woodworkers.html#works": 800,
    "woodworkers.html#orders": 1594,
    "woodworkers.html#learning": 1916,
    "woodworkers.html#mill": 1956,
    "bamboo.html#cai-ping": -500,
    "technique-ledger.html#textile-gengzhi": 1145,
    "technique-ledger.html#pub-paper": -200,
    "technique-ledger.html#machine-wheel": -400,
    "technique-ledger.html#machine-susong": 1090,
    "technique-ledger.html#utilities-rome": 99,
    "society.html#belitung": 826,
    "society.html#iron-casting": -100,
}

# Only clearly shared objects, cases or records are grouped. The first listed
# entry provides the row summary; every matching source still gets its own link.
SHARED_CASES = [
    "society#kalambo wood#kalambo wood-origins#kalambo",
    "society#gantangqing wood#gantangqing wood-origins#gantangqing",
    "society#threads textile#flax",
    "society#jomon everyday-skills#food-jomon",
    "society#dhra everyday-skills#food-granary",
    "society#jingtoushan bamboo#jingtoushan",
    "society#hemudu wood#hemudu woodworkers#early wood-process#hemudu technique-ledger#making-tenon wood-origins#hemudu index#home-people-early techniques#joinery-hemudu",
    "society#liangzhu technique-ledger#utilities-liangzhu",
    "society#uruk technique-ledger#log-grain",
    "society#harappa technique-ledger#log-weights",
    "society#dujiangyan technique-ledger#utilities-dujiangyan",
    "society#han-loom wood#loom textile#han technique-ledger#textile-pattern wood-workshops#loom",
    "society#qimin-preserves everyday-skills#food-winter-vegetables",
    "techniques#home-electric-refrigerator everyday-skills#food-refrigeration",
    "techniques#cold-chain-handoffs society#food-safety-records",
    "society#diamond technique-ledger#pub-block",
    "society#quanzhou technique-ledger#log-port",
    "society#yingzao wood#module wood-process#yingzao technique-ledger#making-module technique-ledger#utilities-yingzao structures#timber-module wood-workshops#module index#home-people-standards techniques#build-module",
    "society#cheng-dawei observation#abacus",
    "society#arkwright textile#water-frame technique-ledger#textile-roller",
    "society#lowell textile#lowell",
    "society#london everyday-skills#water-sewers technique-ledger#utilities-london",
    "everyday-skills#roof-rain-tulou techniques#tulou-ramming",
    "techniques#shenyang-courtyard-outlet everyday-skills#roof-rain-shenyang",
    "techniques#yangxin-hidden-rainwater everyday-skills#roof-rain-yangxin",
    "society#shanghai textile#shanghai technique-ledger#textile-batches",
    "society#toyoda textile#toyoda technique-ledger#textile-replenish",
    "society#nc technique-ledger#machine-nc",
    "society#container technique-ledger#log-box",
    "society#retail-barcode technique-ledger#log-barcode",
    "society#laser-typesetting technique-ledger#pub-laser",
    "society#bangladesh everyday-skills#lighting-solar",
    "society#supply-chain-events technique-ledger#log-events",
    "society#repair everyday-skills#home-repair-parts",
    "society#vision textile#vision",
    "society#qianshanyang-silk bamboo#qianshanyang textile#qianshanyang wood-process#qianshanyang technique-ledger#making-basket techniques#weaving-qianshanyang",
    "society#ming-woven-lacquer bamboo#ming-box wood-process#box technique-ledger#making-frame",
    "society#susong-clock technique-ledger#machine-susong techniques#hydraulic-clock",
    "society#han-paper techniques#paper-han",
    "technique-ledger#machine-thread techniques#screw-thread",
    "society#unimate technique-ledger#machine-unimate",
    "bamboo#akari wood#akari",
    "wood#kaogong technique-ledger#machine-wheel wood-origins#kaogong",
    "wood#furniture wood-process#table technique-ledger#making-table wood-workshops#furniture index#home-people-orders techniques#joinery-table",
    "wood#bentwood wood-process#thonet technique-ledger#making-bent wood-workshops#modern techniques#chair-disassembly",
    "society#yangshi-lei wood#model structures#scale-model wood-workshops#model",
    "wood#plywood wood-process#eames technique-ledger#making-plywood",
    "wood-process#panel technique-ledger#making-panel",
    "textile#gengzhi technique-ledger#textile-gengzhi",
    "textile#tiangong technique-ledger#textile-cotton",
    "technique-ledger#pub-color print#bamboo-plates",
    "bamboo#papermould paper#paper-history techniques#paper-fibres",
    "technique-ledger#machine-roles index#home-people-automation",
    "techniques#guangzhou-westgate-water-tower everyday-skills#water-guangzhou",
]

PAGE_GROUPS = {
    "年代表与工艺专题": "society everyday-skills techniques technique-ledger wood woodworkers wood-process wood-origins wood-workshops bamboo textile",
    "行业、工位与交接": "modern-trades industry textile-handoff skills-handoff",
    "能力、典籍与观察": "craft-capabilities atlas materials structures observation performance print paper weave mend craft-reading-card",
    "实践与记录": "floor-lamp floor-lamp-full-scale wood-practice bamboo-practice textile-product entry-tray product-paths record",
}

BOOK_NODES = [
    ("materials", "coil", 1948, "1948 年学艺、1998 年收徒 · 海南昌江", "制陶"),
    ("materials", "resist", 1989, "1989 年进厂 · 云南大理周城", "扎染与传习"),
    ("materials", "papercut", 2012, "2012 年展示作品，2018 年口述 · 河北蔚县", "剪纸与传习"),
    ("structures", "timber-module", 1103, "1103 年刊行 · 北宋", "营造工艺"),
    ("structures", "scale-model", 1874, "清同治末 · 北京圆明园", "建筑模型"),
    ("structures", "equal-arm", -400, "战国 · 楚地", "称量与复核"),
    ("observation", "abacus", 1592, "1592 年编成 · 《算法统宗》", "珠算"),
    ("observation", "cyanotype", 1843, "1843 年起分册发行 · 英国", "蓝晒与标本记录"),
    ("performance", "shadow", 1900, "清末民初影人 · 河北唐山", "皮影"),
    ("performance", "kunqu", 1921, "1921 年传习所创办 · 苏州", "昆曲与传习"),
    ("performance", "qin", 650, "7—8 世纪唐写本", "古琴记谱"),
    ("print", "bamboo-plates", 1633, "1633 年 · 南京《十竹斋书画谱》", "套色印刷"),
    ("paper", "paper-history", 1637, "1637 年初刊 · 《天工开物·杀青》", "抄纸与旧纸再用"),
    ("weave", "weave-history", 1400, "约 1400—1550 年的秘鲁头巾，1965 年见阿尔伯斯图版", "织物与设计"),
    ("mend", "mend-history", 1814, "1814 年 · 美国威尔明顿", "衣物修补"),
    ("wood-origins", "kalambo", -474050, "至少约 47.6 万年前 · 卡兰博瀑布", "木构件证据对读"),
    ("wood-origins", "gantangqing", -298050, "约 30 万年前 · 甘棠箐", "木柄工艺细读"),
    ("wood-origins", "hemudu", -5050, "距今约 7000—5000 年 · 河姆渡", "梁头榫细读"),
    ("wood-origins", "kaogong", -400, "先秦技艺及后世传本 · 《考工记》", "轮匠验收与版本"),
    ("wood-workshops", "loom", -150, "西汉 · 成都老官山", "木织机和织工的配合"),
    ("wood-workshops", "module", 1103, "1103 年刊行 · 北宋", "尺度、用料与核工"),
    ("wood-workshops", "furniture", 1595, "1595 年年款 · 充庵铭画案", "画案构件和定制者"),
    ("wood-workshops", "modern", 1859, "1859 年 · 维也纳", "曲木椅装箱与装配"),
    ("wood-workshops", "model", 1874, "清同治末 · 北京圆明园", "烫样与改图"),
]


def classify_year(url, date):
    if url in DATE_ORDER:
        return DATE_ORDER[url]
    if date.startswith(("当代", "今天", "现在")):
        return OPEN_DATE
    number = re.search(r"\d+(?:\.\d+)?", date)
    if not number:
        raise ValueError(f"Need a representative year for {url}: {date}")
    amount = float(number.group())
    unit = date[number.end():].lstrip()
    if "年前" in date or "距今" in date:
        return 1950 - int(amount * (10000 if unit.startswith("万") else 1))
    if "公元前" in date:
        return -int(amount * (1000 if "千纪" in date else 100 if "世纪" in date else 1))
    if "世纪" in date and amount < 30:
        return int((amount - 1) * 100)
    return int(amount)


def short_note(text):
    first, stop, _ = text.partition("。")
    return first + stop


def read_entries(documents):
    entries = []

    def add(page, node, date, heading, description, topic, category, year=None, methods=(), effect=""):
        url = f"{page}.html#{node.attrs['id']}"
        entries.append(Entry(url, classify_year(url, date) if year is None else year,
                             date, heading, short_note(description) + short_note(effect),
                             topic, category, methods))

    for node in documents["society"].elements("li", "arc-case"):
        topics = [link.text.removeprefix("串读·") for link in node.elements("a", "case-route")]
        date = node.first(css_class="case-date")
        when = " ".join(part.strip() for part in date.children if isinstance(part, str)).strip()
        why, impact, _ = list(node.elements("dd"))
        key = node.attrs.get("data-sort-year")
        add("society", node, when + " · " + date.first("span").text, node.first("h3").text,
            why.text, "／".join(topics) or node.first("h3").text, "society",
            int(key) if key is not None else classify_year(f"society.html#{node.attrs['id']}", when),
            effect=impact.text)

    for series in documents["everyday-skills"].elements("section", "daily-branch"):
        for node in series.first("ol", "daily-timeline").elements("li"):
            add("everyday-skills", node, node.first(css_class="date").text,
                node.first("h4").text, list(node.elements("p"))[1].text, series.first("h3").text,
                "daily", int(node.attrs["data-year"] or OPEN_DATE))

    for chain in documents["technique-ledger"].elements("section", "process-chain"):
        label = chain.first(css_class="kicker").text
        for node in chain.first("ol", "process-steps").elements("li"):
            description = list(node.elements("p"))[1]
            add("technique-ledger", node, node.first(css_class="step-date").text,
                node.first("h3").text, "".join(part for part in description.children
                                              if isinstance(part, str)).strip(), label, "process")

    for node in documents["techniques"].elements("article", "technique-case"):
        why, impact, _ = node.elements("dd")
        add("techniques", node, node.first(css_class="technique-date").text,
            node.first("h3").text, why.text, node.first(css_class="technique-topic").text,
            "technique", int(node.attrs["data-year"]), effect=impact.text)

    for page, label in (("wood", "木工"), ("bamboo", "竹编"), ("textile", "纺织")):
        for node in documents[page].elements("li", "moment"):
            if node.attrs["id"] == "today":
                continue
            when = node.first(css_class="when")
            add(page, node, when.first("strong").text + " · " + when.first("span").text,
                node.first("h2").text, node.first(css_class="evidence").text, label, "subject",
                classify_year(f"{page}.html#{node.attrs['id']}", when.first("strong").text))

    for node in documents["wood-process"].elements("section", "wood-era"):
        methods = tuple(item.text for item in node.first("ul", "wood-methods").elements("h3"))
        description = list(node.first("header").elements("p"))[2]
        add("wood-process", node, node.first(css_class="period").text, node.first("h2").text,
            description.text.removeprefix("为什么会改").strip(), "木工细目", "process", methods=methods)

    for node in documents["woodworkers"].elements("article", "worker-stage"):
        section = list(node.elements("dd"))
        add("woodworkers", node, node.first(css_class="date").text, node.first("h3").text,
            section[1].text, "木匠职业史", "workers")

    for page, anchor, year, date, label in BOOK_NODES:
        node = documents[page].by_id(anchor)
        add(page, node, date, node.first("h2").text, node.first("p").text, label, "books", year)

    for slug, year in (("early", -5050), ("standards", 1103), ("orders", 1594),
                       ("factory", 1930), ("bamboo", 1973), ("automation", OPEN_DATE)):
        node = documents["index"].by_id("home-people-" + slug)
        add("index", node, node.first(css_class="period").text, node.first("h3").text,
            list(node.elements("p"))[1].text, "劳动与传习", "workers", year)
    return entries


def links_for_group(entries):
    labels = Counter(entry.category for entry in entries)
    return "".join(
        f'<a href="{escape(entry.url)}" title="{escape(entry.title)}">{escape(KINDS[entry.category])}'
        f'{(" · " + escape(entry.topic)) if labels[entry.category] > 1 else ""}</a>'
        for entry in entries
    )


def row(entries):
    first = entries[0]
    kinds = " ".join(dict.fromkeys(entry.category for entry in entries))
    topics = list(dict.fromkeys(entry.topic for entry in entries if entry.topic != entry.title))
    methods = tuple(dict.fromkeys(method for entry in entries for method in entry.methods))
    terms = " ".join(f"{e.date} {e.title} {e.topic} {e.note} {KINDS[e.category]}" for e in entries)
    methods_line = (
        f'<p class="overview-methods">工艺细目 · {escape("、".join(methods))}</p>' if methods else ""
    )
    return f"""          <li class="overview-record" data-kinds="{kinds}" data-terms="{escape(terms)}">
            <p class="overview-date">{escape(first.date)}</p><div class="overview-content">
              <h4><a href="{escape(first.url)}">{escape(first.title)}</a></h4>
              <p>{escape(first.note)}</p>{methods_line}
              <p class="overview-links">{links_for_group(entries)}{f'<span>{escape(" / ".join(topics))}</span>' if topics else ''}</p>
            </div>
          </li>"""


def group_entries(entries):
    lookup = {}
    for group in SHARED_CASES:
        ids = [key.replace("#", ".html#", 1) for key in group.split()]
        lookup.update({key: ids[0] for key in ids})
    missing = set(lookup) - {entry.url for entry in entries}
    if missing:
        raise ValueError("Unmapped shared case: " + ", ".join(sorted(missing)))
    grouped = {}
    for entry in entries:
        grouped.setdefault(lookup.get(entry.url, entry.url), []).append(entry)
    for key, group in grouped.items():
        group.sort(key=lambda entry: entry.url != key)
    return sorted(grouped.values(), key=lambda group: group[0].year)


def research_index(documents):
    marked = {page for pages in PAGE_GROUPS.values() for page in pages.split()}
    remaining = sorted(documents.keys() - marked - {"index"})

    groups = []
    for label, pages in [*PAGE_GROUPS.items(), ("新增专题", " ".join(remaining))]:
        if not pages:
            continue
        titles = []
        for page in pages.split():
            title = documents[page].first("title").text.split(" · ")[0]
            titles.append(f'<li><a href="{page}.html">{escape(title)}</a></li>')
        groups.append(f"<article><h4>{label}</h4><ul>{''.join(titles)}</ul></article>")

    items = []
    for node in documents["craft-capabilities"].elements("article", "skill-note"):
        items.append(("craft-capabilities.html#" + node.attrs["id"],
                      node.first("h3").text, node.first(css_class="lineage").text.split(" · ")[0],
                      list(node.elements("dd"))[1].text))
    ability_count = len(items)
    job_names = []
    for section in documents["modern-trades"].elements("section", "trade-section"):
        jobs = list(section.elements("li", "job"))
        if jobs:
            names = "、".join(job.first("h3").text for job in jobs)
            job_names.append(f'<li><a href="modern-trades.html#{section.attrs["id"]}">{escape(section.first(css_class="kicker").text)}</a><p>{escape(names)}</p></li>')
    standard_jobs = sum(1 for _ in documents["modern-trades"].elements("li", "job"))
    ledger_jobs = 0
    roles = []
    for chain in documents["technique-ledger"].elements("section", "process-chain"):
        role_names = [item.first("strong").text for item in chain.first(css_class="role-track").elements("li")]
        ledger_jobs += len(role_names)
        label = chain.first(css_class="kicker").text
        roles.append(f'<li><a href="technique-ledger.html#{chain.attrs["id"]}">{escape(label)}</a><p>{escape("、".join(role_names))}</p></li>')

    atlas_items = []
    for line in documents["atlas"].elements("tr"):
        if "data-skills" in line.attrs:
            heading = line.first("th")
            link = heading.first("a")
            atlas_items.append(f'<li><a href="{escape(link.attrs["href"])}">{escape(link.text)}</a><p>{escape(heading.first("small").text)}</p></li>')

    daily_links = []
    for series in documents["everyday-skills"].elements("section", "daily-branch"):
        daily_links.append(f'<a href="everyday-skills.html#{series.attrs["id"]}">{escape(series.first("h3").text)}</a>')
    return f"""      <section class="overview-undated" id="overview-references" aria-labelledby="overview-references-title">
        <header><h3 id="overview-references-title">跨期资料、能力与现代工作</h3><p>按专题收录的工种、能力和参考资料在同一处查，跨时代的条目可以按需对读。</p></header>
        <h4>生活技艺串读 · {len(daily_links)} 类</h4>
        <p class="overview-index-links">{''.join(daily_links)}</p>
        <h4>能力档案 · {ability_count} 项</h4>
        <ul class="overview-reference-notes">{''.join(f'<li><a href="{escape(url)}">{escape(topic)} · {escape(title)}</a><p>{escape(note)}</p></li>' for url, title, topic, note in items)}</ul>
        <h4>技艺与能力目录 · {len(atlas_items)} 项</h4>
        <ul class="overview-reference-notes">{''.join(atlas_items)}</ul>
        <h4>现代技术工示例 · {standard_jobs} 项</h4>
        <ul class="overview-reference-notes">{''.join(job_names)}</ul>
        <h4>台账岗位与交接 · {ledger_jobs} 条</h4>
        <ul class="overview-reference-notes">{''.join(roles)}</ul>
        <p class="overview-index-links"><a href="woodworkers.html#jobs">木工工种与工位</a><a href="textile-handoff.html#roles">一匹布的交接</a><a href="skills-handoff.html#roles">一台机组的交接</a></p>
        <h4>全部专题页面</h4>
        <div class="overview-library">{''.join(groups)}</div>
      </section>""", len(marked) + len(remaining)


def build(documents):
    entries = read_entries(documents)
    grouped = group_entries(entries)
    phases = []
    start = float("-inf")
    for slug, title, label, end in PERIODS:
        matches = [group for group in grouped if start <= group[0].year < end]
        phases.append((slug, title, label, matches))
        start = end
    library, page_count = research_index(documents)
    trails = list(documents["society"].by_id("trails").elements("article", "trail"))
    trail_links = "".join(
        f'<a href="society.html?trail={escape(trail.attrs["id"].removeprefix("trail-"))}#reader">'
        f'{escape(trail.first("h3").text)}</a>'
        for trail in trails
    )
    era_nav = "".join(f'<a href="#overview-{slug}"><strong>{title}</strong><small>{label} · <span class="overview-year-count">{len(matches)} 条</span></small></a>'
                      for slug, title, label, matches in phases)
    rows = []
    for slug, title, label, matches in phases:
        chapter = f"""        <section class="overview-era" id="overview-{slug}" aria-labelledby="overview-{slug}-title">
          <header><p>{label}</p><h3 id="overview-{slug}-title">{title}</h3><small class="era-count">{len(matches)} 个节点</small></header>
          <ol>
{chr(10).join(row(group) for group in matches)}
          </ol>
          <p class="overview-return"><a href="#timeline">回年代目录 ↑</a></p>
        </section>"""
        rows.append(chapter)
    kind_options = "".join(f'<option value="{key}">{name}</option>' for key, name in KINDS.items())
    return f"""{START}
    <section class="home-overview" id="timeline" aria-labelledby="overview-title">
      <header class="overview-heading"><h2 id="overview-title">年代总览</h2><p>从最早的材料与工具顺读到当代，跨期记录按起点归档。每个节点都可直接看摘要，同一实物或史事的多篇解读并列在同一处。</p><p><strong>{len(grouped)} 个年代节点 · {len(entries)} 条站内记录 · {page_count} 个专题页面</strong></p></header>
      <div class="overview-layout">
        <nav class="overview-years" aria-label="首页年代目录"><h3>年代目录</h3>{era_nav}<a href="#overview-trails"><strong>技艺主线</strong></a><a href="#craft-guide"><strong>生活里的技艺</strong></a><a href="techniques.html#technique-map"><strong>技法与构造总览图</strong></a><a href="techniques.html#research-leads"><strong>阶段小结与后续选题</strong></a><a href="#craft-ideas"><strong>创新与价值</strong></a><a href="#overview-references"><strong>能力、工种与资料</strong></a></nav>
        <div class="overview-track">
          <section id="overview-trails" aria-labelledby="overview-trails-title">
            <h3 id="overview-trails-title">{len(trails)} 条技艺主线</h3>
            <p class="overview-index-links">{trail_links}<a href="society.html#era-trail-matrix">时代 × 技艺矩阵 →</a></p>
            <p><a href="techniques.html">技法与构造</a>可串读榫卯、拱券和传动。<a href="techniques.html#food-preservation">食物怎样留到以后吃</a>，可从盐腌、晾晒和烟熏读到<a href="techniques.html#sugar-candied-fruit">糖渍果脯</a>、<a href="techniques.html#vinegar-pickled-vegetables">醋渍蔬菜</a>和<a href="techniques.html#wine-lees-preservation">酒糟藏食</a>，再沿<a href="techniques.html#heat-sealed-canning">加热密封罐藏</a>读玻璃瓶、铁罐和工厂杀菌。<a href="techniques.html#household-objects">家用器物</a>还能串读杆秤、提灯、锔瓷和洗衣工具。</p>
            <p><a href="techniques.html#cold-preservation">冰藏、冷冻与冷链</a>串起冬天采冰、冰鲜运鱼、机械制冷、家用冰箱、速冻运输和收货测温。<a href="techniques.html#freeze-drying">冻干</a>从安第斯土豆读到真空脱水与复水。再沿<a href="techniques.html#package-preservation">真空包装与充氮包装</a>和<a href="techniques.html#food-packet-preservation">食品干燥剂与脱氧剂</a>看封口后怎样防回潮和减慢氧化。</p>
            <p><a href="techniques.html#food-packaging-materials">食品外包装</a>从油纸、蜡纸、早期铝箔和玻璃纸读到铝箔复合袋。再沿<a href="techniques.html#food-package-closures">封口、易撕口和自封拉链</a>看包装怎样封住、打开、再闭合，以及工厂怎么查漏气。</p>
            <p><a href="techniques.html#bottle-and-can-closures">瓶盖与罐口</a>从软木塞、皇冠盖和灌装压盖机读到螺纹旋盖、防拆环与易拉罐拉环，看看哪些开了还能合上。</p>
            <p><a href="techniques.html#liquid-dispensing">怎么倒得准、按一下只出一点</a>从油壶嘴、滴管和按压泵追到工厂活塞灌装和自动称重，看看每次出量由什么决定。</p>
            <p><a href="techniques.html#tap-and-tank-valves">水龙头和水箱怎样止水</a>从青铜旋塞、龙头垫片和浮球阀读到陶瓷阀芯，按出水嘴、接缝和水箱溢流的位置找滴漏。</p>
            <p><a href="techniques.html#home-drainage-path">家里的水怎样排走</a>从便器存水弯接到地漏水封、排水通气管和防倒灌阀，按返臭、冒泡和污水倒流查排水路径。</p>
            <p><a href="techniques.html#hidden-drain-blockage">看不见的管道怎样查堵</a>从清扫口、软轴疏通追到管道摄像和复检，区分户内支管、楼内共用管与市政管段。</p>
            <p><a href="techniques.html#roof-rainwater-route">下雨的水往哪走</a>从檐沟、雨落管和养心殿柱内管，接到阳台排水、屋面分管与雨污混接排查。</p>
            <p><a href="techniques.html#building-water-pressure-and-lift">高楼供水与地下室排水</a>从广州西关水塔读到加压泵、分区供水和集水坑的水位控制，也可查水压不足与地下室积水的报修线索。</p>
            <p><a href="techniques.html#hot-water-delivery-route">热水为什么要放一会儿才热</a>从炉后锅炉和储水箱读到管道保温、热水回水和恒温混水，按等候时间与冷热波动判断从哪里查。</p>
            <p><a href="techniques.html#hot-water-scale-route">热水为什么容易结水垢</a>从壶底垢壳和锅炉排污读到热水器维护与软水处理，按出水点、水流范围和加热表现查线索。</p>
            <p><a href="techniques.html#home-water-filter-route">家里的水怎么过滤，净水器为什么要换滤芯</a>从砂滤和陶瓷滤芯读到活性炭与反渗透，对照各级和软水器的作用，也可查出水小与异味。</p>
          </section>
          <form id="overview-filters" hidden><label>按资料类型<select name="kind"><option value="">全部类型</option>{kind_options}</select></label><label>查年代、地方或技艺<input name="term" type="search" placeholder="如 修鞋、上海、1980、刻版" autocomplete="off"></label><button type="reset">恢复全部</button></form>
          <p class="overview-status" id="overview-status" role="status" hidden></p>
          <p id="overview-empty" hidden>这个组合暂未找到节点。可以换一个词，或恢复全部年代。</p>
{chr(10).join(rows)}
        </div>
      </div>
{library}
    </section>
{END}"""


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify the generated index is up to date.")
    options = parser.parse_args()
    page = ROOT / "index.html"
    previous = page.read_text(encoding="utf-8")
    front, old, back = previous.partition(START)
    _, end, tail = back.partition(END)
    if not old or not end:
        raise ValueError("Missing home timeline markers")
    docs = {file.stem: Document(file).root for file in sorted(ROOT.glob("*.html"))}
    generated = front + build(docs) + tail
    if options.check:
        if generated != previous:
            raise SystemExit("The homepage index needs to be rebuilt.")
    elif generated != previous:
        page.write_text(generated, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
