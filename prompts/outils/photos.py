#!/usr/bin/env python3
"""Photos de texte « à recopier » : l'agent ne voit que les images et leurs deux lignes voisines, jamais les .md.
python3 photos.py MATIERE CHAPITRE voir DOSSIER            -> planches numérotées DOSSIER/photos_1.png… et texte voisin
python3 photos.py MATIERE CHAPITRE ecrire REPONSES.txt     -> remplace chaque photo par son texte
REPONSES.txt : une ligne par photo, « numéro | texte » ; « numéro | - » si l'image ne contient rien d'utile ;
« numéro | FIGURE » si c'est un vrai dessin. Les numéros de ligne des .md ne changent pas."""
import glob, os, re, sys

M, C, action, cible = sys.argv[1:5]
S = f"sources/{M}/{C}"
LIEN = re.compile(r"!\[([^\]]*à recopier[^\]]*)\]\(([^)]+)\)")
fichiers = sorted(glob.glob(f"{glob.escape(S)}/L*.md"), key=lambda f: int(re.sub(r"\D", "", os.path.basename(f)) or 0))
textes = {f: open(f, encoding="utf-8").read().split("\n") for f in fichiers}
photos = [(f, i, m.group(2)) for f in fichiers for i, l in enumerate(textes[f]) for m in LIEN.finditer(l)]

if action == "voir":
    from PIL import Image, ImageDraw
    os.makedirs(cible, exist_ok=True)
    LARG, HAUT = 1100, 1400
    planches, y, page = [], HAUT, None
    for k, (f, i, img) in enumerate(photos, 1):
        im = Image.open(f"{S}/{img}").convert("RGBA")
        fond = Image.new("RGBA", im.size, "white"); fond.alpha_composite(im); im = fond.convert("RGB")
        if im.width < 200: im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
        im.thumbnail((LARG - 80, HAUT - 40))
        if y + im.height + 16 > HAUT:
            page = Image.new("RGB", (LARG, HAUT), "white"); planches.append(page); y = 8
        d = ImageDraw.Draw(page)
        d.text((8, y + 4), str(k), fill="red", font_size=26); page.paste(im, (70, y)); y += im.height + 8
        d.line((0, y, LARG, y), fill="gray"); y += 8
        L = textes[f]
        avant = next((x for x in reversed(L[max(0, i - 6):i]) if x.strip()), "").strip()[-90:]
        apres = next((x for x in L[i + 1:i + 7] if x.strip()), "").strip()[:90]
        print(f"{k} {os.path.basename(f)[:-3]} | avant : {avant} | après : {apres}")
    for n, p in enumerate(planches, 1):
        p.crop((0, 0, LARG, y if n == len(planches) else HAUT)).save(f"{cible}/photos_{n}.png")
        print(f"PLANCHE {cible}/photos_{n}.png")
    print(f"{len(photos)} photos, {len(planches)} planches")
elif action == "ecrire":
    rep = dict(re.findall(r"^\s*(\d+)\s*\|\s*(.*?)\s*$", open(cible, encoding="utf-8").read(), re.M))
    manque = [k for k in range(1, len(photos) + 1) if str(k) not in rep]
    if manque: sys.exit(f"Rien n'est écrit. Photos sans réponse : {manque}")
    for k, (f, i, img) in enumerate(photos, 1):
        r = rep[str(k)]
        neuf = "" if r in ("", "-") else f"![Figure]({img})" if r == "FIGURE" else r
        textes[f][i] = LIEN.sub(lambda m: neuf if m.group(2) == img else m.group(0), textes[f][i])
    for f, L in textes.items():
        with open(f, "w", encoding="utf-8") as o: o.write("\n".join(L))
    print(f"{len(photos)} photos remplacées, dont {sum(r in ('', '-') for r in rep.values())} vides")
else: sys.exit(__doc__)
