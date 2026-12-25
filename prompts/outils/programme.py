#!/usr/bin/env python3
"""Programmes officiels, sans rien recopier à la main.
python3 programme.py exclusions
    -> sources/maths/exclusions.md : tout ce que les deux programmes excluent, avec le numéro de ligne
       (à relancer seulement si un programme change).
python3 programme.py MATIERE CHAPITRE 1:1280-1350 2:300-340 [--autres 1:478 2:90-95]
    -> cours/M/C/travail/programme_chapitre.md : lignes recopiées telles quelles (1 = PTSI, 2 = PT)."""
import os, re, sys
from commun import lire, pages

NOM = {"1": "PTSI", "2": "PT"}
source = lambda n: lire(f"sources/maths/programme_{n}.md").splitlines()

if sys.argv[1:] == ["exclusions"]:
    out = ["# Ce que les programmes excluent (fabriqué par `prompts/outils/programme.py exclusions`)", "",
           "Une entrée par passage : lignes du programme, puis le texte (« / » = saut de ligne, « ‖ » = colonne de droite)."]
    motif = re.compile(r"hors[\s-]+pro|\bhors\s*$|n[’']est pas au programme|ne sont pas au programme|n[’']est au programme|pro-\s*$", re.I)
    for n in "12":
        l = source(n)
        pg = pages(l)
        out += ["", f"## Programme {NOM[n]} (programme_{n}.md)"]
        fin = -1
        for i, x in enumerate(l):
            if i <= fin or not motif.search(x): continue
            if re.search(r"pro-\s*$", x) and not re.search(r"hors\s+pro-\s*$", x, re.I) : continue
            a = i
            while a > 0 and i - a < 1 and l[a - 1].strip() and not l[a - 1].startswith("<!--"): a -= 1
            fin = i + 1 if i + 1 < len(l) and l[i + 1].strip() else i
            texte = " / ".join(re.sub(r"\s{3,}", " ‖ ", y.strip()) for y in l[a:fin + 1])
            out.append(f"- l{a + 1}-{fin + 1} (p. {pg[i]}) {texte}")
    with open("sources/maths/exclusions.md", "w", encoding="utf-8") as f: f.write("\n".join(out) + "\n")
    sys.exit(print(f"exclusions.md : {sum(x.startswith('- l') for x in out)} passages"))

M, C, *refs = sys.argv[1:]
autres = refs[refs.index("--autres") + 1:] if "--autres" in refs else []
refs = refs[:refs.index("--autres")] if "--autres" in refs else refs
def bloc(r):
    m = re.fullmatch(r"([12]):l?(\d+)(?:-l?(\d+))?", r)
    if not m: sys.exit(f"Référence « {r} » incorrecte (attendu : 1:1280-1350)")
    n, a, b = m.group(1), int(m.group(2)), int(m.group(3) or m.group(2))
    l = source(n)
    if not 1 <= a <= b <= len(l): sys.exit(f"{r} : programme_{n}.md a {len(l)} lignes")
    garde = [x.rstrip() for x in l[a - 1:b] if not re.match(r"\s*(<!-- p\.|©|https?://)", x)]
    return n, "```\n" + "\n".join(garde).strip("\n") + "\n```"
out = []
for titre, liste in (("", refs), ("# Autres mentions\n\n", autres)):
    if liste: out.append(titre + "\n\n".join(f"## Programme {NOM[n]} (lignes {r[2:]})\n\n{t}" for r in liste for n, t in [bloc(r)]))
if not refs: out.insert(0, "Aucune section des programmes ne porte sur ce chapitre.")
d = f"cours/{M}/{C}/travail"
os.makedirs(d, exist_ok=True)
with open(f"{d}/programme_chapitre.md", "w", encoding="utf-8") as f: f.write("\n\n".join(out) + "\n")
print(f"programme_chapitre.md : {len(refs)} section(s), {len(autres)} autre(s) mention(s)")
