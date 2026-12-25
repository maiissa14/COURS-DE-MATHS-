#!/usr/bin/env python3
"""Range les sources déposées à plat. Usage : python3 ranger_sources.py MATIERE CHAPITRE
Déplace les images de sources/M/C/ vers sources/M/C/figures/ (les liens « figures/… » des .md marchent alors),
puis liste : les images introuvables, les photos à recopier et les passages [ILLISIBLE]."""
import re, sys, glob, os, subprocess
M, C = sys.argv[1:3]
S = f"sources/{M}/{C}"
os.makedirs(f"{S}/figures", exist_ok=True)
n, conflits = 0, []
for f in sorted(os.listdir(S)):
    if not f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")): continue
    a, b = f"{S}/{f}", f"{S}/figures/{f}"
    if os.path.exists(b):
        with open(a, "rb") as x, open(b, "rb") as y:
            if x.read() != y.read():  # même nom, autre image : on ne remplace rien sans le dire
                conflits.append(f"{f} : une autre image porte déjà ce nom dans figures/"); continue
    if subprocess.run(["git", "mv", "-f", a, b], capture_output=True).returncode: os.replace(a, b)  # pas encore suivi par git
    n += 1
print(f"{n} image(s) rangée(s) dans figures/")
manque, photos, illisibles = [], [], []
for p in sorted(glob.glob(f"{S}/*.md")):
    if os.path.basename(p) == "fichiers.md": continue
    page = "?"
    for i, l in enumerate(open(p, encoding="utf-8").read().splitlines(), 1):
        m = re.match(r"<!-- p\. (\d+) -->", l)
        if m: page = m.group(1)
        lieu = f"{os.path.basename(p)}:{i} (p. {page})"
        if "[ILLISIBLE]" in l: illisibles.append(lieu)
        for legende, cible in re.findall(r"!\[([^\]]*)\]\(([^)]+)\)", l):
            if not os.path.exists(f"{S}/{cible}"): manque.append(f"{lieu} : {cible}")
            elif "à recopier" in legende: photos.append(f"{lieu} : {S}/{cible}")
for titre, liste in (("IMAGES EN CONFLIT", conflits), ("IMAGES INTROUVABLES", manque), ("PHOTOS À RECOPIER", photos), ("ILLISIBLE", illisibles)):
    print(f"{titre} : {len(liste)}")
    for x in liste: print("  " + x)
