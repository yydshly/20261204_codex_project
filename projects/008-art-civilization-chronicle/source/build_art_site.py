"""Render an offline-capable HTML and image bundle for the art chronicle."""
import html
import json
import re
from argparse import ArgumentParser
from collections import Counter
from hashlib import sha256
from io import BytesIO
from itertools import product
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from PIL import Image

from prepare_timeline import AREAS, CURRENT_TRAILS, EARLIER_ADDITIONS, FORMS, READER_TRAILS, ROOT, assemble, read

OUT = ROOT.parent / "outputs" / "01a22b99-171b-7593-beed-9abacb5ce336" / "art-atlas"
MEDIA = ROOT / "art-web-media"
RESEARCH_HOME = "https://yydshly.github.io/20261204_codex_project/"
IMAGE_SUFFIXES = {"JPEG": ".jpg", "PNG": ".png", "WEBP": ".webp"}


def h(value):
    return html.escape(str(value), quote=True)


def publish_image(path, thumbnail=False):
    with Image.open(path) as image:
        if thumbnail:
            image.thumbnail((240, 180), Image.Resampling.LANCZOS)
            with BytesIO() as buffer:
                image.save(buffer, format="WEBP", quality=80)
                contents = buffer.getvalue()
            suffix = ".webp"
        else:
            suffix = IMAGE_SUFFIXES[image.format]
            contents = path.read_bytes()
        width, height = image.size
    digest = sha256(contents).hexdigest()[:24]
    relative = Path("assets") / "images" / f"{digest}{suffix}"
    target = OUT / relative
    if not target.is_file() or target.read_bytes() != contents:
        target.write_bytes(contents)
    return relative.as_posix(), width, height


def external(label, url, indicator=False):
    mark = '<span class="external-mark" aria-hidden="true">↗</span>' if indicator else ''
    return f'<a href="{h(url)}" target="_blank" rel="noopener noreferrer">{h(label)}{mark}</a>'


def anchor(label, target):
    return f'<a href="#{h(target)}">{h(label)}</a>'


def option(value, label):
    return f'<option value="{h(value)}">{h(label)}</option>'


def additions_index(records):
    groups = []
    count = 0
    for key, (label, introduction) in CURRENT_TRAILS.items():
        rows = [row for row in records if row.get("newSection") == key]
        count += len(rows)
        if rows:
            groups.append(addition_group(key, label, rows, introduction))
    previous = []
    previous_count = 0
    earlier = {**READER_TRAILS, **{key: (label, "") for key, label in EARLIER_ADDITIONS.items()}}
    for key, (label, introduction) in earlier.items():
        if key in CURRENT_TRAILS:
            continue
        rows = [row for row in records if row.get("newSection") == key]
        previous_count += len(rows)
        previous.append(addition_group(key, label, rows, introduction))
    archive = f'<details class="earlier-additions"><summary>此前增补的 {previous_count} 个节点</summary>' + "".join(previous) + "</details>"
    return count, "".join(groups) + archive


def addition_group(key, label, rows, introduction=""):
    items = "".join(f'<li>{anchor(row["title"], row["id"])} <small>{h(row["date"])}</small></li>' for row in rows)
    introduction = f'<p>{h(introduction)}</p>' if introduction else ""
    return (f'<details id="trail-{h(key)}" class="add-group"><summary>{h(label)} <small>{len(rows)} 项</small></summary>'
            f'{introduction}<ul>{items}</ul></details>')


def civilization_index(records):
    regions = []
    backlinks = {}
    path_count = 0
    for region, routes in read("civilization-guide.json").items():
        paths = []
        for label, terms in routes.items():
            rows = [
                row for row in records
                if any(term in row[field] for term in terms for field in ("title", "region"))
            ]
            assert rows, label
            path_id = "civilization-" + sha256(f"{region}/{label}".encode("utf-8")).hexdigest()[:12]
            for row in rows:
                backlinks.setdefault(row["id"], []).append(anchor(label, path_id))
            items = "".join(f'<li>{anchor(row["title"], row["id"])} <small>{h(row["date"])}</small></li>' for row in rows)
            paths.append(f'<details class="civilization-path" id="{path_id}"><summary>{h(label)} <small>{len(rows)} 项</small></summary><ul>{items}</ul></details>')
        path_count += len(paths)
        regions.append(f'<details class="civilization-region"><summary>{h(region)}</summary>{"".join(paths)}</details>')
    return path_count, "".join(regions), backlinks


