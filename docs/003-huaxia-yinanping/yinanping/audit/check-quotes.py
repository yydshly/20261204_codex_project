import csv
import json
import os
import tempfile
import unicodedata
from collections import Counter
from pathlib import Path

from bs4 import BeautifulSoup
from opencc import OpenCC
from pypdf import PdfReader

AUDIT = Path(__file__).resolve().parent
CACHE = Path(os.environ.get("HUAXIA_AUDIT_CACHE", Path(tempfile.gettempdir()) / "huaxia-003-audit"))
TO_SIMPLIFIED = OpenCC("t2s")
REVIEW_PATH = AUDIT / "quote-review.json"
REVIEWS = json.loads(REVIEW_PATH.read_text(encoding="utf-8")) if REVIEW_PATH.exists() else {}


def source_body(source):
    base = Path(source["cache"])
    if base.with_suffix(".html").exists():
        soup = BeautifulSoup(base.with_suffix(".html").read_text(encoding="utf-8"), "lxml")
        for node in soup.select("script, style, nav, footer, sup.reference, .mw-editsection, .mw-footer"):
            node.decompose()
        body = soup.select_one(".mw-parser-output, #mw-content-text, article, main") or soup.body
        return body.get_text(" ", strip=True) if body else ""
    if base.with_suffix(".pdf").exists():
        try:
            pages = PdfReader(base.with_suffix(".pdf")).pages
            fragment = source["url"].partition("#page=")[2]
            if fragment.isdigit() and 1 <= int(fragment) <= len(pages):
                page_number = int(fragment) - 1
                pages = pages[max(0, page_number - 1):page_number + 2]
            return "\n".join(page.extract_text() or "" for page in pages)
        except (ValueError, OSError):
            return ""
        except Exception as error:
            print(f"{source['key']}: PDF 取文失败 {type(error).__name__}")
    return ""


def skeleton(text):
    chars = []
    positions = []
    for offset, char in enumerate(text):
        for normalized in unicodedata.normalize("NFKC", char):
            if unicodedata.category(normalized)[0] in "LN":
                chars.append(normalized)
                positions.append(offset)
    return "".join(chars), positions


def compare(quote, document):
    if quote in document:
        return "exact", quote
    query, _ = skeleton(quote)
    if len(query) < 3:
        return "pending", ""
    content, offsets = skeleton(document)
    index = content.find(query)
    if index < 0:
        simplified_content = TO_SIMPLIFIED.convert(content)
        simplified_query = TO_SIMPLIFIED.convert(query)
        if len(simplified_content) == len(content) and len(simplified_query) == len(query):
            index = simplified_content.find(simplified_query)
    if index >= 0:
        return "variant", document[offsets[index]:offsets[index + len(query) - 1] + 1]
    return "pending", ""


def main():
    entries = json.loads((CACHE / "inventory.json").read_text(encoding="utf-8"))
    counts = Counter()
    with (AUDIT / "quotes.csv").open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.writer(handle, quoting=csv.QUOTE_ALL, lineterminator="\n")
        writer.writerow(["篇目 id", "引文", "出处", "标记", "原文实际字句", "处理意见", "核查方式"])
        for entry in entries:
            quote = entry["emotion"].get("quote")
            if not quote:
                continue
            evidence = next(source for source in entry["sources"] if source["key"] == quote["source"])
            review = REVIEWS.get(entry["id"], {})
            if review.get("quote") == quote["text"] and review.get("url") == evidence["url"]:
                mark, actual, opinion = review["mark"], review["actual"], review["note"]
                method = "人工对读"
            else:
                body = source_body(evidence)
                mark, actual = compare(quote["text"], body)
                opinion = "正文中找到连续文字，仍可复核发言者及上下文"
                if mark == "pending":
                    opinion = ("原页文本未匹配，需查异文或其他版本" if body else
                               "未取得可搜索正文，需打开原页、图像或可靠异本")
                method = "机器检索原标注出处"
            counts[mark] += 1
            writer.writerow([
                entry["id"], quote["text"], evidence["title"] + " " + evidence["url"],
                mark, actual, opinion, method,
            ])
    print(json.dumps(counts, ensure_ascii=False))


if __name__ == "__main__":
    main()
