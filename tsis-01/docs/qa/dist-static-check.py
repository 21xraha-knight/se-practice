"""Static acceptance checks on the built site (run from tsis-01/site/dist after `npm run build`).

Checks every built HTML page: one <h1>, a <title>, a description, internal links that resolve
to built files, the <html lang> of /kk/, /ru/, /en/ pages, language links that point to the
same page in the other language, GitHub links with rel="me noopener", and the absence of
removed claims, private data, images without alt, cookies and localStorage.
This is the code that produced the "content pages checked" line in 2026-12-11-final-run.log.
"""
import glob
import os
import re

pages = sorted(glob.glob("**/*.html", recursive=True))
files = set(p.replace("\\", "/") for p in glob.glob("**/*", recursive=True) if os.path.isfile(p))


def exists(h):
    p = h.split("#")[0].lstrip("/")
    return p == "" or p in files or (p.rstrip("/") + "/index.html") in files


problems, rows = [], 0
for p in pages:
    s = open(p, encoding="utf-8").read()
    rel = "/" + p.replace("\\", "/").replace("index.html", "")
    if "/about/" in rel:
        if "url=/" not in s:
            problems.append(f"{rel}: redirect missing")
        continue
    rows += 1
    lang = re.search(r'<html lang="(\w+)"', s).group(1)
    h1 = len(re.findall(r"<h1\b", s))
    if h1 != 1:
        problems.append(f"{rel}: {h1} h1")
    if not re.search(r"<title>.+?</title>", s, re.S):
        problems.append(f"{rel}: no title")
    if not re.search(r'<meta name="description" content=".+?"', s) and rel not in ("/404.html",):
        problems.append(f"{rel}: no description")
    for h in re.findall(r'href="(/[^"]*)"', s):
        if not exists(h):
            problems.append(f"{rel}: broken {h}")
    m = re.match(r"/(kk|ru|en)/(\w*)/?", rel)
    if m:
        if lang != m.group(1):
            problems.append(f"{rel}: lang {lang}")
        for href, hl in re.findall(r'<a href="(/(?:kk|ru|en)/[^"]*)" hreflang="(\w+)" lang="\w+"', s):
            if href != f"/{hl}/" + (m.group(2) + "/" if m.group(2) else ""):
                problems.append(f"{rel}: lang link {href}")
    for a in re.findall(r'<a [^>]*href="https://github\.com/21xraha-knight"[^>]*>', s):
        if 'rel="me noopener"' not in a:
            problems.append(f"{rel}: github link without noopener")
    for n, pat in {
        "fabricated role": r"Design and development|Дизайн и разработка|Дизайн және әзірлеу",
        "source button": r"View source|Исходный код на GitHub|бастапқы кодын",
        "private data": r"(?<![A-Za-z0-9])\d{2}[A-Za-z]\d{6}(?![A-Za-z0-9])|Baimbetov|Баимбетов|Рахат|Rakhat",
        "removed projects": r"Crystal|Revit",
        "img without alt": r"<img(?![^>]*\balt=)",
        "cookie/storage": r"localStorage|document\.cookie",
    }.items():
        if re.search(pat, s):
            problems.append(f"{rel}: {n}")
print(f"content pages checked: {rows} (+3 redirect pages) | problems: {problems or 'none'}")
js = "".join(open(f, encoding="utf-8").read() for f in glob.glob("_astro/*.js"))
print("client JS files:", len(glob.glob("_astro/*.js")), "| uses localStorage/cookie:", bool(re.search(r"localStorage|document\.cookie", js)))