def reading_index(records, name):
    works = {row["id"]: row for row in records}
    lenses = read(name + "-guide.json")
    assert len({lens["id"] for lens in lenses}) == len(lenses)
    sections, backlinks = [], {}
    for lens in lenses:
        key = name + "-" + lens["id"]
        title = lens["title"]
        examples = []
        for work_id, reading in lens["works"]:
            work = works[work_id]
            examples.append(
                f'<li>{anchor(work["title"], work_id)}<span>{h(reading)}</span></li>'
            )
            backlinks.setdefault(work_id, []).append(anchor(title, key))
        sections.append(
            f'<details id="{h(key)}" class="{h(name)}-lens"><summary>{h(title)}</summary>'
            f'<p>{h(lens["question"])}</p><ul>{"".join(examples)}</ul>'
            f'<p class="life-followup"><strong>可继续查</strong> {h(lens["followup"])}</p></details>'
        )
    return len(lenses), "".join(sections), backlinks


def classic_thumbnail(picture):
    src, width, height = publish_image(MEDIA / "chronicle" / picture["file"], thumbnail=True)
    return (
        f'<figure class="classic-picture"><img src="{src}" '
        f'alt="{h(picture["alt"])}" width="{width}" height="{height}" loading="lazy" decoding="async">'
        f'<figcaption>{h(picture["caption"])} {h(picture["credit"])} '
        f'{external("图像出处", picture["source"])} · {external(picture["rights"], picture["rightsUrl"])}</figcaption></figure>'
    )


def classic_index(records, pictures):
    by_id = {row["id"]: row for row in records}
    groups = read("classic-guide.json")
    assert len({group["id"] for group in groups}) == len(groups)
    sections, backlinks = [], {}
    areas = set()
    for group in groups:
        articles = []
        group_intro = f'<p class="classic-group-intro">{h(group["intro"])}</p>' if group.get("intro") else ""
        materials = group.get("materials", {})
        assert materials.keys() <= {work[0] for work in group["works"]}, group["id"]
        for work_id, title, introduction, prompt in group["works"]:
            work = by_id[work_id]
            assert work_id not in backlinks, work_id
            areas.update(work["areas"])
            key = "classic-" + work_id
            picture = pictures.get(work["title"])
            backlink = anchor("回到经典选读 · " + title, key)
            resources = materials.get(work_id, [])
            assert all(label and urlsplit(url).scheme == "https" for label, url in resources), work_id
            links = [f'<a class="classic-jump" href="#{h(work_id)}">沿时间线看传承与出处 →</a>']
            links.extend(external(label, url, indicator=True) for label, url in resources)
            articles.append(
                f'<li class="classic-work" id="{h(key)}" data-areas="{h("|".join(work["areas"]))}">'
                f'<div><h3>{h(title)}</h3><p class="classic-date">{h(work["region"])} · {h(work["date"])}</p>'
                f'<p>{h(introduction)}</p>'
                f'<p class="classic-prompt"><strong>从这里读起</strong> {h(prompt)}</p>'
                f'<p class="classic-source">{"".join(links)}</p></div>'
                f'{classic_thumbnail(picture) if picture else ""}</li>'
            )
            backlinks[work_id] = backlink
        sections.append(
            f'<details class="classic-group" id="classics-{h(group["id"])}">'
            f'<summary>{h(group["title"])} <small class="classic-group-count">{len(articles)} 项</small></summary>'
            f'{group_intro}<ul>{"".join(articles)}</ul></details>'
        )
    region_options = "".join(option(area, area) for area in AREAS if area in areas)
    return len(backlinks), "".join(sections), backlinks, region_options


def transmission_index(by_title):
    rows = read("transmission-paths.json")
    paths, backlinks = [], {}
    for row in rows:
        key = "transmission-" + row["id"]
        assert all(title in by_title for title in row["works"]), row["works"]
        steps = "".join(
            f'<li><small>{h(date)}</small><div><strong>{h(person)}</strong><p>{h(change)}</p></div></li>'
            for date, person, change in row["stages"]
        )
        works = "".join(f'<li>{anchor(title, by_title[title])}</li>' for title in row["works"])
        for title in row["works"]:
            backlinks.setdefault(title, []).append(anchor(row["title"], key))
        paths.append(
            f'<details class="transmission-path" id="{h(key)}"><summary>{h(row["title"])}</summary>'
            f'<ol class="transmission-stages">{steps}</ol>'
            f'<div class="transmission-works"><strong>读条目与出处</strong><ul>{works}</ul></div></details>'
        )
    return len(rows), "".join(paths), backlinks


