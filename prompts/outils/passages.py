#!/usr/bin/env python3
"""Construit le fichier de travail d'une partie : ses lignes du tableau + les pages sources concernées.
Usage : python3 passages.py MATIERE CHAPITRE PARTIE [SOUS-PARTIES]
        ex. maths polynomes III        (toute la partie)
            maths polynomes III A,B    (seulement III.A et III.B, pour une très grosse partie)
Lit  cours/M/C/travail/recoupement.md  et  sources/M/C/<clé>.md
Écrit cours/M/C/travail/passages/<PARTIE>.md (ou <PARTIE>.A-B.md)"""
import re, sys, os
M, C, P = sys.argv[1:4]
SOUS = sys.argv[4].split(",") if len(sys.argv) > 4 else []
T, S = f"cours/{M}/{C}/travail", f"sources/{M}/{C}"
rows, pages = [], {}
for l in open(f"{T}/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) < 5 or not re.fullmatch(r"R\d+", c[0]):
        continue
    place = c[4]
    niveaux = place.split(".")
    if niveaux[0] != P or (SOUS and (niveaux[1:2] or [""])[0] not in SOUS):
        continue
    rows.append(l.rstrip())
    for key, pg in re.findall(r"(\w+):p?(\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)", c[3]):
        for part in pg.split(","):
            lo, _, hi = part.partition("-")
            for k in range(int(lo), int(hi or lo) + 1):
                pages.setdefault(key, set()).add(k)
nom = P + ("." + "-".join(SOUS) if SOUS else "")
os.makedirs(f"{T}/passages", exist_ok=True)
with open(f"{T}/passages/{nom}.md", "w", encoding="utf-8") as f:
    f.write(f"# Partie {nom} : lignes du tableau\n\n" + "\n".join(rows) + "\n\n# Passages sources\n")
    for key in sorted(pages):
        txt = open(f"{S}/{key}.md", encoding="utf-8").read()
        blocs = dict((int(n), t) for n, t in re.findall(r"<!-- p\. (\d+) -->\n(.*?)(?=<!-- p\. \d+ -->|\Z)", txt, re.S))
        for k in sorted(pages[key]):
            f.write(f"\n## {key} p. {k}\n{blocs.get(k, '(page absente)').strip()}\n")
taille = os.path.getsize(f"{T}/passages/{nom}.md")
print(f"{len(rows)} lignes, {sum(len(v) for v in pages.values())} pages, {taille} octets -> {T}/passages/{nom}.md")
