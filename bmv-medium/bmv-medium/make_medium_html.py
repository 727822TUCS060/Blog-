"""Create medium.html with absolute image URLs (needed for Medium's importer).
Usage:  python make_medium_html.py https://YOUR-USER.github.io/bmv-blog
"""
import re, sys
base = sys.argv[1].rstrip("/")
html = open("index.html", encoding="utf-8").read()
html = re.sub(r'src="images/', f'src="{base}/images/', html)
html = html.replace('<link rel="stylesheet" href="style.css">', '')   # Medium ignores CSS
html = html.replace('<script src="script.js" defer></script>', '')   # ...and JavaScript
open("medium.html", "w", encoding="utf-8").write(html)
print("Wrote medium.html with images ->", base + "/images/")
