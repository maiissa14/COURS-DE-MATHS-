#!/usr/bin/env python3
"""Construit le dossier de travail d'une partie : tout ce que le rédacteur doit lire, et rien d'autre.
Usage : python3 passages.py MATIERE CHAPITRE [PARTIE [R12,R15]]   (sans PARTIE : toutes les parties du plan)
Avec des notions : petit dossier de relance, passages/<PARTIE>_relance.md, limité à ces notions.
Lit   cours/M/C/travail/ (recoupement, plan, cadres, notations, decisions, signalements) et sources/M/C/<clé>.md
Écrit cours/M/C/travail/passages/<PARTIE>.md"""
import os, re, sys
from commun import cases, figures_lues, lignes_citees, lire, pages, references, signalements, tableau

MARGE = 8  # lignes ajoutées avant et après un extrait, pour le contexte
TROU = 2 * MARGE + 1  # écart sous lequel deux extraits sont réunis (jamais une ligne en double)
M, C = sys.argv[1:3]
T, S = f"cours/{M}/{C}/travail", f"sources/{M}/{C}"
plan = lire(f"{T}/plan.md")
parties = re.findall(r"^([IVX]+)\. ", plan, re.M)
choix = [sys.argv[3]] if len(sys.argv) > 3 else parties
if not parties or any(p not in parties for p in choix):
    sys.exit(f"Partie inconnue. Parties du plan : {' '.join(parties) or 'aucune'}")
rows = tableau(T)
seules = set(re.findall(r"R\d+", sys.argv[4])) if len(sys.argv) > 4 else set()
if seules - {r[0] for r in rows if r[4].split(".")[0] == choix[0]}:
    sys.exit(f"Notions absentes de la partie {choix[0]}")
os.makedirs(f"{T}/passages", exist_ok=True)


def morceau_plan(P):
    out, dedans = [], False
    for l in plan.splitlines():
        m = re.match(r"([IVX]+)\. ", l)
        if m:
            dedans = m.group(1) == P
        if m or dedans:
            out.append(l)
    return "\n".join(l for l in out if l.strip())


def concerne(portee, P):
    """« global », « toutes », « III », « III.B, IV »… concerne-t-il la partie P ?"""
    return not portee or re.search(r"global|tou[ts]", portee, re.I) or P in re.findall(r"\b[IVX]+\b", portee)


def filtre(texte, garde):
    """Garde le texte libre, les en-têtes et les lignes de tableau acceptées."""
    out, precedent = [], False
    for l in texte.splitlines():
        t = l.lstrip().startswith("|")
        if not t or not precedent or set(l) <= set("|-: ") or garde(cases(l)):
            out.append(l)
        precedent = t
    return "\n".join(out).strip()


def cadres(refs):
    """Lignes de cadres.md dont la zone recoupe les extraits de la partie."""
    out = []
    for l in lire(f"{T}/cadres.md").splitlines():
        c = cases(l)
        zone = references(c[0]) if l.lstrip().startswith("|") else []
        for cle in {z[0] for z in zone}:
            pg = pages(lire(f"{S}/{cle}.md").splitlines())
            if lignes_citees(zone, cle, pg) & lignes_citees(refs, cle, pg):
                out.append("| " + " | ".join(c) + " |")
                break
    return "| zone | cadre |\n|---|---|\n" + "\n".join(out) if out else ""


def ailleurs(P):
    """Énoncés des autres parties : numéro et nom court, pour les renvois."""
    noms = [f"{r[0]} {r[1][:60].strip()}" for r in rows
            if r[4].split(".")[0] != P and re.match(r"th[ée]or|prop|corol|lemme", r[2], re.I)]
    return "\n".join(noms)


