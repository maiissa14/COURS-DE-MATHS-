#!/usr/bin/env python3
"""Réunit des pages d'un PDF en miniatures numérotées, 8 par planche, pour repérer les figures sans ouvrir chaque page.
Usage : python3 planche.py FICHIER.pdf PREFIXE_SORTIE PAGES     (PAGES : « 5 », « 3-9 » ou « 3-5,9 »)
Écrit PREFIXE_SORTIE_1.png, PREFIXE_SORTIE_2.png… et affiche leurs noms."""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw

COLONNES, LIGNES, LARGEUR, HAUTEUR, TITRE = 4, 2, 490, 700, 24
pdf, prefixe, choix = sys.argv[1:4]
pages = set()
for part in choix.split(","):
    lo, _, hi = part.strip().partition("-")
    pages.update(range(int(lo), int(hi or lo) + 1))
pages = sorted(pages)
par_planche = COLONNES * LIGNES
for i in range(0, len(pages), par_planche):
    lot = pages[i:i + par_planche]
    lignes = (len(lot) + COLONNES - 1) // COLONNES
    planche = Image.new("L", (min(len(lot), COLONNES) * LARGEUR, lignes * (HAUTEUR + TITRE)), 255)
    dessin = ImageDraw.Draw(planche)
    for k, p in enumerate(lot):
        x, y = k % COLONNES * LARGEUR, k // COLONNES * (HAUTEUR + TITRE)
        with tempfile.TemporaryDirectory() as d:
            subprocess.run(["pdftoppm", "-r", "80", "-gray", "-png", "-singlefile", "-f", str(p), "-l", str(p), pdf, f"{d}/p"], check=True)
            with Image.open(f"{d}/p.png") as page:
                page.thumbnail((LARGEUR - 6, HAUTEUR - 6))
                planche.paste(page, (x + 3, y + TITRE))
        dessin.rectangle((x, y, x + LARGEUR - 1, y + HAUTEUR + TITRE - 1), outline=128)
        dessin.text((x + 8, y + 6), f"PAGE {p}", fill=0)
    nom = f"{prefixe}_{i // par_planche + 1}.png"
    planche.save(nom)
    print(f"{os.path.abspath(nom)} : pages {', '.join(map(str, lot))}")
