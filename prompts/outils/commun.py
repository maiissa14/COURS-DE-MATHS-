"""Lecture du tableau et des références de sources, partagée par les scripts.

Référence de source : « L1:l120-145 » (lignes de sources/M/C/L1.md, forme normale) ;
« L1:p3-4 » (pages entières) reste acceptée pour les anciens chapitres."""
import os, re

UNE = r"\w+:(?:l|p)?\d+(?:-\d+)?(?:,(?:l|p)?\d+(?:-\d+)?)*"
REFS = re.compile(rf"{UNE}(?:\s*,\s*{UNE})*")
BALISE = re.compile(r"^[ \t]*%[ \t]*\[(R\d+(?:[ \t]*,[ \t]*R\d+)*)\]", re.M)


def lire(chemin):
    if not os.path.exists(chemin):
        return ""
    with open(chemin, encoding="utf-8") as f:
        return f.read()


def cases(ligne):
    return [x.strip() for x in ligne.strip().strip("|").split("|")]


def tableau(travail):
    """[(id, notion, nature, sources, place, décision, ligne brute)] ; cases manquantes = vides."""
    rows = []
    for l in lire(f"{travail}/recoupement.md").splitlines():
        c = cases(l)
        if l.lstrip().startswith("|") and re.fullmatch(r"R\d+", c[0]):
            rows.append(tuple((c + [""] * 6)[:6]) + (l.strip(),))
    return rows


def references(texte):
    """« L1:l3-5,9,L2:p4 » -> [(clé, 'l' ou 'p', début, fin)]. Un nombre sans lettre est une page."""
    out = []
    for cle, suite in re.findall(r"(\w+):((?:l|p)?\d+(?:-\d+)?(?:,(?:l|p)?\d+(?:-\d+)?(?![\w:]))*)", texte):
        genre = "p"
        for n, part in enumerate(suite.split(",")):
            if part[0] in "lp":
                genre, part = part[0], part[1:]
            a, _, b = part.partition("-")
            out.append((cle, genre, int(a), int(b or a)))
    return out


def pages(lignes):
    """Numéro de page de chaque ligne (0 avant la première balise <!-- p. N -->)."""
    p, out = 0, []
    for l in lignes:
        m = re.match(r"\s*<!-- p\. (\d+) -->", l)
        if m:
            p = int(m.group(1))
        out.append(p)
    return out


def lignes_citees(refs, cle, pg):
    """Ensemble des numéros de ligne (à partir de 1) de la source `cle` couverts par `refs`."""
    s = set()
    for k, genre, a, b in refs:
        if k != cle:
            continue
        if genre == "l":
            s.update(range(a, min(b, len(pg)) + 1))
        else:
            s.update(i for i, p in enumerate(pg, 1) if a <= p <= b)
    return s


def signalements(texte):
    """Lignes « TYPE | … » (une puce ou un tiret devant est toléré)."""
    out = []
    for l in texte.splitlines():
        m = re.match(r"[-*| ]*([A-ZÉ]{5,})\s*\|(.*)", l)
        if m:
            out.append((m.group(1), cases(m.group(2))))
    return out
