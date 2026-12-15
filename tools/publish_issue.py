#!/usr/bin/env python3
"""Publish one newsletter issue as an article page on the site.

Usage: python3 -I tools/publish_issue.py <repo_dir> <issue.md> <slug> <YYYY-MM-DD> [page title]

issue.md is one issue from the newsletter bank, as plain markdown:
  **נושא:** <subject>            -> page title (H1), unless [page title] is given
  **שורת תצוגה:** <preheader>    -> meta description
  שלום {$name},                   -> dropped
  body with ### subheads, - lists, **bold**, [text](url)
  שבוע טוב, / אלון                -> dropped
  [לקריאה נוספת: ...](url)        -> kept as a "read more" link
Creates articles/<slug>.html and adds it to the home page list, sitemap.xml and llms.txt.
"""
import html, json, os, re, sys, urllib.parse

BASE = "https://alon-yerushalmy.co.il/"
TEMPLATE = "articles/מנוחה-מול-המסך-איך-עוזרים-לילדים-לנוח-באמת-מבט-מהחינוך-האנתרופוסופי.html"
TAG = "מהניוזלטר"

def inline(s):
    s = html.escape(s, quote=False).replace("****", "")
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    def link(m):
        t, u = m.group(1), m.group(2)
        u = u.replace("https://alon1971.github.io/alon-yerushalmy/", BASE)
        if u.startswith(BASE + "articles/"): u = u[len(BASE + "articles/"):]
        elif u.startswith(BASE): u = "../" + u[len(BASE):]
        return f'<a href="{html.escape(u)}">{t}</a>'
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, s)

CONTACT = '<a href="../#contact">שיחת היכרות קצרה, בלי תשלום</a>'

def render(md):
    out, lst = [], []
    def flush():
        if lst: out.append("<ul>" + "".join(f"<li>{x}</li>" for x in lst) + "</ul>"); lst.clear()
    for block in re.split(r"\n\s*\n", md.strip()):
        b = block.strip()
        if not b: continue
        if b.startswith("- "):
            lst.append(inline(b[2:].strip())); continue
        flush()
        if b.startswith("#"):
            out.append("<h2>" + inline(b.lstrip("#").strip()) + "</h2>")
        else:
            p = inline(b).replace("\n", "<br>")
            p = p.replace("שיחת היכרות קצרה, בלי תשלום", CONTACT)
            out.append("<p>" + p + "</p>")
    flush()
    return "\n".join(out)

def main(repo, src, slug, date, title=None):
    os.chdir(repo)
    md = open(src, encoding="utf-8").read()
    subj = re.search(r"\*\*נושא:\*\*\s*(.+)", md).group(1).strip()
    if title: subj = title
    pre = re.search(r"\*\*שורת תצוגה:\*\*\s*(.+)", md).group(1).strip()
    body = md.split(re.search(r"\*\*שורת תצוגה:\*\*.*", md).group(0), 1)[1]
    body = re.sub(r"^\s*שלום \{\$name\},?\s*$", "", body, flags=re.M)
    body = re.sub(r"שבוע טוב,?\s*\n\s*אלון\s*", "", body)
    body = body.replace("להשיב למייל הזה", "לכתוב לי")
    body = re.sub(r"\[לקריאה נוספת: ([^\]]+)\]\(([^)]+)\)", r"**לקריאה נוספת:** [\1](\2)", body)
    words = len(re.findall(r"\w+", body))
    minutes = max(2, round(words / 180))
    content = render(body)
    desc = pre if len(pre) > 60 else f"{pre}. מאמר מהניוזלטר השבועי של אלון ירושלמי, עם עצות מעשיות לבית."
    url = BASE + "articles/" + urllib.parse.quote(slug)
    t = open(TEMPLATE, encoding="utf-8").read()
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": subj, "description": desc,
          "inLanguage": "he", "datePublished": date, "image": BASE + "img/alon-portrait.jpg", "mainEntityOfPage": url,
          "author": {"@type": "Person", "@id": BASE + "#alon", "name": "אלון ירושלמי", "url": BASE},
          "publisher": {"@type": "Person", "@id": BASE + "#alon", "name": "אלון ירושלמי"}}
    e = lambda s: html.escape(s)
    t = re.sub(r"<title>.*?</title>", f"<title>{e(subj)} | אלון ירושלמי</title>", t, count=1)
    t = re.sub(r'<link rel="canonical"[^>]*>', f'<link rel="canonical" href="{url}">', t, count=1)
    t = re.sub(r'<meta property="og:url"[^>]*>', f'<meta property="og:url" content="{url}">', t, count=1)
    t = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">\n' + json.dumps(ld, ensure_ascii=False, indent=1) + "\n</script>", t, count=1, flags=re.S)
    t = re.sub(r'<meta name="description"[^>]*>', f'<meta name="description" content="{e(desc)}">', t, count=1)
    t = re.sub(r'<meta property="og:title"[^>]*>', f'<meta property="og:title" content="{e(subj)}">', t, count=1)
    t = re.sub(r'<meta property="og:description"[^>]*>', f'<meta property="og:description" content="{e(desc)}">', t, count=1)
    t = re.sub(r'<span class="tag">.*?</span>', f'<span class="tag">{TAG}</span>', t, count=1)
    t = re.sub(r"<h1>.*?</h1>", f"<h1>{e(subj)}</h1>", t, count=1)
    t = re.sub(r"</b>\d+ דקות קריאה</div>", f"</b>{minutes} דקות קריאה</div>", t, count=1)
    t = re.sub(r'(<div class="prose">\n).*?(\n</div>\n<aside class="author">)', lambda m: m.group(1) + content + m.group(2), t, count=1, flags=re.S)
    out = f"articles/{slug}.html"
    open(out, "w", encoding="utf-8").write(t)
    # home page list: newest first
    idx = open("index.html", encoding="utf-8").read()
    if f'"articles/{slug}"' not in idx:
        entry = json.dumps({"t": subj, "m": minutes, "c": TAG, "u": f"articles/{slug}"}, ensure_ascii=False)
        idx = idx.replace("const arts=[\n", "const arts=[\n" + entry + ",\n", 1)
        open("index.html", "w", encoding="utf-8").write(idx)
    sm = open("sitemap.xml", encoding="utf-8").read()
    if url not in sm:
        sm = sm.replace("</urlset>", f"  <url><loc>{url}</loc><lastmod>{date}</lastmod><priority>0.8</priority></url>\n</urlset>")
        open("sitemap.xml", "w", encoding="utf-8").write(sm)
    lt = open("llms.txt", encoding="utf-8").read()
    if url not in lt:
        lt = lt.replace("## מאמרים\n", f"## מאמרים\n- [{subj}]({url}): {desc}\n", 1)
        open("llms.txt", "w", encoding="utf-8").write(lt)
    print(out, minutes, "min")

if __name__ == "__main__":
    main(*sys.argv[1:6])
