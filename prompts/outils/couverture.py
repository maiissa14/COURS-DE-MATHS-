#!/usr/bin/env python3
"""Contrôle de couverture après la lecture. Usage : python3 couverture.py MATIERE CHAPITRE
Chaque page des sources qui contient un mot-clé (Définition, Théorème, Exemple…) doit être citée
   dans la colonne « sources » d'au moins une ligne.
Signale aussi les lignes du tableau mal remplies (place hors du plan, pages mal écrites), que passages.py oublierait."""
import re, sys, glob, os
M, C = sys.argv[1:3]
T, S = f"cours/{M}/{C}", f"sources/{M}/{C}"
cites, mal = set(), []
parties = set(re.findall(r"^([IVX]+)\. ", open(f"{T}/travail/plan.md", encoding="utf-8").read(), re.M))
PAGE = r"\d+(?:-\d+|@\d+-\d+(?:\+\d+-\d+)*)?"  # @ = lignes utiles du .md (voir passages.py)
REF = rf"\w+:p?{PAGE}(?:,{PAGE})*"
for l in open(f"{T}/travail/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if re.fullmatch(r"R\d+", c[0]) and len(c) < 6: mal.append(f"{c[0]} : colonnes manquantes")
    if len(c) >= 5 and re.fullmatch(r"R\d+", c[0]):
        if not re.fullmatch(rf"{REF}(?:\s*,\s*{REF})*", c[3]): mal.append(f"{c[0]} : sources « {c[3]} » (attendu : L1:p2,5 ou L1:p2-5,L2:p3)")
        if c[4].split(".")[0] not in parties: mal.append(f"{c[0]} : place « {c[4]} » (attendu : un point du plan, ex. III.B.2)")
        for key, pg in re.findall(rf"(\w+):p?({PAGE}(?:,{PAGE})*)", c[3]):
            for part in pg.split(","):
                lo, _, hi = part.partition("@")[0].partition("-")
                cites.update((key, k) for k in range(int(lo), int(hi or lo) + 1))
mots = re.compile(r"D[ée]finition|Th[ée]or[èe]me|Proposition|Corollaire|Lemme|Exemple|M[ée]thode|Propri[ée]t[ée]", re.I)
pages = []
for f in sorted(glob.glob(f"{S}/L*.md")):
    key = os.path.basename(f)[:-3]
    txt = open(f, encoding="utf-8").read()
    for n, t in re.findall(r"<!-- p\. (\d+) -->\n(.*?)(?=<!-- p\. \d+ -->|\Z)", txt, re.S):
        if mots.search(t) and (key, int(n)) not in cites: pages.append(f"{key}:p{n}")
for x in mal: print("TABLEAU MAL REMPLI :", x)
print("Pages à notions jamais citées :", " ".join(pages) or "aucune")
