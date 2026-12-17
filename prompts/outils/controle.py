#!/usr/bin/env python3
"""Contrôle final d'un chapitre. Usage : python3 controle.py MATIERE CHAPITRE [--compiler]
Vérifie : couverture du tableau (balises % [R12]), lignes « à faire », collisions de notations,
paquets/commandes interdits, puis (avec --compiler) XeLaTeX 2 passes et recherche des « ?? ».
Fusionne signalements/*.md en signalements.md. Écrit travail/rapport_controle.md."""
import re, sys, glob, subprocess, os
M, C = sys.argv[1:3]
T = f"cours/{M}/{C}"
rap = []
def tex(sub=("corps", "preuves", "exemples", "methodes")):
    return [f for d in sub for f in sorted(glob.glob(f"{T}/{d}/*.tex"))]
# 1. couverture
ids = {}
for l in open(f"{T}/travail/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) >= 5 and re.fullmatch(r"R\d+", c[0]):
        ids[c[0]] = c[2]
vus = set()
for f in tex():
    for m in re.finditer(r"%\s*\[(R\d+(?:\s*,\s*R\d+)*)\]", open(f, encoding="utf-8").read()):
        vus.update(x.strip() for x in m.group(1).split(","))
manq = sorted(set(ids) - vus, key=lambda s: int(s[1:]))
inc = sorted(vus - set(ids))
rap.append(f"Lignes du tableau : {len(ids)} ; traitées : {len(ids)-len(manq)} ; MANQUANTES : {' '.join(manq) or 'aucune'}")
if inc: rap.append(f"Balises inconnues : {' '.join(inc)}")
# 2. à faire / interdits
for f in tex() + [f"{T}/attendus.tex", f"{T}/main.tex"]:
    if not os.path.exists(f): continue
    t = open(f, encoding="utf-8").read()
    for n, l in enumerate(t.splitlines(), 1):
        if re.search(r"à faire|TODO|XXX", l, re.I): rap.append(f"{f}:{n} « à faire » : {l.strip()[:60]}")
        if re.search(r"lmodern|babel", l): rap.append(f"{f}:{n} paquet interdit : {l.strip()[:60]}")
        if "/corps/" in f and re.search(r"\\(newpage|clearpage|pagebreak)", l): rap.append(f"{f}:{n} saut de page interdit")
# 3. collisions de notations
rows = []
for l in open(f"{T}/travail/notations.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) >= 3 and c[0] not in ("contexte", "") and not set(c[0]) <= set("-: "):
        rows.append(c[:3])
def chevauche(a, b): return a == b or "global" in (a.lower(), b.lower())
for i, (c1, r1, n1) in enumerate(rows):
    for c2, r2, n2 in rows[i+1:]:
        if chevauche(c1, c2):
            if n1 == n2 and r1 != r2: rap.append(f"COLLISION : « {n1} » = « {r1} » ({c1}) et « {r2} » ({c2})")
            if r1 == r2 and n1 != n2: rap.append(f"DOUBLE NOTATION : « {r1} » = {n1} ({c1}) et {n2} ({c2})")
# 4. signalements
parts = sorted(glob.glob(f"{T}/travail/signalements/*.md"))
if parts:
    with open(f"{T}/signalements.md", "w", encoding="utf-8") as o:
        o.write(f"# Signalements : {C}\n\n")
        for p in parts: o.write(f"## Partie {os.path.basename(p)[:-3]}\n\n" + open(p, encoding="utf-8").read() + "\n")
    rap.append(f"signalements.md fusionné ({len(parts)} fichiers)")
# 5. compilation
if "--compiler" in sys.argv:
    for k in (1, 2):
        r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error", "main.tex"], cwd=T, capture_output=True, text=True)
        if r.returncode:
            err = [l for l in r.stdout.splitlines() if l.startswith("!")][:5]
            rap.append(f"ÉCHEC compilation passe {k} : {err}"); break
    else:
        log = open(f"{T}/main.log", encoding="utf-8", errors="ignore").read()
        rap.append(f"Références indéfinies : {len(re.findall('undefined', log))}")
        txt = subprocess.run(["pdftotext", f"{T}/main.pdf", "-"], capture_output=True, text=True).stdout
        rap.append(f"« ?? » dans le PDF : {txt.count('??')}")
        for e in glob.glob(f"{T}/main.*"):
            if not e.endswith((".tex",)): os.remove(e)   # le PDF n'est pas livré
rapport = "\n".join(rap)
open(f"{T}/travail/rapport_controle.md", "w", encoding="utf-8").write(rapport + "\n")
print(rapport)
