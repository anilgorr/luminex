#!/usr/bin/env python3
"""Turn the Digipuush blog-post .docx (pandoc HTML) into lib/blog-posts.ts.

Usage: pandoc posts.docx -t html -o posts.html && python3 scripts/import-blog-docx.py posts.html lib/blog-posts.ts
Reads both Digipuush formats: the "14 Blog Posts" document (publishing table with "URL slug", then an H1)
and the fix list's Appendix A (table with "URL (keep)", then an "H1: ..." paragraph and H3 sections).
Each post runs from its publishing table to the next one; FAQs follow a "FAQs" heading.
Optional third argument: the exported constant's name (default guidePosts).
"""
import json, re, sys
from bs4 import BeautifulSoup, NavigableString, Tag

src, out = sys.argv[1], sys.argv[2]
export_name = sys.argv[3] if len(sys.argv) > 3 else "guidePosts"

# Copy corrections Digipuush sent after the document (fix list, 24 Dec 2026). Applied to the article HTML.
CORRECTIONS = [
    (r"Luminex works <strong>directly, not through resellers</strong>\. Its team measures, supplies, installs and services windows and doors in Paro",
     "Luminex’s own team measures, supplies, installs and services windows and doors in Paro"),
]
soup = BeautifulSoup(open(src, encoding="utf-8").read(), "html.parser")
SITE = re.compile(r"^https?://(www\.)?luminexwindow\.com")
KEEP_ATTRS = {"a": {"href"}, "td": {"colspan", "rowspan"}, "th": {"colspan", "rowspan", "scope"}}


def clean(el):
    """Strip pandoc attributes and wrappers; make site links relative."""
    for t in el.find_all(True):
        if t.attrs is None or t.decomposed:
            continue
        if t.name in ("span", "u"):
            t.unwrap()
            continue
        if t.name == "colgroup":
            t.decompose()
            continue
        if t.name == "a" and t.get("href"):
            t["href"] = SITE.sub("", t["href"]) or "/"
        t.attrs = {k: v for k, v in t.attrs.items() if k in KEEP_ATTRS.get(t.name, set())}
    return el


def text(el):
    return re.sub(r"\s+", " ", el.get_text(" ")).strip()


def inner(el):
    return re.sub(r"\s+", " ", el.decode_contents()).strip()


# Comparison tables in both documents lost their last column (the header reads
# "| Sliding windows | Casement windows" and only the sliding/uPVC values survive). The missing column is
# filled from what the same posts say in their prose; Digipuush has been asked to confirm.
MISSING_COLUMN = {
    "Casement windows": {
        "Opening": "Hinged sash swings open", "How they open": "Hinged sash swings open",
        "Space": "Needs room for the sash to swing", "Space needed": "Room for the sash to swing",
        "Ventilation": "The full opening",
        "Sealing": "Tighter: the sash presses on the gaskets", "Sealing against cold and dust": "Tighter: the sash presses on the gaskets",
        "Best for": "Bedrooms, heated rooms and rooms facing a noisy road",
    },
    "System aluminium doors": {
        "Insulation": "Good with a thermal break", "Frame look": "Slim frames, more glass",
        "Large openings": "Very large sliding and folding openings", "Maintenance": "Low",
        "Best for": "Large sliding and folding doors, villas, commercial buildings",
    },
    "Wood": {
        "Durability": "Good only with regular treatment; can rot, warp and attract termites",
        "Insulation": "Good", "Maintenance": "High: regular painting and treatment",
        "Monsoon and humidity": "Poor: swells and warps without treatment",
        "Slim frames, big glass": "Limited", "Starting price (Luminex)": "Not supplied by Luminex",
    },
    "System aluminium windows": {
        "Starting price": "₹950/sq ft", "Insulation": "Good; best with thermal-break profiles",
        "Frame thickness": "Slimmer, with more glass", "Largest openings": "Very large, including sliding glass walls",
        "Monsoon performance": "Excellent with EPDM gaskets and drainage", "Maintenance": "Low",
        "Best for": "Large openings, shops, offices and commercial buildings",
    },
}


def repair_table(table):
    """Header "| A | B" with the B values missing -> header "", A, B and a filled-in B column."""
    head = table.find("tr")
    if not head:
        return
    cells = head.find_all(["th", "td"])
    if len(cells) < 2 or not text(cells[0]).startswith("|"):
        return
    labels = [text(c).lstrip("| ").strip() for c in cells]
    missing = labels[-1]
    fill = MISSING_COLUMN.get(missing)
    if fill is None:
        raise SystemExit(f"Broken table with no fix: {labels}")
    for c, label in zip(cells, [""] + labels[:-1]):
        c.string = label
    new = soup.new_tag(cells[-1].name); new.string = missing; head.append(new)
    body = table.find("tbody") or table
    for tr in body.find_all("tr"):
        if tr is head:
            continue
        tds = tr.find_all(["td", "th"])
        label = text(tds[0])
        if label not in fill:
            raise SystemExit(f"No value for row {label!r} in {missing}")
        td = soup.new_tag("td"); td.string = fill[label]; tr.append(td)
        tds[0].name = "th"; tds[0]["scope"] = "row"


def blockquote_to_list(bq):
    """Pandoc renders the doc's '• item' and '1. item' runs as blockquotes: turn them into lists."""
    paras = [p for p in bq.find_all("p", recursive=False)]
    if not paras:
        return str(bq)
    items, kind = [], None
    for p in paras:
        h = inner(p)
        if h.startswith("•"):
            kind = kind or "ul"
            items.append(h.lstrip("•").strip())
        elif re.match(r"^<strong>\d+\.\s", h):
            kind = kind or "ol"
            items.append(re.sub(r"^<strong>\d+\.\s*", "<strong>", h))
        else:
            items.append(None)
            items.append(h)
    if kind and all(i is not None for i in items):
        return f"<{kind}>" + "".join(f"<li>{i}</li>" for i in items) + f"</{kind}>"
    return "".join(f"<p>{i}</p>" for i in items if i)


