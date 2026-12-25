#!/usr/bin/env python3
"""Contrôle du tableau après la lecture. Usage : python3 couverture.py MATIERE CHAPITRE
1. lignes du tableau mal remplies (elles seraient perdues dans les dossiers) ;
2. zones de cadres.md mal écrites ;
3. débuts de définition, théorème, preuve, exemple, méthode, figure… des sources qu'aucune ligne du tableau ne cite ;
4. autres passages d'au moins SEUIL caractères jamais cités."""
import glob, os, re, sys
from commun import ELEMENT, REFS, cases, ecartes, extraits, figures_lues, figures_sources, lignes_citees, lire, pages, perdus, references, sources_ecartees, tableau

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
    if inconnus := [e for e in ELEMENT.findall(sources)]: pb.append(f"éléments absents des listes ou aux lignes mal écrites : {', '.join(inconnus)}")
    elif not REFS.fullmatch(sources): pb.append(f"sources « {sources} » (attendu : L1:l120-145,L2:l30-41)")
    for k, genre, a, b in references(sources):
        if k not in tailles: pb.append(f"source {k} inconnue")
        elif a > b or (genre == "l" and b > tailles[k]): pb.append(f"{k}:{genre}{a}-{b} hors du fichier ({tailles[k]} lignes)")
    if place not in points: pb.append(f"place « {place} » absente du plan")
    for x in pb: print(f"TABLEAU MAL REMPLI : {id_} : {x}")
for l in lire(f"{T}/cadres.md").splitlines():
    c = cases(l)
    if not l.lstrip().startswith("|") or c[0] in ("zone", "") or set(c[0]) <= set("-: "): continue
    if len(c) != 2 or not REFS.fullmatch(c[0]) or any(k not in tailles or a > b or (g == "l" and b > tailles[k]) for k, g, a, b in references(c[0])):
        print(f"CADRE MAL ÉCRIT : {l.strip()[:90]} (attendu : | L6:l300-600 | E est de dimension finie |)")
lues, ids = figures_lues(T), {r[0]: r for r in rows}
for nom, cle, n in figures_sources(S):
    if nom not in lues: print(f"FIGURE OUBLIÉE : {nom} ({cle}:l{n}) absente de figures.md")
    elif lues[nom][0] == "FIGURE" and not (lues[nom][2] and all(r in ids for r in lues[nom][2])): print(f"FIGURE SANS NOTION : {nom} (donner le Rn du tableau)")
SEUIL = 300
ext, dehors = extraits(T), ecartes(T)
for k, (nature, titre, ref, brute) in ext.items():
    if not ref: print(f"LISTE MAL REMPLIE : {brute[:100]} (attendu : | L1.12 | définition | intitulé | l88-95 |)")
    elif any(a > b or b > tailles.get(c, 0) for c, _, a, b in references(ref)): print(f"LISTE MAL REMPLIE : {k} : lignes hors du fichier")
for cle in tailles:
    if ext and cle not in sources_ecartees(T) and not any(k.split(".")[0] == cle for k in ext) and lire(f"{S}/{cle}.md").strip(): print(f"SOURCE SANS LISTE : {cle}")
for k, v in perdus(T): print(f"ÉLÉMENT PERDU : {k} ({v[0]}) {v[1][:80]} : ni dans le tableau, ni écarté")
refs = references(",".join([r[3] for r in rows] + [ext[k][2] for k in dehors if k in ext]))
MOTS = r"(D[ée]finition|Th[ée]or[èe]me|Proposition|Propri[ée]t[ée]|Corollaire|Lemme|D[ée]monstration|Preuve|Exemple|M[ée]thode|Remarque|Attention|\[FIGURE|!\[[^\]]*\]\(figures/)"
debut = re.compile(rf"^[\s#>*_\-•✖◆►]*{MOTS}|\*\*\s*{MOTS}\b", re.I)
n, blocs = 0, []
for cle in sorted(tailles, key=lambda k: int(re.sub(r"\D", "", k) or 0)):
    lignes = lire(f"{S}/{cle}.md").splitlines()
    pg = pages(lignes)
    if cle in sources_ecartees(T): continue
    cites = lignes_citees(refs, cle, pg)
    for i, l in enumerate(lignes, 1):
        if i not in cites and debut.search(l):
            n += 1
            if n <= 60: print(f"JAMAIS CITÉ : {cle}:l{i} (p. {pg[i - 1]}) {l.strip()[:80]}")
    trou = []
    for i, l in enumerate(lignes + [None], 1):
        if l is not None and i not in cites:
            trou.append((i, l)); continue
        utile = [(j, x) for j, x in trou if x.strip() and not x.startswith("<!-- p.")]
        taille = sum(len(x.strip()) for _, x in utile)
        if taille >= SEUIL and not any(debut.search(x) for _, x in utile):
            blocs.append((taille, f"PASSAGE JAMAIS CITÉ : {cle}:l{utile[0][0]}-{utile[-1][0]} (p. {pg[utile[0][0] - 1]}, {taille} caractères) {utile[0][1].strip()[:70]}"))
        trou = []
for _, x in sorted(blocs, key=lambda b: -b[0])[:40]: print(x)
print(f"{len(blocs)} autres passages jamais cités" + (" (40 plus longs affichés)" if len(blocs) > 40 else ""))
if ext: print(f"{len(ext)} éléments listés ; {len(perdus(T))} perdus ; {len(dehors & set(ext))} écartés")
print(f"{len(rows)} notions ; {n} débuts de notion jamais cités" + (" (60 premiers affichés)" if n > 60 else ""))
