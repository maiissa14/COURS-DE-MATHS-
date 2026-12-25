#!/usr/bin/env python3
"""Contrôle d'un chapitre et bilan. Usage : python3 controle.py CHAPITRE
Lancé par le chef de chapitre, puis par GitHub avant la compilation. Écrit dans cours/C/travail/ :
rapport_controle.md (BLOQUANT = GitHub ne publie pas), signalements.md, bilan.md. Copie les figures dans latex/figures/."""
import collections, glob, os, re, sys
from commun import BALISE, cases, figures_lues, figures_sources, lire, perdus, signalements, tableau

C = sys.argv[1]
T = f"cours/{C}"
L, W, E = f"{T}/latex", f"{T}/travail", glob.escape
bloquant, avis = [], []
sans_com = lambda t: re.sub(r"(?<!\\)%.*", "", t)
SUB = ("corps", "preuves", "exemples", "methodes")
textes = {f: lire(f) for d in SUB for f in sorted(glob.glob(f"{E(L)}/{d}/*.tex"))}
numero = lambda s: int(s[1:])

# 1. chaque notion : une balise, du contenu derrière, dans le bon fichier
rows = tableau(W)
ids = {r[0]: r for r in rows}
if not rows: bloquant.append("travail/recoupement.md est vide ou absent")
for k, v in perdus(W): bloquant.append(f"ÉLÉMENT PERDU : {k} ({v[0]}) {v[1][:70]} : ni dans le tableau, ni écarté")
ou, vides = collections.defaultdict(set), []
TITRES = re.compile(r"\\(?:sub)*section\*?\{.*|\\partieannexe\{.*")
for f, t in textes.items():
    d, m = os.path.basename(os.path.dirname(f)), list(BALISE.finditer(t))
    for k, b in enumerate(m):
        rs = re.findall(r"R\d+", b.group(1))
        suite = t[b.end(): m[k + 1].start() if k + 1 < len(m) else len(t)]
        reste, _, apres = suite.partition("\n")
        contenu = TITRES.sub("", sans_com(apres)).strip()
        if contenu or re.search(r"écarté|figure manquante|aucun contenu", reste, re.I):
            for r in rs: ou[r].add("écarté" if not contenu else d)
        else: vides.append((f, t.count("\n", 0, b.start()) + 1, rs))
for f, n, rs in vides:
    if any(not ou[r] for r in rs): bloquant.append(f"{f}:{n} balise [{','.join(rs)}] sans contenu")
manq = sorted((r for r in ids if not ou[r]), key=numero)
if manq:
    tout = len(manq) == len(ids)
    bloquant.append("NOTIONS MANQUANTES : " + ("toutes (rien n'est encore rédigé)" if tout else ", ".join(f"{r} ({ids[r][4]})" for r in manq)))
    if not tout: bloquant.append("Parties à relancer : " + ", ".join(dict.fromkeys(ids[r][4].split(".")[0] for r in manq)))
inc = sorted((r for r in ou if ou[r] and r not in ids), key=numero)
if inc: avis.append("Balises absentes du tableau : " + " ".join(inc))
for r, row in ids.items():
    nature = row[2].lower()
    if not ou[r] or "écarté" in ou[r]: continue
    for mot, ok in (("exemple", {"exemples"}), ("méthode", {"methodes"}), ("preuve", {"preuves", "exemples", "methodes"})):
        if re.match(mot + r"s?( type)?( \+ (correction|preuve))?$", nature) and not ou[r] & ok: bloquant.append(f"{r} ({row[4]}) : {mot} absent de l'annexe")
    if re.search(r"\+.*preuve", nature) and not ou[r] & {"preuves", "exemples", "methodes"}:
        bloquant.append(f"{r} ({row[4]}) : preuve annoncée dans le tableau, absente de l'annexe A")

