"""Check the craft site's static links and timeline data without a network connection."""

from collections import Counter, defaultdict
from pathlib import Path
import re
from urllib.parse import parse_qs, unquote, urlsplit

from build_home_timeline import Document


CRAFT = Path(__file__).resolve().parents[1]
SITE = CRAFT.parent
CASE_FIELDS = ("需要与做法", "生活与社会", "凭什么知道")


def check_links(pages, ids, errors):
    checked = 0
    for source, page in pages.items():
        for link in page.elements("a"):
            href = link.attrs.get("href") or ""
            if "#" not in href:
                continue
            where = f"{source.relative_to(CRAFT)}:{link.line}"
            try:
                url = urlsplit(href)
            except ValueError:
                errors.append(f"{where} 无法解析链接 {href}")
                continue
            if url.scheme or url.netloc or not url.fragment:
                continue
            path = unquote(url.path)
            if path.startswith("/"):
                target = SITE / path.lstrip("/")
            else:
                target = source.parent / path if path else source
            target = target.resolve()
            if target.is_dir():
                target /= "index.html"
            if not target.is_relative_to(CRAFT) or target.suffix.lower() not in ("", ".html", ".htm"):
                continue
            checked += 1
            fragment = unquote(url.fragment)
            if fragment not in ids.get(target, ()):
                errors.append(f"{where} 死锚点 {href}")
    return checked


def check_count(node, pattern, expected, name, errors):
    numbers = re.findall(pattern, node.text) if node else []
    if numbers != [str(expected)]:
        shown = node.text if node else "未找到"
        errors.append(f"society.html {name} 显示「{shown}」，应显示 {expected}")


def check_case(card, trail_ids, errors):
    case_id = card.attrs.get("id") or ""
    where = f"society.html:{card.line} #{case_id}"
    for field in ("id", "data-region", "data-skills"):
        if not (card.attrs.get(field) or "").strip():
            errors.append(f"{where} 缺少 {field} 或内容为空")
    if "data-trails" not in card.attrs:
        errors.append(f"{where} 缺少 data-trails")
    memberships = (card.attrs.get("data-trails") or "").split()
    unknown = set(memberships) - trail_ids
    if unknown or len(memberships) != len(set(memberships)):
        errors.append(f"{where} data-trails 含未知或重复主线 {memberships}")

    groups = list(card.elements("dl"))
    if len(groups) != 1:
        errors.append(f"{where} 应有且仅有一个史料三栏 dl")
    else:
        terms = tuple(node.text for node in groups[0].elements("dt"))
        definitions = [re.sub(r"[\W_]+", "", node.text) for node in groups[0].elements("dd")]
        if terms != CASE_FIELDS or len(definitions) != 3 or not all(definitions):
            errors.append(f"{where} 三栏标题、顺序或正文有缺失")
        elif len(set(definitions)) != 3:
            errors.append(f"{where} 三栏正文有重复")

    has_source = False
    for link in card.elements("a"):
        href = link.attrs.get("href") or ""
        if not href.startswith(("http://", "https://")) or any(char.isspace() for char in href):
            continue
        try:
            if urlsplit(href).hostname:
                has_source = True
                break
        except ValueError:
            pass
    if not has_source:
        errors.append(f"{where} 缺少有效格式的史料外链")

    stored_routes = [
        link.attrs["href"].removeprefix("#trail-")
        for link in card.elements("a", "case-route")
        if (link.attrs.get("href") or "").startswith("#trail-")
    ]
    if Counter(stored_routes) != Counter(memberships):
        errors.append(f"{where} 返回串读目录的链接与 data-trails 不一致")
    return case_id, memberships


def check_trail_lists(trails, assignments, errors):
    for trail, node in trails.items():
        controls = [button.attrs.get("data-trail") for button in node.elements("button", "trail-focus-btn")]
        if controls != [trail]:
            errors.append(f"society.html:{node.line} #trail-{trail} 的聚焦按钮与主线不一致")
        dates = next(node.elements("ol"), None)
        listed = [] if dates is None else [
            href[1:]
            for link in dates.elements("a")
            if (href := link.attrs.get("href") or "").startswith("#")
        ]
        expected = assignments[trail]
        missing = expected - set(listed)
        extra = set(listed) - expected
        duplicate = {case for case, count in Counter(listed).items() if count > 1}
        if missing or extra or duplicate:
            errors.append(
                f"society.html:{node.line} #trail-{trail} 节点列表不一致"
                f"　漏列 {sorted(missing)}　多列 {sorted(extra)}　重复 {sorted(duplicate)}"
            )


