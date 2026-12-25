#!/usr/bin/env python3
"""Contrôle final d'un chapitre. Usage : python3 controle.py MATIERE CHAPITRE [--compiler]
Vérifie : couverture du tableau (balises % [R12]), lignes « à faire », collisions de notations,
paquets/commandes interdits, puis (avec --compiler) XeLaTeX 3 passes (dossier vide) et recherche des « ?? ».
Fusionne travail/signalements/*.md en travail/signalements.md. Écrit travail/rapport_controle.md.
Compile depuis cours/M/C/latex/ (le cours seul) ; tout le reste est dans cours/M/C/travail/."""
import re, sys, glob, subprocess, os
M, C = sys.argv[1:3]
T = f"cours/{M}/{C}"
L, W = f"{T}/latex", f"{T}/travail"
rap = []
def tex(sub=("corps", "preuves", "exemples", "methodes")):
    return [f for d in sub for f in sorted(glob.glob(f"{L}/{d}/*.tex"))]
# 1. couverture
ids, hp = {}, []
for l in open(f"{W}/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) >= 5 and re.fullmatch(r"R\d+", c[0]):
        ids[c[0]] = c[4]  # place dans le plan, ex. III.B.2
        if len(c) >= 6 and re.search(r"\bHP\b", c[5]): hp.append(c[0])
vus = set()
for f in tex():
    for m in re.finditer(r"%\s*\[(R\d+(?:\s*,\s*R\d+)*)\]", open(f, encoding="utf-8").read()):
        vus.update(x.strip() for x in m.group(1).split(","))
manq = sorted(set(ids) - vus, key=lambda s: int(s[1:]))
inc = sorted(vus - set(ids))
if manq and len(manq) == len(ids): txt_manq = "toutes (rien n'est encore rédigé)"
else: txt_manq = ", ".join(f"{i} ({ids[i]})" for i in manq) or "aucune"
rap.append(f"Lignes du tableau : {len(ids)} ; traitées : {len(ids)-len(manq)} ; MANQUANTES : {txt_manq}")
if manq and len(manq) < len(ids): rap.append("Parties à relancer : " + ", ".join(dict.fromkeys(ids[i].split(".")[0] for i in manq)))
rap.append(f"Notions hors programme : {len(hp)}")
if inc: rap.append(f"Balises inconnues : {' '.join(inc)}")
# 2. à faire / interdits
for f in tex() + [f"{L}/attendus.tex", f"{L}/main.tex"]:
    if not os.path.exists(f): continue
    t = open(f, encoding="utf-8").read()
    for n, l in enumerate(t.splitlines(), 1):
        if re.search(r"à faire|TODO|XXX", l, re.I): rap.append(f"{f}:{n} « à faire » : {l.strip()[:60]}")
        if re.search(r"lmodern|babel", l): rap.append(f"{f}:{n} paquet interdit : {l.strip()[:60]}")
        if "/corps/" in f and re.search(r"\\(newpage|clearpage|pagebreak)", l): rap.append(f"{f}:{n} saut de page interdit")
# 3. collisions de notations
rows = []
for l in open(f"{W}/notations.md", encoding="utf-8"):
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
parts = sorted(glob.glob(f"{W}/signalements/*.md"))
textes = [(os.path.basename(p)[:-3], open(p, encoding="utf-8").read()) for p in parts]
textes = [(nom, t) for nom, t in textes if t.strip()]
with open(f"{W}/signalements.md", "w", encoding="utf-8") as o:  # toujours recréé : jamais absent ni périmé
    o.write(f"# Signalements : {C}\n\n")
    for nom, t in textes: o.write(f"## Partie {nom}\n\n{t}\n")
    if not textes: o.write("Aucun signalement.\n")
rap.append(f"signalements.md recréé ({len(textes)} fichiers)" if textes else "signalements.md recréé : aucun signalement")
# 4b. fichiers auxiliaires interdits, balises équilibrées, formules dans les titres
for e in sorted(set(glob.glob(f"{L}/main.*") + glob.glob(f"{L}/**/*.aux", recursive=True))):
    if not e.endswith(".tex"): rap.append(f"FICHIER AUXILIAIRE À RETIRER DU DÉPÔT : {e}")
for f in tex() + [f"{L}/attendus.tex"]:
    if not os.path.exists(f): continue
    t = re.sub(r"(?<!\\)%.*", "", open(f, encoding="utf-8").read())
    pile = []  # environnements ouverts : (nom, ligne) ; seule la première erreur du fichier est signalée
    for m in re.finditer(r"\\(begin|end)\{(\w+\*?)\}", t):
        n = t.count("\n", 0, m.start()) + 1
        if m.group(1) == "begin": pile.append((m.group(2), n))
        elif pile and pile[-1][0] == m.group(2): pile.pop()
        else:
            attendu = f"« {pile[-1][0]} » ouvert ligne {pile[-1][1]} n'est pas fermé" if pile else "aucun environnement ouvert"
            rap.append(f"{f}:{n} \\end{{{m.group(2)}}} mal placé : {attendu}"); pile = []; break
    if pile: rap.append(f"{f}:{pile[-1][1]} \\begin{{{pile[-1][0]}}} jamais fermé dans ce fichier")
    for m in re.finditer(r"\\(?:begin\{(?:defn|thm|prop|propriete|corol|lemme|methode|encadre|programme)\}|section\*?|subsection\*?|subsubsection\*?|caption)\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}", t):
        if "$" in m.group(1) and "texorpdfstring" not in m.group(1) and "\\protect" not in m.group(1):
            rap.append(f"{f} : formule dans un titre sans \\texorpdfstring : {m.group(1)[:50]}")
# 4c. figures : copiées à côté du cours, pour que latex/ se suffise
fig = set()
for f in tex() + [f"{L}/attendus.tex"]:
    if os.path.exists(f):
        fig.update(re.findall(r"\\includegraphics(?:\[[^\]]*\])?\{(figures/[^}]+)\}", re.sub(r"(?<!\\)%.*", "", open(f, encoding="utf-8").read())))
perdues = []
for x in sorted(fig):
    src = f"sources/{M}/{C}/{x}"
    if os.path.exists(src):
        os.makedirs(f"{L}/figures", exist_ok=True)
        open(f"{L}/{x}", "wb").write(open(src, "rb").read())
    elif not os.path.exists(f"{L}/{x}"): perdues.append(x)
if fig: rap.append(f"Figures : {len(fig)} ; INTROUVABLES : {', '.join(perdues) or 'aucune'}")
# 5. compilation propre : dossier vide, 3 passes, seules les lignes d'erreur sont lues
if "--compiler" in sys.argv and not __import__("shutil").which("xelatex"):
    rap.append("xelatex introuvable : compilation non faite")
elif "--compiler" in sys.argv:
    import tempfile, shutil
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, "c"); shutil.copytree(L, w, ignore=shutil.ignore_patterns("main.aux", "main.toc", "main.out", "main.log", "main.pdf"))
        bad = re.compile(r"^! |:\d+: |Too deeply nested|Runaway|Emergency stop|Undefined control|LaTeX Error", re.M)
        for k in (1, 2, 3):
            r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error", "-file-line-error", "main.tex"], cwd=w, capture_output=True, text=True)
            err = [l[:160] for l in r.stdout.splitlines() if bad.search(l)][:6]
            if r.returncode or err:
                rap.append(f"ÉCHEC compilation passe {k} (livrable refusé) : " + " || ".join(err)); break
        else:
            log = open(f"{w}/main.log", encoding="utf-8", errors="ignore").read()
            n = len(re.findall(r"undefined references|Reference .* undefined|Citation .* undefined", log, re.I))
            rap.append(f"Références indéfinies : {n}")
            txt = subprocess.run(["pdftotext", f"{w}/main.pdf", "-"], capture_output=True, text=True).stdout
            rap.append(f"« ?? » dans le PDF : {txt.count('??')}")
            rap.append("Compilation 3 passes : OK")
import datetime  # la date change à chaque contrôle : GitHub refabrique alors le PDF
rap.append(f"Contrôle du {datetime.datetime.now():%Y-%m-%d %H:%M:%S}")
rapport = "\n".join(rap)
open(f"{W}/rapport_controle.md", "w", encoding="utf-8").write(rapport + "\n")
print(rapport)