def coverage_index(periods, records):
    def counts(values):
        total, additions = Counter(), Counter()
        for row in records:
            labels = values(row)
            total.update(labels)
            if row.get("newSection") in CURRENT_TRAILS:
                additions.update(labels)
        return total, additions

    def table(title, labels, values, control):
        total, additions = counts(values)
        rows = []
        for key, label in labels:
            change = additions[key]
            rows.append(f'<tr><th scope="row">{control(key, label)}</th><td>{total[key] - change}</td><td>{total[key]}</td><td>{f"+{change}" if change else "—"}</td></tr>')
        return (f'<table class="coverage-table"><caption>{h(title)}</caption><colgroup><col><col class="number" span="3"></colgroup><thead><tr><th scope="col">范围</th><th scope="col">原有</th><th scope="col">现有</th><th scope="col">本轮新增</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table>')

    def filter_button(control, value, label):
        return f'<button type="button" data-filter="{h(control)}" data-value="{h(value)}">{h(label)}</button>'

    return "".join([
        table("年代", [(period["id"], period["dates"]) for period in periods],
              lambda row: [row["periodId"]], lambda key, label: anchor(label, "era-" + key)),
        table("地区", [(name, name) for name in AREAS],
              lambda row: row["areas"], lambda key, label: filter_button("region", key, label)),
        table("领域", [(name, name) for name in FORMS],
              lambda row: row["forms"], lambda key, label: filter_button("form", key, label)),
    ])


def coverage_intersections(periods, records):
    prior, added = Counter(), Counter()
    first_added = {}
    for record in records:
        for area, form in product(record["areas"], record["forms"]):
            key = (record["periodId"], area, form)
            if record.get("newSection") in CURRENT_TRAILS:
                added[key] += 1
                first_added.setdefault(key, record["id"])
            else:
                prior[key] += 1

    bodies = []
    count = 0
    for period in periods:
        rows = []
        for area, form in product(AREAS, FORMS):
            key = (period["id"], area, form)
            if not added[key] or prior[key] > 2:
                continue
            label = anchor(f"{area} · {form}", first_added[key])
            rows.append(f'<tr><th scope="row">{label}</th><td>{prior[key]}</td><td>{prior[key] + added[key]}</td></tr>')
        if rows:
            count += len(rows)
            bodies.append(f'<tbody><tr><th scope="rowgroup" colspan="3">{h(period["dates"])}</th></tr>{"".join(rows)}</tbody>')

    return (
        f'<details id="coverage-cross"><summary>本轮补到的低覆盖组合 · {count} 组</summary>'
        '<p>列出原有 0 至 2 项且本轮有新增的组合。一条记录可以带有多个地区或门类标签。点击组合可查看该组第一条新增记录。</p>'
        '<table><colgroup><col><col class="number" span="2"></colgroup><thead><tr><th scope="col">地区和领域</th><th scope="col">原有</th><th scope="col">现有</th></tr></thead>'
        + "".join(bodies) + '</table></details>'
    )


def hero():
    credits = read("art-web-media/credits.json")
    src, width, height = publish_image(MEDIA / "header.jpg")
    return (f'<figure class="hero-art"><img src="{src}" width="{width}" height="{height}" decoding="async" fetchpriority="high" alt="郭熙《早春图》局部，山腰隐入云气，坡岸上可见行旅小径">'
            '<figcaption>北宋 · 郭熙《早春图》局部，1072 年　'
            + external("台北故宫博物院藏", credits["sourcePage"]) + '　'
            + external("图源", credits["imagePage"]) + '　'
            + external("公有领域", credits["rightsUrl"]) + '</figcaption></figure>')


