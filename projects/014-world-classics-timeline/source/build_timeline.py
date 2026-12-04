"""Generate the offline timeline from the master batches and index curated routes."""

import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parent
DOMAINS = ("历史", "科技", "人文", "经济", "程序", "人性", "思考", "技艺")
LEGACY_DOMAINS = {
    "D1": ("思考",),
    "D2": ("历史", "经济"),
    "D3": ("科技",),
    "D4": ("人文", "人性"),
    "D5": ("程序", "技艺"),
    "D6": ("思考", "技艺"),
}
ROUTE_ORDER = ("wealth", "thinking", "program", "history", "craft")
COLUMNS = {
    "年份": "year",
    "作品名": "name",
    "作者": "author",
    "形态": "kind",
    "领域标签": "domains",
    "所属维度": "domains",
    "一句话核心启发": "summary",
    "一句话核心道理": "summary",
    "核心道理": "summary",
    "推荐等级": "grade",
    "阅读建议": "reading",
    "必读方式": "reading",
    "阅读方式": "reading",
    "阅读门槛": "difficulty",
    "选读理由": "why",
    "选读理由/看点": "why",
    "看点": "why",
    "专题": "topics",
    "专题标签": "topics",
    "深度导读": "guide",
}
REQUIRED = {"year", "name", "author", "kind", "domains", "summary", "grade", "reading"}
GUIDE_FIELDS = {"为什么值得读": "why", "核心思考": "ideas", "适合读者与门槛": "audience"}
SOURCE_LINK = re.compile(r"\[([^\]]+)\]\((https?://[^\s)]+)\)")


def section(text, heading):
    _, found, body = text.partition(heading + "\n")
    return body.split("\n## ", 1)[0] if found else ""


def plain(text):
    return text.replace("**", "").replace(chr(96), "").strip()


def cells(line):
    columns = re.split(r"(?<!\\)\|", line.strip().removeprefix("|").removesuffix("|"))
    return [plain(column).replace(r"\|", "|") for column in columns]


def table_rows(text, era_id):
    columns = None
    for line in text.splitlines():
        if not line.lstrip().startswith("|"):
            if columns is not None:
                break
            continue
        values = cells(line)
        if columns is None:
            labels = [unicodedata.normalize("NFKC", value).split("(", 1)[0].strip() for value in values]
            columns = [COLUMNS.get(label) for label in labels]
            if not REQUIRED.issubset(columns):
                missing = ", ".join(sorted(REQUIRED.difference(columns)))
                raise ValueError(f"{era_id}: missing candidate table columns: {missing}")
            continue
        if all(re.fullmatch(r":?-+:?", value) for value in values):
            continue
        yield {name: value for name, value in zip(columns, values) if name}


def work_key(title):
    return re.sub(r"[^\w]+", "", unicodedata.normalize("NFKC", title).casefold())


def work_id(era_id, year, title):
    return re.sub(r"[^\w]+", "-", f"{era_id}-{year}-{title}").strip("-").lower()


def parse_domains(text):
    domains = []
    for label in re.split(r"[、,，;；/／]", text):
        label = label.strip()
        if label in DOMAINS:
            domains.append(label)
        for code in re.findall(r"D[1-6]", label):
            domains.extend(LEGACY_DOMAINS[code])
    return list(dict.fromkeys(domains))


def difficulty_level(text):
    normalized = unicodedata.normalize("NFKC", text)
    if "★" in normalized:
        stars = normalized.count("★")
        return stars if 1 <= stars <= 5 else None
    match = re.fullmatch(r"([1-5])\s*(?:星|/\s*5)?", normalized)
    return int(match[1]) if match else None


def topics_from(text):
    tags = []
    for item in re.split(r"[、,，;；]", text):
        tag = re.sub(r"^专题\s*[:：]\s*", "", item.strip()).lstrip("#").strip()
        if tag and tag not in ("—", "-"):
            tags.append(tag)
    return list(dict.fromkeys(tags))



def extract_guides(text):
    guides = {}
    active = None
    field = None
    for line in text.splitlines():
        work = re.fullmatch(r"\s*[-*]\s+\*\*《(.+?)》\*\*\s*[:：]?\s*", line)
        if work:
            active = guides.setdefault(work_key(work[1]), {})
            field = None
            continue
        heading = re.fullmatch(r"\s*[-*]\s+\*\*(为什么值得读|核心思考|适合读者与门槛)\*\*\s*[:：]\s*(.*)", line)
        if active is not None and heading:
            field = GUIDE_FIELDS[heading[1]]
            active[field] = plain(heading[2])
        elif active is not None and field and line.startswith((" ", "\t")) and line.strip():
            active[field] = "\n".join(filter(None, (active[field], plain(line))))
    return guides


