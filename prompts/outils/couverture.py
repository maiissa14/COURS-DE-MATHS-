#!/usr/bin/env python3
"""Contrôle du tableau après la lecture. Usage : python3 couverture.py MATIERE CHAPITRE
1. lignes du tableau mal remplies (elles seraient perdues dans les dossiers) ;
2. débuts de définition, théorème, preuve, exemple, méthode, figure… des sources qu'aucune ligne du tableau ne cite."""
import glob, os, re, sys
from commun import REFS, lignes_citees, lire, pages, references, tableau

M, C = sys.argv[1:3]
T, S = f"cours/{M}/{C}/travail", f"sources/{M}/{C}"
rows = tableau(T)
plan, partie, sous, points = lire(f"{T}/plan.md"), "", "", set()
for l in plan.splitlines():
    if m := re.match(r"([IVX]+)\. ", l): partie, sous = m.group(1), ""; points.add(partie)
    elif m := re.match(r"\s+([A-Z])\. ", l): sous = m.group(1); points.add(f"{partie}.{sous}")
    elif m := re.match(r"\s+(\d+)\. ", l): points.add(f"{partie}.{sous}.{m.group(1)}")
tailles = {os.path.basename(f)[:-3]: len(lire(f).splitlines()) for f in glob.glob(glob.escape(S) + "/L*.md")}
vus = set()
for id_, notion, nature, sources, place, decision, brute in rows:
    pb = []
    if id_ in vus: pb.append("numéro en double")
    vus.add(id_)
    if brute.strip("|").count("|") != 5: pb.append("il faut 6 cases, sans barre | à l'intérieur")
    if not REFS.fullmatch(sources): pb.append(f"sources « {sources} » (attendu : L1:l120-145,L2:l30-41)")
    for k, genre, a, b in references(sources):
        if k not in tailles: pb.append(f"source {k} inconnue")
        elif a > b or (genre == "l" and b > tailles[k]): pb.append(f"{k}:{genre}{a}-{b} hors du fichier ({tailles[k]} lignes)")
    if place not in points: pb.append(f"place « {place} » absente du plan")
    for x in pb: print(f"TABLEAU MAL REMPLI : {id_} : {x}")
refs = references(",".join(r[3] for r in rows))
MOTS = r"(D[ée]finition|Th[ée]or[èe]me|Proposition|Propri[ée]t[ée]|Corollaire|Lemme|D[ée]monstration|Preuve|Exemple|M[ée]thode|Remarque|Attention|\[FIGURE|!\[[^\]]*\]\(figures/)"
debut = re.compile(rf"^[\s#>*_\-•✖◆►]*{MOTS}|\*\*\s*{MOTS}\b", re.I)
n = 0
for cle in sorted(tailles, key=lambda k: int(re.sub(r"\D", "", k) or 0)):
    lignes = lire(f"{S}/{cle}.md").splitlines()
    pg = pages(lignes)
    cites = lignes_citees(refs, cle, pg)
    for i, l in enumerate(lignes, 1):
        if i not in cites and debut.search(l):
            n += 1
            if n <= 60: print(f"JAMAIS CITÉ : {cle}:l{i} (p. {pg[i - 1]}) {l.strip()[:80]}")
print(f"{len(rows)} notions ; {n} débuts de notion jamais cités" + (" (60 premiers affichés)" if n > 60 else ""))
