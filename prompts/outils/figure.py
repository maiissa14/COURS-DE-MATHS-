#!/usr/bin/env python3
"""Découpe des figures dans un PDF, puis les réunit sur une planche pour vérifier le cadrage d'un seul coup d'œil.
Usage : python3 figure.py FICHIER.pdf DOSSIER_FIGURES CLE PLANCHE.png PAGE:GAUCHE,HAUT,DROITE,BAS [...]
Les quatre nombres sont des pourcentages de la page (0 à 100, depuis le coin en haut à gauche).
Exemple : python3 figure.py cours.pdf sources/maths/C/figures L1 /tmp/verif.png 4:10,22.5,60,41 4:55,50,95,70
Écrit DOSSIER/L1_p4_1.png, L1_p4_2.png… (même commande relancée = fichiers remplacés)."""
import collections, os, re, subprocess, sys, tempfile
from PIL import Image, ImageChops, ImageDraw

if len(sys.argv) < 6: sys.exit(__doc__)
pdf, dossier, cle, planche, *cadres = sys.argv[1:]
os.makedirs(dossier, exist_ok=True)
rang, faites, images = collections.Counter(), [], {}
with tempfile.TemporaryDirectory() as d:
    for c in cadres:
        m = re.fullmatch(r"(\d+):([\d.]+),([\d.]+),([\d.]+),([\d.]+)", c)
        if not m: sys.exit(f"Cadre incorrect : {c}")
        p = int(m.group(1))
        x1, y1, x2, y2 = (float(v) for v in m.groups()[1:])
        if not (0 <= x1 < x2 <= 100 and 0 <= y1 < y2 <= 100): sys.exit(f"Pourcentages incorrects : {c}")
        if p not in images:
            subprocess.run(["pdftoppm", "-r", "220", "-png", "-singlefile", "-f", str(p), "-l", str(p), pdf, f"{d}/{p}"], check=True)
            images[p] = Image.open(f"{d}/{p}.png").convert("RGB")
        w, h = images[p].size
        im = images[p].crop((int(x1 * w / 100), int(y1 * h / 100), int(x2 * w / 100), int(y2 * h / 100)))
        blanc = ImageChops.difference(im, Image.new("RGB", im.size, "white")).convert("L").point(lambda v: 255 if v > 24 else 0).getbbox()
        if blanc:  # retire les marges blanches, garde un filet
            im = im.crop((max(0, blanc[0] - 12), max(0, blanc[1] - 12), min(im.width, blanc[2] + 12), min(im.height, blanc[3] + 12)))
        rang[p] += 1
        nom = f"{cle}_p{p}_{rang[p]}.png"
        im.convert("P", palette=Image.Palette.ADAPTIVE, colors=64).save(f"{dossier}/{nom}", optimize=True)
        faites.append((nom, im))
COL, L, H = 3, 420, 330
v = Image.new("RGB", (COL * L, -(-len(faites) // COL) * H), "white")
t = ImageDraw.Draw(v)
for k, (nom, im) in enumerate(faites):
    x, y = k % COL * L, k // COL * H
    im = im.copy(); im.thumbnail((L - 16, H - 36))
    v.paste(im, (x + 8, y + 28)); t.text((x + 8, y + 8), nom, fill="black"); t.rectangle((x, y, x + L - 1, y + H - 1), outline="gray")
    print(f"![Figure](figures/{nom})")
v.save(planche)