def extract_sources(text):
    notes = {}
    for line in text.splitlines():
        match = re.fullmatch(r"- \*\*《(.+?)》\*\*\s+(.+)", line)
        if match:
            title, note = match.groups()
            notes[title] = {
                "note": plain(SOURCE_LINK.split(note, maxsplit=1)[0]),
                "links": [{"label": label, "url": url} for label, url in SOURCE_LINK.findall(note)],
            }
    return notes


def extract_works(text, era_id):
    guides = extract_guides(section(text, "## 深度导读"))
    notes = extract_sources(section(text, "## 年代、版本与来源"))
    works = []
    seen = set()
    for row in table_rows(section(text, "## 候选书单"), era_id):
        year, name = row["year"], row["name"]
        match = re.fullmatch(r"《([^》]+)》\s*(?:([（(].*?[）)])\s*)?(?:[/／]\s*(.+))?", name)
        if match is None:
            raise ValueError(f"{era_id}: invalid work title {name!r}")
        title, qualifier, original = match.groups()
        identifier = work_id(era_id, year, title)
        if identifier in seen:
            raise ValueError(f"Duplicate work in {era_id}: {title} ({year})")
        seen.add(identifier)
        note = notes.get(title)
        if note is None:
            close_titles = [value for key, value in notes.items() if title.startswith(key)]
            if len(close_titles) > 1:
                raise ValueError(f"Ambiguous source note in {era_id}: {title}")
            note = close_titles[0] if close_titles else {"note": "", "links": []}
        reading = row.get("reading", "")
        works.append({
            "id": identifier,
            "year": year,
            "title": title,
            "titleQualifier": qualifier or "",
            "original": original or "",
            "author": row.get("author", ""),
            "kind": row.get("kind", ""),
            "domains": parse_domains(row.get("domains", "")),
            "summary": row.get("summary", ""),
            "grade": row.get("grade", ""),
            "reading": "了解思想" if reading == "知其思想" else reading,
            "difficulty": difficulty_level(row.get("difficulty", "")),
            "topics": topics_from(row.get("topics", "")),
            "why": row.get("why", ""),
            "guide": {"ideas": row["guide"]} if row.get("guide") else {},
            "source": note,
        })
        works[-1]["guide"].update(guides.get(work_key(title), {}))
    return works


def extract_era(path):
    text = path.read_text(encoding="utf-8")
    era_id = path.stem
    title = text.splitlines()[0].removeprefix(f"# {era_id} ")
    parameters = next(
        line for line in section(text, "## 批次参数").splitlines()
        if line.startswith(era_id)
    )
    date, overview = re.search(r"（([^）]+)）。(.*)", parameters).groups()
    insights = [
        {"title": title, "body": plain(body)}
        for title, body in re.findall(
            r"^\d+\.\s+\*\*(.+?)\*\*\s+(.+)$",
            section(text, "## 三个认知跃迁"),
            flags=re.MULTILINE,
        )
    ]
    return {
        "id": era_id,
        "title": title,
        "date": date.replace("本次编选日期", "今"),
        "overview": overview,
        "works": extract_works(text, era_id),
        "insights": insights,
    }



def index_routes(eras):
    """Link route titles to the master without adding entries to any batch."""
    known = {}
    for era in eras:
        for work in era["works"]:
            known.setdefault(work_key(work["title"]), []).append(work)

    routes = []
    for route_id in ROUTE_ORDER:
        path = ROOT / "data" / f"routes-{route_id}.json"
        config = json.loads(path.read_text(encoding="utf-8"))
        if config["id"] != route_id:
            raise ValueError(f"{path.name}: expected route ID {route_id}")
        route = {"id": route_id, "title": config["title"], "description": config["description"], "workIds": []}
        for seed in config["works"]:
            aliases = [seed["title"], *seed.get("aliases", [])]
            exact = known.get(work_key(seed["title"]), [])
            candidates = exact or [work for title in aliases[1:] for work in known.get(work_key(title), [])]
            matches = {work["id"]: work for work in candidates}
            if len(matches) > 1:
                raise ValueError(f"{path.name}: ambiguous work {seed['title']}")
            if not matches:
                continue
            work = next(iter(matches.values()))
            work["aliases"] = list(dict.fromkeys([
                *work.get("aliases", []),
                *(title for title in aliases if title != work["title"]),
            ]))
            if work["id"] in route["workIds"]:
                raise ValueError(f"{path.name}: duplicate work {seed['title']}")
            route["workIds"].append(work["id"])
        routes.append(route)
    return routes


def main():
    eras = [extract_era(ROOT / "eras" / f"E{number}.md") for number in range(1, 7)]
    routes = index_routes(eras)
    data = "// Generated by build_timeline.py from eras/*.md and data/routes-*.json.\n"
    data += "window.classicsTimeline = " + json.dumps(eras, ensure_ascii=False, indent=2) + ";\n"
    data += "window.classicsReadingRoutes = " + json.dumps(routes, ensure_ascii=False, indent=2) + ";\n"
    (ROOT / "timeline-data.js").write_text(data, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
