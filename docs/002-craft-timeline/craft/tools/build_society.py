"""Render the public society timeline cards from one JSON source."""

from argparse import ArgumentParser
from html import escape
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
FIELDS = ("需要与做法", "生活与社会", "凭什么知道")


def render_record(record):
    slug = escape(record["id"])
    tags = " ".join(
        f'data-{name}="{escape(" ".join(record[name]))}"'
        for name in ("region", "skills", "trails")
    )
    if "year" in record:
        tags += f' data-sort-year="{int(record["year"])}"'
    shared_id = record.get("sharedId")
    alias = f' id="{escape(shared_id)}"' if shared_id and shared_id != record["id"] else ""
    if shared_id:
        tags += f' data-shared-id="{escape(shared_id)}"'
    fields = [
        f"                <div><dt>{label}</dt><dd>{escape(record[key])}</dd></div>"
        for label, key in zip(FIELDS, ("method", "impact", "evidence"))
    ]
    links = []
    for link in record["links"]:
        attrs = ""
        if link.get("class"):
            attrs += f' class="{escape(link["class"])}"'
        if link.get("source"):
            attrs += f' data-evidence="{escape(link["source"])}"'
        links.append(f'<a{attrs} href="{escape(link["url"])}">{escape(link["label"])}</a>')
    links.extend(f'<span class="case-industry">{escape(label)}</span>' for label in record.get("industry", []))
    return "\n".join([
        f'          <li class="arc-case" id="{slug}" {tags}>',
        f'            <article aria-labelledby="{slug}-title"{alias}>',
        f'              <p class="case-date">{escape(record["date"])} <span class="case-place">{escape(record["place"])}</span></p>',
        f'              <h3 id="{slug}-title">{escape(record["title"])}</h3>',
        "              <dl>",
        *fields,
        "              </dl>",
        f'              <p class="case-sources">{"".join(links)}</p>',
        "            </article>",
        "          </li>",
    ])


def render(page, stages):
    for stage, records in stages.items():
        start = f"          <!-- society-cases:{stage} -->"
        stop = f"          <!-- /society-cases:{stage} -->"
        before, found, rest = page.partition(start)
        _, closed, after = rest.partition(stop)
        if not found or not closed:
            raise ValueError(f"Missing timeline markers for {stage}")
        cards = "\n".join(map(render_record, records))
        page = f"{before}{start}\n{cards}\n{stop}{after}"
    count = sum(map(len, stages.values()))
    page = re.sub(r'(<p class="scope-count"><strong>)\d+ 个阶段 · \d+ 个史料节点',
                  rf'\g<1>{len(stages)} 个阶段 · {count} 个史料节点', page, count=1)
    return re.sub(r'(<p id="case-count" role="status">共 )\d+ 个阶段，\d+ 个史料节点',
                  rf'\g<1>{len(stages)} 个阶段，{count} 个史料节点', page, count=1)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check that society.html is up to date.")
    options = parser.parse_args()
    path = ROOT / "society.html"
    current = path.read_text(encoding="utf-8")
    stages = json.loads((ROOT / "society-cases.json").read_text(encoding="utf-8"))
    updated = render(current, stages)
    if updated == current:
        return
    if options.check:
        raise SystemExit("The social timeline needs to be rebuilt.")
    path.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    main()
