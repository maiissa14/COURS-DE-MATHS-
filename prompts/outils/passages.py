#!/usr/bin/env python3
"""Construit le fichier de travail d'une partie : ses lignes du tableau + les pages sources concernées.
Usage : python3 passages.py MATIERE CHAPITRE PARTIE      (ex. maths polynomes III)
Lit  cours/M/C/travail/recoupement.md  et  sources/M/C/<clé>.md
Écrit cours/M/C/travail/passages/<PARTIE>.md"""
import re, sys, os
M, C, P = sys.argv[1:4]
T, S = f"cours/{M}/{C}/travail", f"sources/{M}/{C}"
rows, pages = [], {}
for l in open(f"{T}/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) < 5 or not re.fullmatch(r"R\d+", c[0]):
        continue
    place = c[4]
    if place.split(".")[0] != P:
        continue
    rows.append(l.rstrip())
    for key, pg in re.findall(r"(\w+):p?(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)", c[3]):
        for part in pg.split(","):
            lo, _, hi = part.partition("-")
            for k in range(int(lo), int(hi or lo) + 1):
                pages.setdefault(key, set()).add(k)
os.makedirs(f"{T}/passages", exist_ok=True)
with open(f"{T}/passages/{P}.md", "w", encoding="utf-8") as f:
    f.write(f"# Partie {P} : lignes du tableau\n\n" + "\n".join(rows) + "\n\n# Passages sources\n")
    for key in sorted(pages):
        txt = open(f"{S}/{key}.md", encoding="utf-8").read()
        blocs = dict((int(n), t) for n, t in re.findall(r"<!-- p\. (\d+) -->\n(.*?)(?=<!-- p\. \d+ -->|\Z)", txt, re.S))
        for k in sorted(pages[key]):
            f.write(f"\n## {key} p. {k}\n{blocs.get(k, '(page absente)').strip()}\n")
print(f"{len(rows)} lignes, {sum(len(v) for v in pages.values())} pages -> {T}/passages/{P}.md")
