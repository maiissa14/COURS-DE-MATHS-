#!/usr/bin/env python3
"""Toutes les figures des sources, sur des planches numérotées. Usage : python3 figures.py MATIERE CHAPITRE DOSSIER
Écrit DOSSIER/figures_1.png… et affiche, pour chaque figure, son numéro, son nom, sa ligne et le texte voisin.
Les repères sans image « [FIGURE …] » sont listés aussi. Le lecteur répond dans travail/figures.md."""
import os, sys
from commun import figures_sources, lire
from PIL import Image, ImageDraw

M, C, D = sys.argv[1:4]
S = f"sources/{M}/{C}"
os.makedirs(D, exist_ok=True)
LARG, HAUT = 1300, 1500
planches, y, bas = [], HAUT, []
figs = figures_sources(S)
for k, (nom, cle, n) in enumerate(figs, 1):
    L = lire(f"{S}/{cle}.md").splitlines()
    avant = next((x for x in reversed(L[max(0, n - 7):n - 1]) if x.strip()), "").strip()[-100:]
    apres = next((x for x in L[n:n + 6] if x.strip()), "").strip()[:100]
    print(f"{k} | {nom} | {cle}:l{n} | avant : {avant} | après : {apres}")
    if not os.path.exists(f"{S}/figures/{nom}"): continue
    im = Image.open(f"{S}/figures/{nom}").convert("RGBA")
    fond = Image.new("RGBA", im.size, "white"); fond.alpha_composite(im); im = fond.convert("RGB")
    im.thumbnail((LARG - 90, 420))
    if y + max(im.height, 34) + 20 > HAUT:
        planches.append(Image.new("RGB", (LARG, HAUT), "white")); bas.append(0); y = 8
    d = ImageDraw.Draw(planches[-1])
    d.text((8, y), str(k), fill="red", font_size=28)
    planches[-1].paste(im, (80, y)); y += max(im.height, 34) + 8
    d.line((0, y, LARG, y), fill="gray"); y += 8; bas[-1] = y
for i, p in enumerate(planches, 1):
    p.crop((0, 0, LARG, bas[i - 1])).save(f"{D}/figures_{i}.png"); print(f"PLANCHE {D}/figures_{i}.png")
print(f"{len(figs)} figures, {len(planches)} planche(s)")