def check_home(home, trails, case_ids, errors):
    section = next((node for node in home.elements("section") if node.attrs.get("id") == "overview-trails"), None)
    actual = []
    if section:
        for link in section.elements("a"):
            href = link.attrs.get("href") or ""
            if not href.startswith("society.html?"):
                continue
            url = urlsplit(href)
            route = parse_qs(url.query).get("trail")
            if url.fragment == "reader" and route:
                actual.append((route[0], link.text))
    expected = []
    for route, trail in trails.items():
        heading = next(trail.elements("h3"), None)
        expected.append((route, heading.text if heading else ""))
    if actual != expected:
        errors.append("index.html 首页主线目录的名称、顺序或链接与总线不一致")

    home_cases = {
        link.attrs["href"].removeprefix("society.html#")
        for record in home.elements("li", "overview-record")
        for link in record.elements("a")
        if (link.attrs.get("href") or "").startswith("society.html#")
    }
    missing = case_ids - home_cases
    if missing:
        errors.append(f"index.html 年代总览漏收总线节点 {sorted(missing)}")


def check_timeline(society, home, errors):
    eras = list(society.elements(css_class="arc-era"))
    cards = list(society.elements(css_class="arc-case"))
    directory = next((node for node in society.elements("details") if node.attrs.get("id") == "trails"), None)
    trails = {}
    if directory:
        for node in directory.elements("article", "trail"):
            id_value = node.attrs.get("id") or ""
            if not re.fullmatch(r"trail-[a-z][a-z0-9-]*", id_value):
                errors.append(f"society.html:{node.line} 主线缺少有效的 trail-* id")
                continue
            trails[id_value.removeprefix("trail-")] = node
    else:
        errors.append("society.html 缺少 #trails 主线目录")

    cover = next(society.elements(css_class="scope-count"), None)
    status = next((node for node in society.elements() if node.attrs.get("id") == "case-count"), None)
    for name, node in ((".scope-count", cover), ("#case-count", status)):
        check_count(node, r"(\d+)\s*个阶段", len(eras), name, errors)
        check_count(node, r"(\d+)\s*个史料节点", len(cards), name, errors)
    check_count(cover, r"(\d+)\s*条技艺主线", len(trails), ".scope-count", errors)
    if directory:
        check_count(next(directory.elements("summary"), None), r"(\d+)\s*条主线", len(trails), "#trails 的摘要", errors)

    era_members = Counter(id(card) for era in eras for card in era.elements(css_class="arc-case"))
    assignments = defaultdict(set)
    orphans = []
    trail_ids = set(trails)
    for card in cards:
        if era_members[id(card)] != 1:
            errors.append(f"society.html:{card.line} 史料卡片应归入一个 .arc-era")
        case_id, memberships = check_case(card, trail_ids, errors)
        for trail in memberships:
            assignments[trail].add(case_id)
        if not memberships:
            heading = next(card.elements("h3"), None)
            orphans.append((case_id, heading.text if heading else "无标题"))
    check_trail_lists(trails, assignments, errors)
    check_home(home, trails, {card.attrs["id"] for card in cards if card.attrs.get("id")}, errors)
    return len(eras), len(cards), len(trails), orphans


def main():
    pages = {path.resolve(): Document(path).root for path in sorted(CRAFT.rglob("*.html"))}
    ids = {
        path: Counter(node.attrs["id"] for node in document.elements() if node.attrs.get("id"))
        for path, document in pages.items()
    }
    errors = [
        f"{path.relative_to(CRAFT)} 重复的 id #{name}（{count} 处）"
        for path, counts in ids.items()
        for name, count in counts.items()
        if count > 1
    ]
    links = check_links(pages, ids, errors)
    print(f"离线校验 · {len(pages)} 个技艺研究室页面 · {links} 条内部锚点链接")
    required_pages = [CRAFT / name for name in ("society.html", "index.html")]
    missing = [page.name for page in required_pages if page not in pages]
    if missing:
        errors.append(f"缺少技艺研究室必需页面 {', '.join(missing)}")
    else:
        society, home = (pages[page] for page in required_pages)
        eras, cases, trails, orphans = check_timeline(society, home, errors)
        print(f"总时间线 · {eras} 个阶段 · {cases} 个史料节点 · {trails} 条技艺主线")
        print(f"未归入主线的节点 · {len(orphans)} 个")
        for case_id, title in orphans:
            print(f"  society.html#{case_id}　{title}")
    print(f"错误 · {len(errors)} 项")
    for error in errors:
        print(f"  {error}")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