# 2. renvois, étiquettes, syntaxe
def arg(t, i):
    """Fin (exclue) du groupe {…} qui commence en t[i], ou -1."""
    p = 0
    for j in range(i, len(t)):
        if t[j] == "\\" : continue
        if t[j] == "{" and t[j - 1] != "\\": p += 1
        elif t[j] == "}" and t[j - 1] != "\\":
            p -= 1
            if not p: return j + 1
    return -1
def deuxieme(t, commande):
    out = []
    for m in re.finditer(commande + r"\s*(?=\{)", t):
        a = arg(t, m.end())
        while 0 < a < len(t) and t[a].isspace(): a += 1
        if 0 < a < len(t) and t[a] == "{": out.append(t[a + 1:arg(t, a) - 1])
    return out
tous = {**textes, f"{L}/attendus.tex": lire(f"{L}/attendus.tex")}
bloc = "\n".join(sans_com(t) for t in tous.values())
defs = {"pr": deuxieme(bloc, r"\\preuve"), "ex": deuxieme(bloc, r"\\exemple"), "me": deuxieme(bloc, r"\\begin\{methode\}"),
        "e": deuxieme(bloc, r"\\begin\{(?:defn|thm|prop|propriete|corol|lemme)\}")}
libres = set(re.findall(r"\\label\{([^}]*)\}", bloc))
for p, noms in defs.items():
    for x, n in collections.Counter(noms).items():
        if n > 1: bloquant.append(f"Étiquette {p}:{x} définie {n} fois")
vise = {"pr": r"\\renvoipreuve\{([^}]*)\}", "ex": r"\\renvoiexemple\{([^}]*)\}", "me": r"\\renvoimethode\{([^}]*)\}"}
buts = {(p, x) for p, r in vise.items() for x in re.findall(r, bloc)} | {tuple(x.split(":", 1)) for x in re.findall(r"\\(?:page|eq)?ref\{([^}]*:[^}]*)\}", bloc)}
for p, x in sorted(buts):
    if x not in defs.get(p, []) and f"{p}:{x}" not in libres: bloquant.append(f"Renvoi cassé : {p}:{x}")
for f, t in tous.items():
    if not t.strip() and f.endswith(("attendus.tex",)): bloquant.append(f"{f} est vide")
    t = sans_com(t)
    pile = []
    for m in re.finditer(r"\\(begin|end)\{(\w+\*?)\}", t):
        n = t.count("\n", 0, m.start()) + 1
        if m.group(1) == "begin": pile.append((m.group(2), n))
        elif pile and pile[-1][0] == m.group(2): pile.pop()
        else:
            bloquant.append(f"{f}:{n} \\end{{{m.group(2)}}} mal placé" + (f" : « {pile[-1][0]} » ouvert ligne {pile[-1][1]}" if pile else "")); pile = []; break
    if pile: bloquant.append(f"{f}:{pile[-1][1]} \\begin{{{pile[-1][0]}}} jamais fermé")
    for n, l in enumerate(t.splitlines(), 1):
        if re.search(r"\bTODO\b|\bXXX\b|\[à faire\]|^\s*à faire\b|Figure à extraire", l): avis.append(f"{f}:{n} texte provisoire : {l.strip()[:60]}")
        if "/corps/" in f and re.search(r"\\(newpage|clearpage|pagebreak)", l): avis.append(f"{f}:{n} saut de page dans le corps")
    for m in re.finditer(r"\\(?:begin\{(?:defn|thm|prop|propriete|corol|lemme|methode)\}|(?:sub)*section\*?)\s*(?=\{)", t):
        titre = t[m.end():arg(t, m.end())]
        if "$" in titre and "texorpdfstring" not in titre: avis.append(f"{f}:{t.count(chr(10), 0, m.start()) + 1} formule dans un titre sans \\texorpdfstring")

# 3. notations : une lettre par rôle
notes = []
for l in lire(f"{W}/notations.md").splitlines():
    c = cases(l)
    if l.lstrip().startswith("|") and len(c) >= 3 and c[0] != "contexte" and not set(c[0]) <= set("-: "): notes.append(c[:3])