def illustration(item):
    if not item:
        return ""
    path = MEDIA / "chronicle" / item["file"]
    src, width, height = publish_image(path)
    credit = item["credit"]
    if path.suffix == ".webp" and "缩放" not in credit:
        credit += " · 网页版经缩放与格式转换"
    return (
        '<figure class="work-art">'
        f'<button type="button" class="art-open" aria-label="{h("放大图像 · " + item["title"])}">'
        f'<img loading="lazy" decoding="async" src="{src}" width="{width}" height="{height}" alt="{h(item["alt"])}">'
        '<span aria-hidden="true">放大</span></button>'
        f'<figcaption>{h(item["caption"])}<span class="art-credit">{h(credit)}</span>'
        f'{external("图像出处", item["source"])} · {external(item["rights"], item["rightsUrl"])}</figcaption></figure>'
    )


def load_illustrations(records):
    titles = {row["title"] for row in records}
    directory = MEDIA / "chronicle"
    pictures = {}
    for manifest in sorted(directory.glob("images*.json")):
        for item in json.loads(manifest.read_text("utf-8-sig")):
            title = item["title"]
            assert title in titles and title not in pictures, title
            assert all(item.get(key) for key in ("alt", "caption", "credit", "source", "rights", "rightsUrl")), title
            assert all(urlsplit(item[key]).scheme == "https" for key in ("source", "rightsUrl")), title
            assert Path(item["file"]).name == item["file"] and (directory / item["file"]).is_file(), title
            pictures[title] = item
    return pictures



# Preserve the source date in the reader while giving the rail one chronological anchor.
NUMBER = r"\d+(?:[.．]\d+)?(?:亿|万|千)?"
DATE_RANGE = rf"{NUMBER}(?:\s*(?:至|—|–|-|到)\s*(?:公元前|前)?{NUMBER})?"
ANCHOR_DATE = re.compile(
    rf"约?(?:距今约?{DATE_RANGE}(?:万|千)?年|"
    rf"(?:公元前|公元|前){DATE_RANGE}(?:世纪|年)(?:初|中叶|末)?|"
    rf"{DATE_RANGE}(?:世纪(?:初|中叶|末|上半叶|下半叶|[一二三四五六七八九零\d]+年代)?|年代|年))"
)
PHASE_DELIMITER = re.compile(r"[，；、](?=\s*(?:约|公元|前\d|距今|\d|后|今|其后|后来))")


def date_parts(row):
    date = row["date"]
    anchor = ANCHOR_DATE.search(date.split("，", 1)[0])
    year = row["year"]
    if anchor:
        display = anchor.group(0)
        display = re.sub(r"^(约?(?:公元)?前\d+)\s*(?:至|—|–|-|到)\s*(?:公元)?前(?=\d)", r"\1–", display)
    elif len(date) <= 13 and not PHASE_DELIMITER.search(date):
        display = date
    else:
        approximate = "约" if any(value in date for value in ("约", "年代", "世纪")) else ""
        display = f"{approximate}{'公元前' if year < 0 else ''}{abs(year)}年"
    phases = PHASE_DELIMITER.split(date)
    if len(phases) == 1:
        return display, ""
    phases = [re.sub(r"^(.{16,}?)(?:的|之后).*$", r"\1", part).strip() for part in phases]
    return display, " → ".join(phases[:3]) + (" → …" if len(phases) > 3 else "")


