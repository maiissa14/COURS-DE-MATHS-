#!/usr/bin/env python3
"""Crée latex/main.tex et les fichiers \\input vides d'un chapitre (dans cours/M/C/latex/) à partir du style de référence.
Usage : python3 squelette.py MATIERE CHAPITRE "Titre du chapitre" NIVEAU (1, 2 ou 1/2) [MODELE_main.tex]
Les parties sont lues dans cours/M/C/travail/plan.md (lignes « I. Titre » en début de ligne).
Modèle par défaut : prompts/outils/modele_main.tex (style de référence)."""
import re, sys, os
M, C, titre, niv = sys.argv[1:5]
modele = sys.argv[5] if len(sys.argv) > 5 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "modele_main.tex")
T = f"cours/{M}/{C}"
L = f"{T}/latex"
src = open(modele, encoding="utf-8").read()
pre = src.split(r"\begin{document}")[0]
parts = [m.group(1) for m in re.finditer(r"^([IVX]+)\. ", open(f"{T}/travail/plan.md", encoding="utf-8").read(), re.M)]
mat = {"maths": "Mathématiques"}.get(M.lower(), M.capitalize())
pre = pre.replace("Polynômes", titre).replace("Mathématiques", mat)
corps = src.split(r"\begin{document}")[1]
deb = corps.split("% ---------- Corps du cours")[0].replace("Polynômes", titre).replace("Mathématiques", mat)
if niv not in ("1", "2", "1/2"):
    sys.exit("NIVEAU doit valoir 1 (PTSI), 2 (PT) ou 1/2")
deb = re.sub(r"Niveau\s*:?\s*[\d/]+", lambda _: f"Niveau {niv}", deb)
out = pre + "\\begin{document}" + deb + "% ---------- Corps du cours ----------\n"
for i, p in enumerate(parts):
    out += ("\\clearpage\n" if i else "") + f"\\input{{corps/{p}}}\n"
for lettre, nom, d in (("A", "Démonstrations complètes", "preuves"), ("B", "Exemples corrigés", "exemples"), ("C", "Méthodes", "methodes")):
    out += f"\\clearpage\n\\section*{{Annexe {lettre} : {nom}}}\n\\addcontentsline{{toc}}{{section}}{{Annexe {lettre} : {nom}}}\n"
    out += "".join(f"\\input{{{d}/{p}}}\n" for p in parts)
out += "\\end{document}\n"
os.makedirs(L, exist_ok=True)
open(f"{L}/main.tex", "w", encoding="utf-8").write(out)
for d in ("corps", "preuves", "exemples", "methodes"):
    os.makedirs(f"{L}/{d}", exist_ok=True)
    for p in parts:
        f = f"{L}/{d}/{p}.tex"
        if not os.path.exists(f):
            open(f, "w").write("")
if not os.path.exists(f"{L}/attendus.tex"):
    open(f"{L}/attendus.tex", "w").write("")
open(f"{L}/.gitignore", "w").write("*.aux\n*.toc\n*.out\n*.log\n*.pdf\n*.synctex.gz\n")
os.makedirs(f"{T}/travail", exist_ok=True)
open(f"{T}/travail/.gitignore", "w").write("test_*\n")
print("parties :", " ".join(parts))
