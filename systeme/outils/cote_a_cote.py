"""Met côte à côte les figures qui se suivent (à la fabrication du PDF : les .tex du dépôt ne changent pas).

Une figure = un bloc center avec \\includegraphics, et sa légende (dans le bloc ou dans le center suivant).
Figures séparées seulement par des lignes vides ou des commentaires : réunies, deux par ligne au plus."""
import re
from pathlib import Path

CENTRE = r'\\begin\{center\}(?:(?!\\end\{center\}).)*?'
FIGURE = re.compile(
    CENTRE + r'(?P<image>\\includegraphics\[[^\]]*\]\{[^}]+\})(?P<reste>(?:(?!\\end\{center\}).)*?)\\end\{center\}'
    r'(?:\s*\\begin\{center\}\s*(?P<legende>\\(?:itshape|textit)(?:(?!\\end\{center\}|\\includegraphics).)*?)\\end\{center\})?', re.S)
ENTRE = re.compile(r'(?:\s|%[^\n]*\n)*')


def case(m):
    legende = (m['legende'] or re.sub(r'^\s*\\\\(\[[^\]]*\])?', '', m['reste'])).strip()
    texte = '\\par\\smallskip{' + legende + '\\par}' if legende else ''
    image = re.sub(r'width=[0-9.]+\\linewidth', r'width=\\linewidth', m['image'])
    return '\\begin{minipage}[t]{0.47\\linewidth}\\centering\n' + image + texte + '\n\\end{minipage}'


def transformer(t):
    groupes = []
    for m in FIGURE.finditer(t):
        if groupes and ENTRE.fullmatch(t, groupes[-1][-1].end(), m.start()):
            groupes[-1].append(m)
        else:
            groupes.append([m])
    for g in reversed(groupes):
        if len(g) > 1:
            bloc = '\\begin{center}\n' + '\\hspace{0.02\\linewidth}%\n'.join(case(m) for m in g) + '\n\\end{center}'
            t = t[:g[0].start()] + bloc + t[g[-1].end():]
    return t


def agrandir(t):
    """Figures un peu plus grandes que la taille écrite dans les .tex."""
    return t.replace(r'width=0.45\linewidth', r'width=0.6\linewidth').replace(r'height=0.11\textheight', r'height=0.16\textheight')


def appliquer(dossier):
    for f in Path(dossier).rglob('*.tex'):
        avant = f.read_text(encoding='utf-8')
        apres = agrandir(transformer(avant))
        if apres != avant:
            f.write_text(apres, encoding='utf-8')
