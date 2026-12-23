#!/usr/bin/env python3
"""Construit le fichier de travail d'une partie : ses lignes du tableau + les passages sources concernés.
Usage : python3 passages.py MATIERE CHAPITRE PARTIE [SOUS-PARTIES]
        ex. maths polynomes III        (toute la partie)
            maths polynomes III A,B    (seulement III.A et III.B, pour une très grosse partie)
Lit  cours/M/C/travail/recoupement.md  et  sources/M/C/<clé>.md
Écrit cours/M/C/travail/passages/<PARTIE>.md (ou <PARTIE>.A-B.md)

Dans la colonne « sources », une page peut préciser les lignes utiles du fichier .md : L1:p3@120-145
(plusieurs zones : p3@120-145+160-170). On n'extrait alors que ces lignes, avec une marge.
Si une seule ligne du tableau cite la page sans préciser de lignes, la page est copiée en entier."""
import re, sys, os
M, C, P = sys.argv[1:4]
SOUS = sys.argv[4].split(",") if len(sys.argv) > 4 else []
T, S = f"cours/{M}/{C}/travail", f"sources/{M}/{C}"
MARGE = 8
PAGE = r"\d+(?:-\d+|@\d+-\d+(?:\+\d+-\d+)*)?"
rows, pages = [], {}  # pages[clé][n] = None (page entière) ou liste de zones (début, fin)
for l in open(f"{T}/recoupement.md", encoding="utf-8"):
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) < 5 or not re.fullmatch(r"R\d+", c[0]):
        continue
    place = c[4].split(".")
    if place[0] != P or (SOUS and (place[1:2] or [""])[0] not in SOUS):
        continue
    rows.append(l.rstrip())
    for key, pg in re.findall(rf"(\w+):p?({PAGE}(?:,{PAGE})*)", c[3]):
        for part in pg.split(","):
            part, _, zones = part.partition("@")
            lo, _, hi = part.partition("-")
            for k in range(int(lo), int(hi or lo) + 1):
                cle = pages.setdefault(key, {})
                if not zones:
                    cle[k] = None
                elif cle.get(k, []) is not None:
                    cle[k] = cle.get(k, []) + [tuple(map(int, z.split("-"))) for z in zones.split("+")]


def extrait(lignes, debut, fin, zones):
    """Lignes de la page (numéros dans le fichier : debut à fin) couvertes par les zones, marge comprise."""
    garde = set()
    for a, b in zones:
        garde.update(range(max(debut, a - MARGE), min(fin, b + MARGE) + 1))
    if not garde:  # zones hors de la page : numéros faux, on copie tout
        return "\n".join(lignes[debut - 1:fin])
    out, avant = [], debut - 1
    for i in sorted(garde):
        if i > avant + 1:
            out.append("[…]")
        out.append(lignes[i - 1])
        avant = i
    if avant < fin:
        out.append("[…]")
    return "\n".join(out)


nom = P + ("." + "-".join(SOUS) if SOUS else "")
os.makedirs(f"{T}/passages", exist_ok=True)
with open(f"{T}/passages/{nom}.md", "w", encoding="utf-8") as f:
    f.write(f"# Partie {nom} : lignes du tableau\n\n" + "\n".join(rows) + "\n\n# Passages sources\n")
    for key in sorted(pages):
        txt = open(f"{S}/{key}.md", encoding="utf-8").read()
        lignes = txt.split("\n")
        blocs = {}
        for m in re.finditer(r"<!-- p\. (\d+) -->\n(.*?)(?=<!-- p\. \d+ -->|\Z)", txt, re.S):
            debut = txt.count("\n", 0, m.start(2)) + 1
            blocs[int(m.group(1))] = (m.group(2), debut, debut + m.group(2).rstrip("\n").count("\n"))
        for k in sorted(pages[key]):
            if k not in blocs:
                corps = "(page absente)"
            elif pages[key][k] is None:
                corps = blocs[k][0].strip()
            else:
                corps = extrait(lignes, blocs[k][1], blocs[k][2], pages[key][k]).strip()
            f.write(f"\n## {key} p. {k}\n{corps}\n")
taille = os.path.getsize(f"{T}/passages/{nom}.md")
print(f"{len(rows)} lignes, {sum(len(v) for v in pages.values())} pages, {taille} octets -> {T}/passages/{nom}.md")