for i, (c1, r1, n1) in enumerate(notes):
    for c2, r2, n2 in notes[i + 1:]:
        if c1 == c2 or "global" in (c1.lower(), c2.lower()):
            if n1 == n2 and r1 != r2: avis.append(f"COLLISION : « {n1} » = « {r1} » ({c1}) et « {r2} » ({c2})")
            if r1 == r2 and n1 != n2: avis.append(f"DOUBLE NOTATION : « {r1} » = {n1} ({c1}) et {n2} ({c2})")

# 4. figures : celles que le tableau cite doivent être insérées ou signalées ; copiées à côté du cours, pour que latex/ se suffise
figures = sorted(set(re.findall(r"\\includegraphics(?:\[[^\]]*\])?\{(figures/[^}]+)\}", bloc)
    # image redessinée en TikZ : sa commande reste en commentaire
    + [x for t in tous.values() for x in re.findall(r"(?m)^\s*%\s*\\includegraphics(?:\[[^\]]*\])?\{(figures/[^}]+)\}", t)]))
for x in figures:
    src = f"sources/{C}/{x}"
    if os.path.exists(src):
        os.makedirs(f"{L}/figures", exist_ok=True)
        with open(src, "rb") as a, open(f"{L}/{x}", "wb") as b: b.write(a.read())
    elif not os.path.exists(f"{L}/{x}"): bloquant.append(f"Figure introuvable : {x}")
lues, inserees = figures_lues(W), {os.path.basename(x) for x in figures}
toutes = figures_sources(f"sources/{C}")
if lues:  # figures.md existe : chaque figure des sources y est, et chaque figure utile est dans le cours
    for nom, k, n in toutes:
        if nom not in lues: bloquant.append(f"FIGURE OUBLIÉE par le lecteur : {nom} ({k}:l{n})")
    if len(manq) < len(ids):
        for nom, (genre, desc, rs) in lues.items():
            if genre == "FIGURE" and ":l" not in nom and nom not in inserees:
                bloquant.append(f"{', '.join(rs)} ({ids[rs[0]][4] if rs and rs[0] in ids else '?'}) : figure {nom} absente du cours")
elif any(":l" not in x[0] for x in toutes): avis.append("travail/figures.md absent : les figures ne sont pas vérifiées")
for e in sorted(glob.glob(f"{E(L)}/main.*")):
    if not e.endswith(".tex"): avis.append(f"Fichier auxiliaire à retirer du dépôt : {e}")

# 5. signalements réunis, puis bilan pour l'utilisatrice (sans agent)
parts = [(os.path.basename(p)[:-3], lire(p).strip()) for p in sorted(glob.glob(f"{E(W)}/signalements/*.md"))]
parts = [(n, t) for n, t in parts if t]
with open(f"{W}/signalements.md", "w", encoding="utf-8") as o:
    o.write(f"# Signalements : {C}\n\n" + ("\n".join(f"## {n}\n\n{t}\n" for n, t in parts) or "Aucun signalement.\n"))
corr = lire(f"{W}/corrections.md")
faites, _, refus = corr.partition("## Signalées non corrigées")
lignes = lambda t: [c for c in map(cases, t.splitlines()) if len(c) >= 7 and c[0].isdigit()]
faites, refus = lignes(faites), lignes(refus)
sig = [(g, c) for _, t in parts for g, c in signalements(t)]
puce = lambda c: "- " + " — ".join(x for x in c if x and x not in "-—")
traites = {r for c in faites + refus for r in re.findall(r"R\d+", c[1])}
oubli = [c for n, t in parts if n in {r[4].split(".")[0] for r in rows} for g, c in signalements(t) if g == "ERREUR" and c and not set(re.findall(r"R\d+", c[0])) & traites]
repondu = traites | {r for n, t in parts if n != "lecteur" for g, c in signalements(t) if g in ("ERREUR", "EVITEE", "ÉVITÉE") and c for r in re.findall(r"R\d+", c[0])}
muet = [c for n, t in parts if n == "lecteur" for g, c in signalements(t) if g == "ERREUR" and c and (x := set(re.findall(r"R\d+", c[0]))) and not x & repondu and not x <= set(manq)]
if muet: avis.append("Erreurs du lecteur sans réponse du rédacteur : " + ", ".join(c[0] for c in muet))
oubli += muet
rub = [("Erreurs de maths corrigées", [f"- {c[1]}, {c[3]} : {c[4]} → {c[5]} ({c[6]})" for c in faites]),
       ("Erreurs de maths laissées telles quelles", [f"- {c[1]}, {c[3]} : {c[4]} ({c[6]})" for c in refus]),
       ("Erreurs signalées mais non traitées", [puce(c) for c in oubli])]