def entry(row, neighbors, picture, comparison, trail_next, transmission_links, life_links, classic_link, impact_links, civilization_links):
    effect_label = {"阐释性判断": "作品带来的视角", "有记录的传播": "传播与回响", "有记录的行动": "可见的行动"}[row["evidence"]]
    sources = [external(row["source"], row["url"])]
    if row.get("url2") and row["url2"] != row["url"]:
        sources.append(external(row["source2"], row["url2"]))
    previous, following = neighbors
    navigation = []
    if previous:
        navigation.append(anchor("← 上一节点 · " + previous["title"], previous["id"]))
    if following:
        navigation.append(anchor("下一节点 · " + following["title"] + " →", following["id"]))
    trail = ""
    section = row.get("newSection")
    if section in READER_TRAILS:
        label = READER_TRAILS[section][0]
        onward = anchor("接着读 · " + trail_next["title"] + " →", trail_next["id"]) if trail_next else ""
        trail = f'<nav class="trail-nav" aria-label="继续沿专题阅读">{anchor(label + "目录", "trail-" + section)}{onward}</nav>'
    transmission = (
        f'<nav class="transmission-backlinks" aria-label="思想与作品的传递线索">{"".join(transmission_links)}</nav>'
        if transmission_links else ""
    )
    life = (
        f'<nav class="trail-nav life-backlinks" aria-label="从人的生活读">{"".join(life_links)}</nav>'
        if life_links else ""
    )
    classic = f'<nav class="trail-nav classic-backlinks" aria-label="经典作品选读">{classic_link}</nav>' if classic_link else ""
    impact = (
        f'<nav class="trail-nav impact-backlinks" aria-label="思想、发现与社会变化">{"".join(impact_links)}</nav>'
        if impact_links else ""
    )
    civilization = (
        f'<nav class="trail-nav civilization-backlinks" aria-label="按文明与文化传统读">{"".join(civilization_links)}</nav>'
        if civilization_links else ""
    )
    date_anchor, date_trail = date_parts(row)
    trail_markup = (
        f'<p class="date-trail"><strong>延续与回响</strong><span title="{h(row["date"])}">{h(date_trail)}</span></p>'
        if date_trail else ""
    )
    return f'''
<li class="work" id="{h(row["id"])}" data-date="{h(row["date"])}" data-topic="{h(row["topic"])}" data-areas="{h("|".join(row["areas"]))}" data-forms="{h("|".join(row["forms"]))}" data-year="{row["year"]}">
  <div class="when">{h(date_anchor)}</div>
  <article class="work-body">
    {trail_markup}<p class="where">{h(row["region"])}　·　{h(row["medium"])}</p>
    <h4>{h(row["title"])}</h4>
    <p class="idea">{h(row["idea"])}</p>
    <p class="effect"><b>{effect_label}</b>{h(row["effect"])}</p>{illustration(picture)}
    <details class="work-details"><summary>看经过与出处</summary>
      <div class="detail-body"><dl>
        <dt>纪年</dt><dd>{h(row["date"])}</dd>
        <dt>谁参与，怎样传播或采用</dt><dd>{h(row["mechanism"])}</dd>
        <dt>证据范围与争议 · {h(row["evidence"])}</dt><dd>{h(row["limit"])}</dd>
        <dt>查阅出处</dt><dd class="sources">{"".join(sources)}</dd>
      </dl>{comparison}{transmission}{life}{classic}{impact}{civilization}{trail}
      <nav class="nearby" aria-label="相邻节点">{"".join(navigation)}</nav></div>
    </details>
  </article>
</li>'''


def chapter(period, group, upcoming):
    bridge = (anchor("接着读 · " + upcoming["label"] + " →", "era-" + upcoming["id"])
              if upcoming else anchor("从跨文化对读回看这些作品 →", "pairs"))
    return f'''
<section class="chapter" style="--chapter-height:{len(group) * 220 + 130}px" id="era-{h(period["id"])}" aria-labelledby="heading-{h(period["id"])}">
  <div class="chapter-head">
    <p class="chapter-period">{h(period["dates"])}　·　{h(period["label"])} <span class="chapter-count">· {len(group)} 项</span></p>
    <h3 id="heading-{h(period["id"])}">{h(period["heading"])}</h3>
    <p class="chapter-intro">{h(period["intro"])}</p>
    <p class="reading">{h(period["question"])}</p>
    <p class="chapter-focus"><strong>精神与情绪</strong> {h(period["focus"])}</p>
  </div>
  <ol class="works" aria-label="{h(period["label"])}的作品、思想与研究">{"".join(group)}</ol>
  <div class="bridge"><p>{h(period["bridge"])}</p>{bridge}</div>
</section>'''


