#!/usr/bin/env python3
"""Convertit un PDF en .md avec marqueurs de page et liste les pages douteuses.
Usage : python3 convertir_pdf.py FICHIER.pdf SORTIE.md [a-b]
Produit SORTIE.md (<!-- p. N --> avant chaque page, N = numéro de page du PDF)
et SORTIE.douteuses.txt (une ligne par page à relire en image : N raison).
OCR local (tesseract, français) seulement pour les pages sans texte, si tesseract est installé."""
import re, shutil, subprocess, sys, tempfile, os

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stdout

pdf, out = sys.argv[1], sys.argv[2]
info = run(["pdfinfo", pdf])
n = int(re.search(r"Pages:\s+(\d+)", info).group(1))
a, b = 1, n
if len(sys.argv) > 3:
    a, b = map(int, sys.argv[3].split("-"))
tess = shutil.which("tesseract")
bad = re.compile(r"[€®¢§¥£]|\(cid:")
md, flags = [], []
for p in range(a, b + 1):
    txt = run(["pdftotext", "-layout", "-f", str(p), "-l", str(p), pdf, "-"]).strip()
    raison = None
    if len(txt) < 150:
        if tess:
            with tempfile.TemporaryDirectory() as d:
                subprocess.run(["pdftoppm", "-r", "200", "-png", "-f", str(p), "-l", str(p), pdf, d + "/x"])
                png = [f for f in os.listdir(d) if f.endswith(".png")]
                if png:
                    txt = run(["tesseract", os.path.join(d, png[0]), "-", "-l", "fra"]).strip()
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
print(f"{pdf}: {b-a+1} pages, {len(flags)} douteuses")
