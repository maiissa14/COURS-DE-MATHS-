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


ELEMENT = re.compile(r"\bL\d+\.\d+\b")


def extraits(travail):
    """travail/extraits/L*.md : {« L1.12 »: (nature, intitulé, « L1:l88-95 » ou "" si mal écrit, ligne brute)}, dans l'ordre."""
    import glob
    d = {}
    for f in sorted(glob.glob(glob.escape(travail) + "/extraits/L*.md"), key=lambda f: int(re.sub(r"\D", "", os.path.basename(f)) or 0)):
        for l in lire(f).splitlines():
            c = cases(l)
            if l.lstrip().startswith("|") and ELEMENT.fullmatch(c[0]):
                ok = len(c) == 4 and re.fullmatch(r"l\d+(-\d+)?(,\s*l?\d+(-\d+)?)*", c[3])
                d.setdefault(c[0], (c[1] if len(c) > 1 else "", c[2] if len(c) > 2 else "", f"{c[0].split('.')[0]}:{c[3].replace(' ', '')}" if ok else "", l.strip()))
    return d


def ecartes(travail):
    """Éléments écartés dans les signalements (« ECARTE | L4.31,L4.32 | raison »)."""
    import glob
    return {e for f in glob.glob(glob.escape(travail) + "/signalements/*.md") for g, c in signalements(lire(f))
            if g.replace("É", "E") == "ECARTE" and c for e in ELEMENT.findall(c[0])}


def sources_ecartees(travail):
    """Sources entières écartées (« ECARTE | L2 | raison »)."""
    import glob
    return {c[0] for f in glob.glob(glob.escape(travail) + "/signalements/*.md") for g, c in signalements(lire(f))
            if g.replace("É", "E") == "ECARTE" and c and re.fullmatch(r"L\d+", c[0])}


def perdus(travail):
    """Éléments listés qui ne sont ni dans le tableau, ni écartés."""
    e = extraits(travail)
    vus = set(ELEMENT.findall(" ".join(r[6] for r in tableau(travail)))) | ecartes(travail)
    return [(k, v) for k, v in e.items() if k not in vus]


def tableau(travail):
    """[(id, notion, nature, sources, place, décision, ligne brute)] ; cases manquantes = vides.
    « L1.12 » y est remplacé par ses lignes « L1:l88-95 » quand travail/extraits/ existe."""
    rows, ext = [], extraits(travail)
    for l in lire(f"{travail}/recoupement.md").splitlines():
        c = cases(l)
        if l.lstrip().startswith("|") and re.fullmatch(r"R\d+", c[0]):
            c = (c + [""] * 6)[:6]
            if ext:
                c[3] = ELEMENT.sub(lambda m: ext.get(m.group(0), ("", "", "", ""))[2] or m.group(0), c[3])
            rows.append(tuple(c) + (l.strip(),))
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


def figures_sources(S):
    """Toutes les figures des sources : [(nom d'image, ou repère « L4:l73 » sans image, clé, ligne)]."""
    import glob
    out = []
    for f in sorted(glob.glob(glob.escape(S) + "/L*.md"), key=lambda f: int(re.sub(r"\D", "", os.path.basename(f)) or 0)):
        cle = os.path.basename(f)[:-3]
        for n, l in enumerate(lire(f).splitlines(), 1):
            out += [(os.path.basename(x), cle, n) for alt, x in re.findall(r"!\[([^\]]*)\]\((figures/[^)\s]+)\)", l) if "à recopier" not in alt]
            out += [(f"{cle}:l{n}", cle, n)] if re.search(r"\[FIGURE", l) else []
    return out


def figures_lues(travail):
    """travail/figures.md : {nom: (type, description, [Rn])} ; type = FIGURE ou DECOR."""
    d = {}
    for l in lire(f"{travail}/figures.md").splitlines():
        c = cases(l)
        if l.lstrip().startswith("|") and len(c) >= 4 and c[1] in ("FIGURE", "DECOR"):
            d[c[0]] = (c[1], c[2], re.findall(r"R\d+", c[3]))
    return d