def main(research_home=RESEARCH_HOME):
    data = assemble()
    (OUT / "assets" / "images").mkdir(parents=True, exist_ok=True)
    periods, records = data["periods"], data["records"]
    by_title = {row["title"]: row["id"] for row in records}
    transmission_count, transmission_items, transmission_links = transmission_index(by_title)
    civilization_count, civilization_items, civilization_links = civilization_index(records)
    life_count, life_items, life_links = reading_index(records, "life")
    impact_count, impact_items, impact_links = reading_index(records, "impact")
    pictures = load_illustrations(records)
    classic_count, classic_items, classic_links, classic_region_options = classic_index(records, pictures)
    comparisons, pairs = {}, []
    for number, pair in enumerate(data["pairs"], 1):
        pair_id = "pair-" + pair.get("id", str(number))
        sides = ("leftTitle", "rightTitle")
        links = "".join(anchor(pair[side], by_title[pair[side]]) for side in sides)
        pairs.append(f'<article class="pair" id="{h(pair_id)}"><h3>{h(pair["question"])}</h3><p>{h(pair["intro"])}</p>{links}</article>')
        for first, second in (sides, sides[::-1]):
            related = pair[second]
            partner = anchor("沿时间线去读 · " + related, by_title[related])
            back = anchor("回到这组对读", pair_id)
            comparisons.setdefault(pair[first], []).append(
                f'<aside class="compare"><strong>对读 · {h(pair["question"])}</strong>'
                f'<p>{h(pair["intro"])}</p><nav>{partner}{back}</nav></aside>')
    entries = {p["id"]: [] for p in periods}
    trail_next = {}
    for section in READER_TRAILS:
        chain = [row for row in records if row.get("newSection") == section]
        trail_next.update((current["id"], following) for current, following in zip(chain, chain[1:]))
    for idx, row in enumerate(records):
        neighbors = (records[idx - 1] if idx else None, records[idx + 1] if idx + 1 < len(records) else None)
        title = row["title"]
        entries[row["periodId"]].append(entry(row, neighbors, pictures.get(title), "".join(comparisons.get(title, [])),
                                             trail_next.get(row["id"]), transmission_links.get(title),
                                             life_links.get(row["id"]), classic_links.get(row["id"]),
                                             impact_links.get(row["id"]), civilization_links.get(row["id"])))
    chapters, directory, period_options = [], [], []
    for idx, period in enumerate(periods):
        key = "era-" + period["id"]
        chapters.append(chapter(period, entries[period["id"]], periods[idx + 1] if idx + 1 < len(periods) else None))
        directory.append(f'<a href="#{h(key)}">{h(period["label"])}<span>{h(period["dates"])}</span></a>')
        period_options.append(option(key, period["dates"] + " · " + period["label"]))
    regions = {area for row in records for area in row["areas"]}
    new_count, new_items = additions_index(records)
    values = {
        "CSS": (ROOT / "chronicle-style.css").read_text("utf-8"),
        "JS": (ROOT / "chronicle-reader.js").read_text("utf-8"),
        "RESEARCH_HOME": h(research_home),
        "HERO": hero(), "PERIOD_COUNT": str(len(periods)), "COUNT": str(len(records)),
        "IMAGE_COUNT": str(len(pictures)),
        "CHAPTERS": "".join(chapters), "DIRECTORY": "".join(directory),
        "NEW_COUNT": str(new_count), "NEW_ITEMS": new_items,
        "CIVILIZATION_COUNT": str(civilization_count), "CIVILIZATION_ITEMS": civilization_items,
        "TRANSMISSION_COUNT": str(transmission_count), "TRANSMISSION_ITEMS": transmission_items,
        "LIFE_COUNT": str(life_count), "LIFE_ITEMS": life_items,
        "IMPACT_COUNT": str(impact_count), "IMPACT_ITEMS": impact_items,
        "CLASSIC_COUNT": str(classic_count), "CLASSIC_ITEMS": classic_items,
        "CLASSIC_REGION_OPTIONS": classic_region_options,
        "COVERAGE": coverage_index(periods, records),
        "COVERAGE_CROSS": coverage_intersections(periods, records),
        "PERIOD_OPTIONS": "".join(period_options), "PAIRS": "".join(pairs), "PAIR_COUNT": str(len(pairs)),
        "AREA_OPTIONS": "".join(option(s, s) for s in AREAS if s in regions),
        "FORM_OPTIONS": "".join(option(s, s) for s in FORMS),
        "TOPIC_OPTIONS": "".join(option(s, s) for s in sorted({r["topic"] for r in records}))
    }
    document = (ROOT / "chronicle-shell.html").read_text("utf-8")
    for key, val in values.items():
        assert "__" + key + "__" in document, key
        document = document.replace("__" + key + "__", val)
    output = OUT / "index.html"
    with TemporaryDirectory(dir=OUT) as staging:
        staged_page = Path(staging) / output.name
        staged_page.write_text(document, encoding="utf-8")
        staged_page.replace(output)
    print(f"{len(chapters)} periods, {len(records)} works, {1 + len(pictures)} images; {output}")

if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=OUT)
    parser.add_argument("--research-home", default=RESEARCH_HOME)
    args = parser.parse_args()
    OUT = args.output.resolve()
    main(args.research_home)