for g, titre in (("COQUILLE", "Fautes d'écriture corrigées par le rédacteur"), ("EVITEE", "Erreurs des sources absentes du cours"), ("CONTRADICTION", "Contradictions entre sources"), ("COMPLETE", "Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier)"),
                 ("ILLISIBLE", "Passages illisibles ou incomplets"), ("ECARTE", "Exercices sans correction écartés"), ("FIGURE", "Figures sans image"), ("NOTATION", "Changements de notation")):
    rub.append((titre, list(dict.fromkeys(puce(c) for h, c in sig if h.replace("É", "E") == g))))
TYPES = {"ERREUR", "SOURCE", "EVITEE", "COQUILLE", "CONTRADICTION", "COMPLETE", "ILLISIBLE", "ECARTE", "FIGURE", "NOTATION", "QUESTION"}
libres_sig = []
for nom, t in parts:
    for l in t.splitlines():
        if not l.strip() or l.lstrip().startswith(("#", "```")) or set(l) <= set("|-: "): continue
        s = signalements(l)
        if not s or s[0][0].replace("É", "E") not in TYPES: libres_sig.append((nom, l.strip()))
if libres_sig: avis.append(f"{len(libres_sig)} ligne(s) de signalement hors format, recopiées à la fin du bilan : " + ", ".join(dict.fromkeys(n for n, _ in libres_sig)))
rub.append(("Figures sans image dans les .md (à fournir)", [f"- {n} : {v[1]} ({', '.join(v[2])})" for n, v in lues.items() if v[0] == "FIGURE" and ":l" in n]))
rub.append(("Images écartées car décoratives (à vérifier)", [f"- {n} : {v[1]}" for n, v in lues.items() if v[0] == "DECOR"]))
rub.append(("Autres remarques des agents (hors format)", [f"- {n} : {l.lstrip('-* ')}" for n, l in libres_sig]))
questions = list(dict.fromkeys(puce(c) for g, c in sig if g == "QUESTION"))
hp = sum(bool(re.search(r"\bHP\b", r[5])) for r in rows)
with open(f"{W}/bilan.md", "w", encoding="utf-8") as o:
    o.write(f"# Bilan : {C}\n\n{len(ids)} notions, dont {hp} hors programme ; {len(figures)} figures.\n\n")
    if questions: o.write("## Questions pour toi\n\n" + "\n".join(questions) + "\n\n")
    o.write("**À régler avant publication :**\n" + "\n".join(f"- {x}" for x in bloquant) + "\n\n" if bloquant else "Contrôle réussi.\n\n")
    for titre, l in rub: o.write(f"## {titre} : {len(l)}\n\n" + ("\n".join(l) + "\n\n" if l else ""))

if questions: avis.append(f"{len(questions)} question(s) pour l'utilisatrice, en tête du bilan")
rapport = "\n".join([f"Notions : {len(ids)} ; traitées : {len(ids) - len(manq)} ; hors programme : {hp} ; figures : {len(figures)}"]
                    + [f"BLOQUANT : {x}" for x in bloquant] + [f"Avis : {x}" for x in avis] + ["RÉSULTAT : " + ("À CORRIGER" if bloquant else "OK")])
with open(f"{W}/rapport_controle.md", "w", encoding="utf-8") as o: o.write(rapport + "\n")
print(rapport)