def tree(fragment_html):
    """HTML fragment -> JSON tree: strings, or [tag, attrs, children]. Rendered by components/RichText.tsx."""
    frag = BeautifulSoup(fragment_html, "html.parser")
    def conv(n):
        if isinstance(n, NavigableString):
            t = re.sub(r"\s+", " ", str(n))
            return t if t.strip() or t == " " else None
        kids = [k for k in (conv(c) for c in n.children) if k is not None]
        if n.name in ("table", "thead", "tbody", "tr", "ul", "ol"):
            kids = [k for k in kids if not isinstance(k, str)]
        return [n.name, {k: (" ".join(v) if isinstance(v, list) else v) for k, v in n.attrs.items()}, kids]
    return [k for k in (conv(c) for c in frag.children) if k is not None and not (isinstance(k, str) and not k.strip())]


body = soup.body or soup
nodes = [n for n in body.children if isinstance(n, Tag)]
def is_publishing_table(n):
    if n.name != "table":
        return False
    row = n.find("tr")
    cells = row.find_all(["td", "th"]) if row else []
    return len(cells) == 2 and text(cells[0]).lower() in ("url slug", "url (keep)")


FAQ_HEADS = ("faqs", "faq", "frequently asked questions")
starts = [i for i, n in enumerate(nodes) if is_publishing_table(n)]
posts = []
for k, s in enumerate(starts):
    table = nodes[s]
    chunk = nodes[s + 1 : starts[k + 1] if k + 1 < len(starts) else len(nodes)]
    meta = {}
    for tr in table.find_all("tr"):
        cells = tr.find_all(["td", "th"])
        if len(cells) == 2:
            meta[re.sub(r"\s*\((keep)\)$", "", text(cells[0]).lower())] = text(cells[1])
    slug = (meta.get("url slug") or meta["url"]).strip().removeprefix("/blog/")
    seo_title = re.sub(r"\s*\(\d+ chars\)$", "", meta.get("seo title") or meta["title tag"])
    desc = re.sub(r"\s*\(\d+ chars\)$", "", meta.get("meta description") or meta["meta"])
    h1i = next(i for i, n in enumerate(chunk) if n.name == "h1" or (n.name == "p" and text(n).startswith("H1:")))
    title = re.sub(r"^H1:\s*", "", text(chunk[h1i]))
    quick, parts, faqs, in_faq, q = "", [], [], False, None
    for n in chunk[h1i + 1 :]:
        if n.name == "h1" or (n.name == "p" and re.match(r"BLOG POST \d+ OF \d+", text(n))):
            break  # end of this post (next post's marker, or the next appendix)
        clean(n)
        if n.name in ("h2", "h3") and text(n).lower() in FAQ_HEADS:
            in_faq = True
            continue
        if in_faq:
            if n.name == "p" and n.find("strong") and text(n.strong) == text(n):
                q = text(n)
            elif n.name == "p" and q:
                faqs.append({"q": q, "a": inner(n)})
                q = None
            elif n.name == "p" and faqs:
                faqs[-1]["a"] += " " + inner(n)
            continue
        if n.name == "p" and text(n).startswith("Quick answer:") and not quick:
            if n.strong and text(n.strong).startswith("Quick answer"):
                n.strong.decompose()
            quick = inner(n)
            continue
        if n.name == "blockquote":
            parts.append(blockquote_to_list(n))
        elif n.name == "table":
            repair_table(n)
            parts.append(f'<div class="table-wrap">{n}</div>')
        elif n.name in ("h1", "h3"):
            parts.append(f"<h2>{inner(n)}</h2>")  # the page title is the H1; article sections are H2
        else:
            parts.append(str(n))
    html = re.sub(r"\s+", " ", "".join(parts))
    for pat, rep in CORRECTIONS:
        html = re.sub(pat, rep, html)
    posts.append({
        "slug": slug, "title": title, "seoTitle": seo_title, "description": desc,
        "primaryKeyword": meta.get("primary keyword", ""), "quickAnswer": tree(quick), "body": tree(html),
        "faqs": [{"q": f["q"], "a": tree(f["a"])} for f in faqs],
        "words": len(BeautifulSoup(html, "html.parser").get_text(" ").split()),
    })
    if len(seo_title) > 60 or not 120 <= len(desc) <= 160:
        print("CHECK lengths", slug, len(seo_title), len(desc), file=sys.stderr)

with open(out, "w", encoding="utf-8") as f:
    f.write(f"// Generated by scripts/import-blog-docx.py from a Digipuush document ({src.rsplit('/', 1)[-1]}).\n")
    f.write("// Edit the document and re-run the script rather than editing this file by hand.\n")
    if export_name == "guidePosts":
        f.write('import type { RichNode } from "@/components/RichText";\nexport type GuidePost = { slug: string; title: string; seoTitle: string; description: string; primaryKeyword: string; quickAnswer: RichNode[]; body: RichNode[]; faqs: { q: string; a: RichNode[] }[]; words: number };\n\n')
    else:
        f.write('import type { GuidePost } from "./blog-posts";\n\n')
    f.write(f"export const {export_name}: GuidePost[] = " + json.dumps(posts, ensure_ascii=False, indent=1) + ";\n")
print(len(posts), "posts;", sum(len(p["faqs"]) for p in posts), "FAQs")
for p in posts:
    print(p["slug"], "| faqs", len(p["faqs"]), "| words", p["words"], "|", len(p["seoTitle"]), len(p["description"]))