def extraits(P, refs, avec_pages):
    out, total = [], 0
    cles = sorted({r[0] for r in refs}, key=lambda k: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", k)])
    for cle in cles:
        lignes = lire(f"{S}/{cle}.md").splitlines()
        if not lignes:
            out.append(f"\n## {cle} : FICHIER ABSENT\n")
            continue
        pg = pages(lignes)
        cites = lignes_citees(refs, cle, pg)
        if not cites:
            out.append(f"\n## {cle} : référence hors du fichier\n")
        blocs = []
        for n in sorted(cites):
            if blocs and n - blocs[-1][1] <= TROU:
                blocs[-1][1] = n
            else:
                blocs.append([n, n])
        for a, b in blocs:
            a, b = max(1, a - MARGE), min(len(lignes), b + MARGE)
            avec_pages.update((cle, p) for p in pg[a - 1:b])
            decor = [n for n, v in figures_lues(T).items() if v[0] == "DECOR"]
            bloc = [l for l in lignes[a - 1:b] if not any(f"figures/{n})" in l for n in decor)]
            corps = re.sub(r"\n\s*\n\s*(\n\s*)+", "\n\n", "\n".join(bloc)).strip("\n")
            total += len(corps)
            out.append(f"\n## {cle} p. {pg[a - 1] or 1}, lignes {a}-{b}\n{corps}\n")
    return "".join(out), total


signales = [(nom, x) for nom in sorted(os.listdir(f"{T}/signalements")) if nom.startswith(("conversion", "lecteur"))
            for x in signalements(lire(f"{T}/signalements/{nom}"))] if os.path.isdir(f"{T}/signalements") else []
for P in choix:
    miennes = [r for r in rows if r[4].split(".")[0] == P and (not seules or r[0] in seules)]
    nom_dossier = f"{P}_relance" if seules else P
    ids = {r[0] for r in miennes}
    vues = set()
    refs = references(",".join(r[3] for r in miennes))
    texte, total = extraits(P, refs, vues)
    connues = []
    for nom, (genre, c) in signales:
        if genre == "ERREUR" and c and set(re.findall(r"R\d+", c[0])) & ids and nom.startswith("lecteur"):
            connues.append(f"{genre} | " + " | ".join(c))
        elif genre == "SOURCE" and c and any((k, p) in vues for k, p in ((k, int(p)) for k, p in re.findall(r"(L\d+)\s*p\.?\s*(\d+)", c[0]))):
            connues.append(f"{genre} | " + " | ".join(c))
    doc = [f"# Dossier de la partie {P}", "## Plan", morceau_plan(P),
           "## Notations", filtre(lire(f"{T}/notations.md"), lambda c: concerne(c[0], P)),
           "## Décisions", filtre(lire(f"{T}/decisions.md"), lambda c: len(c) < 3 or bool(set(re.findall(r"R\d+", c[2])) & ids) or concerne(c[1], P))]
    if figs := [f"| {n} | {v[1]} | {', '.join(v[2])} |" for n, v in figures_lues(T).items() if v[0] == "FIGURE" and set(v[2]) & ids]:
        doc += ["## Figures à insérer dans cette partie (toutes)", "| image | ce qu'elle montre | notion |\n|---|---|---|\n" + "\n".join(figs)]
    if P == parties[0] and not seules:
        doc += ["## Programme officiel (pour latex/attendus.tex)", lire(f"{T}/programme_chapitre.md").split("# Autres mentions")[0].strip()]
    if c := cadres(refs):
        doc += ["## Cadre des sources (hypothèses valables dans toute la zone)", c]
    if not seules and (a := ailleurs(P)):
        doc += ["## Énoncés des autres parties (pour les renvois)", a]
    if connues:
        doc += ["## Erreurs des sources déjà repérées", "\n".join(connues)]
    doc += ["## Lignes du tableau", "| id | notion | nature | sources | place | décision |\n|---|---|---|---|---|---|\n" + "\n".join("| " + " | ".join(r[:6]) + " |" for r in miennes),
            "# Extraits des sources"]
    with open(f"{T}/passages/{nom_dossier}.md", "w", encoding="utf-8") as f:
        f.write("\n\n".join(x for x in doc if x) + "\n" + texte)
    taille = os.path.getsize(f"{T}/passages/{nom_dossier}.md")
    print(f"{P} : {len(miennes)} notions, {total} caractères de sources, dossier de {taille // 1000} Ko")
