#!/usr/bin/env python3
"""Convertit un PDF en .md avec marqueurs de page et liste les pages douteuses.
Usage : python3 convertir_pdf.py FICHIER.pdf SORTIE.md [pages]   (pages : « 5 », « 3-9 » ou « 3-5,9 »)
Produit SORTIE.md (<!-- p. N --> avant chaque page, N = numéro de page du PDF)
et SORTIE.douteuses.txt (une ligne par page à relire en image : N raison).
OCR local (tesseract, français) seulement pour les pages sans texte, si tesseract est installé."""
import re, shutil, subprocess, sys, tempfile, os

def run(cmd, strict=True):
    """Sortie de la commande. strict : arrêt avec un message clair si elle échoue (sinon, texte vide)."""
    try:
        r = subprocess.run(cmd, capture_output=True, text=True)
    except FileNotFoundError:
        sys.exit(f"Commande introuvable : {cmd[0]}")
    if r.returncode != 0:
        if strict:
            sys.exit(f"Échec de la commande {' '.join(cmd)} : {r.stderr.strip() or 'erreur inconnue'}")
        return ""
    return r.stdout

pdf, out = sys.argv[1], sys.argv[2]
info = run(["pdfinfo", pdf])
n = int(re.search(r"Pages:\s+(\d+)", info).group(1))
pages = list(range(1, n + 1))
if len(sys.argv) > 3:
    choix = set()
    for part in sys.argv[3].split(","):
        lo, _, hi = part.strip().partition("-")
        choix.update(range(int(lo), int(hi or lo) + 1))
    pages = sorted(choix)
    if not pages or pages[0] < 1 or pages[-1] > n:
        sys.exit(f"Pages demandées hors du PDF (1 à {n}) : {sys.argv[3]}")
tess = shutil.which("tesseract")
bad = re.compile(r"[€®¢§¥£]|\(cid:")
md, flags = [], []
for p in pages:
    txt = run(["pdftotext", "-layout", "-f", str(p), "-l", str(p), pdf, "-"]).strip()
    raison = None
    if len(txt) < 150:
        if tess:
            with tempfile.TemporaryDirectory() as d:
                subprocess.run(["pdftoppm", "-r", "200", "-png", "-f", str(p), "-l", str(p), pdf, d + "/x"])
                png = [f for f in os.listdir(d) if f.endswith(".png")]
                if png:
                    txt = run(["tesseract", os.path.join(d, png[0]), "-", "-l", "fra"], strict=False).strip()  # échec OCR : page déjà signalée douteuse
            raison = "page sans texte (OCR local, formules à vérifier)"
        else:
            raison = "page sans texte (image) et pas d'OCR installé"
    elif len(bad.findall(txt)) > 0.01 * len(txt):
        raison = "texte abîmé (symboles parasites)"
    elif len(re.findall(r"\?", txt)) > 0.02 * len(txt):
        raison = "nombreux « ? » (formules mal lues)"
    if raison:
        flags.append((p, raison))
    md.append(f"<!-- p. {p} -->\n{txt}\n")
open(out, "w", encoding="utf-8").write("\n".join(md))
open(re.sub(r"\.md$", "", out) + ".douteuses.txt", "w").write("".join(f"{p} {r}\n" for p, r in flags))
print(f"{pdf}: {len(pages)} pages, {len(flags)} douteuses")
