#!/usr/bin/env python3
"""Gros chapitres : mesurer, puis répartir les pages des sources entre plusieurs vrais chapitres.
python3 decoupage.py MATIERE CHAPITRE                          -> taille des sources, et leurs titres si elle dépasse la limite
python3 decoupage.py MATIERE CHAPITRE NOUVEAU L1:1-20 L2:3-9   -> crée sources/M/NOUVEAU/ avec ces pages (sources d'origine intactes)
python3 decoupage.py MATIERE CHAPITRE --reste NOUVEAU1 NOUVEAU2 -> pages qui ne sont dans aucun des nouveaux chapitres"""
import glob, os, re, shutil, sys
from commun import cases, lire, pages

LIMITE = 400_000
M, C, *suite = sys.argv[1:]
S = f"sources/{M}/{C}"
cles = sorted((os.path.basename(f)[:-3] for f in glob.glob(glob.escape(S) + "/L*.md")), key=lambda k: int(re.sub(r"\D", "", k) or 0))
if not cles: sys.exit(f"Aucune source dans {S}")

if not suite:
    total = sum(len(lire(f"{S}/{k}.md")) for k in cles)
    print(f"{total} caractères, limite {LIMITE} : " + ("À DÉCOUPER" if total > LIMITE else "taille normale"))
    if total > LIMITE:
        for k in cles:
            l = lire(f"{S}/{k}.md").splitlines()
            pg = pages(l)
            print(f"\n{k} ({sum(map(len, l))} caractères, pages {min(p for p in pg if p) if any(pg) else '?'}-{max(pg)})")
            titres = [(p, x.strip("# *").strip()[:90]) for p, x in zip(pg, l) if re.match(r"\s*(#{1,4} |(?:\*\*)?(?:[IVX]+|[A-Z]|\d+(?:\.\d+)*)[.)\-–]\s+[A-ZÉÈÀ]|\d+(?:\.\d+)+\s+[A-ZÉÈÀ])", x)]
            if len(titres) < 5: titres = [(p, x.strip("# *").strip()[:90]) for p, x in zip(pg, l) if re.match(r"[\s#>*]*(D[ée]finition|Th[ée]or[èe]me)\b", x)]
            for p, x in titres[:45]: print(f"  p. {p} {x}")
            if len(titres) > 45: print(f"  … {len(titres) - 45} autres titres")
elif suite[0] == "--reste":
    pris = {}
    for n in suite[1:]:
        for r in re.findall(r"<!-- origine (\w+) : ([\d,]+) -->", lire(f"sources/{M}/{n}/fichiers.md")):
            pris.setdefault(r[0], set()).update(int(x) for x in r[1].split(","))
    reste = {k: sorted({p for p in pages(lire(f"{S}/{k}.md").splitlines()) if p} - pris.get(k, set())) for k in cles}
    print("Pages non réparties : " + (" ; ".join(f"{k} p. {', '.join(map(str, v))}" for k, v in reste.items() if v) or "aucune"))
else:
    nouveau, D = suite[0], f"sources/{M}/{suite[0]}"
    if " " in nouveau or os.path.exists(D): sys.exit(f"« {nouveau} » : nom avec espace, ou dossier déjà présent")
    noms = {c[0]: c for c in map(cases, lire(f"{S}/fichiers.md").splitlines()) if re.fullmatch(r"L\d+", c[0])}
    a_ecrire, lignes, origine = {}, [], []
    for r in suite[1:]:
        k, _, ps = r.partition(":")
        if k not in cles or not re.fullmatch(r"\d+(-\d+)?(,\d+(-\d+)?)*", ps): sys.exit(f"Référence incorrecte : {r}")
        veut = {n for x in ps.split(",") for a, _, b in [x.partition("-")] for n in range(int(a), int(b or a) + 1)}
        l = lire(f"{S}/{k}.md").splitlines()
        a_ecrire[k] = "\n".join(x for x, p in zip(l, pages(l)) if p in veut) + "\n"
        c = (noms.get(k) or [k]) + ["", "", ""]
        lignes.append(f"| {k} | {c[1]} | {c[2]} | {ps} |")
        origine.append(f"<!-- origine {k} : {','.join(map(str, sorted(veut)))} -->")
    os.makedirs(D)
    for k, t in a_ecrire.items():
        with open(f"{D}/{k}.md", "w", encoding="utf-8") as f: f.write(t)
        for img in re.findall(r"\]\((figures/[^)]+)\)", t):
            if os.path.exists(f"{S}/{img}"):
                os.makedirs(f"{D}/figures", exist_ok=True); shutil.copy(f"{S}/{img}", f"{D}/{img}")
    with open(f"{D}/fichiers.md", "w", encoding="utf-8") as f:
        f.write(f"# Chapitre : {nouveau}\n\nPDF d'origine : `sources_pdf/{C}/`\n\n| clé | nom du fichier | titre | pages utiles |\n|---|---|---|---|\n" + "\n".join(lignes) + "\n\n" + "\n".join(origine) + "\n")
    print(f"{D} : {len(a_ecrire)} sources, {sum(map(len, a_ecrire.values()))} caractères")
