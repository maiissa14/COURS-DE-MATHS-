#!/usr/bin/env python3
"""Contrôle de couverture après la lecture. Usage : python3 couverture.py MATIERE CHAPITRE
1. Chaque item des extraits (ligne « - [L1.12] … ») doit figurer dans la colonne « items » du tableau.
2. Chaque page des sources qui contient un mot-clé (Définition, Théorème, Exemple…) doit être citée
   dans la colonne « sources » d'au moins une ligne."""
import re, sys, glob, os
M, C = sys.argv[1:3]
T, S = f"cours/{M}/{C}", f"sources/{M}/{C}"
cites, items = set(), set()
for l in open(f"{T}/travail/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) >= 5 and re.fullmatch(r"R\d+", c[0]):
        for key, pg in re.findall(r"(\w+):p?(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)", c[3]):
            for part in pg.split(","):
                lo, _, hi = part.partition("-")
                cites.update((key, k) for k in range(int(lo), int(hi or lo) + 1))
        if len(c) >= 7: items.update(x.strip() for x in c[6].split(",") if x.strip())
manque = []
for f in glob.glob(f"{T}/travail/extraits/*.md"):
    for l in open(f, encoding="utf-8"):
        m = re.match(r"- \[(\w+\.\d+)\]", l)
        if m and m.group(1) not in items: manque.append(m.group(1))
mots = re.compile(r"D[ée]finition|Th[ée]or[èe]me|Proposition|Corollaire|Lemme|Exemple|M[ée]thode|Propri[ée]t[ée]", re.I)
pages = []
for f in sorted(glob.glob(f"{S}/L*.md")):
    key = os.path.basename(f)[:-3]
    txt = open(f, encoding="utf-8").read()
    for n, t in re.findall(r"<!-- p\. (\d+) -->\n(.*?)(?=<!-- p\. \d+ -->|\Z)", txt, re.S):
        if mots.search(t) and (key, int(n)) not in cites: pages.append(f"{key}:p{n}")
print("Items d'extraits absents du tableau :", " ".join(manque) or "aucun")
print("Pages à notions jamais citées :", " ".join(pages) or "aucune")
