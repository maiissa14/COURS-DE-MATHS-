"""Assemble le site à publier : systeme/site/ + les PDF de bibliotheque/ + catalogue.json.

Chaque dossier de bibliotheque/ est une étagère, chaque PDF dedans est un livre.
titre.txt : première ligne le titre, deuxième ligne le nom affiché dessous.
"""
import hashlib, json, pathlib, re, shutil, subprocess, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SRC = ROOT / 'bibliotheque'
OUT = ROOT / (sys.argv[1] if len(sys.argv) > 1 else '_site')
PREFIX = re.compile(r'^\d+\s*[-_.)]\s*')  # « 1 - Analyse » : le numéro ne sert qu'à l'ordre


def clean(name):
    return PREFIX.sub('', unicodedata.normalize('NFC', name)).replace('_', ' ').strip()


def order(path):
    plain = unicodedata.normalize('NFD', path.name).encode('ascii', 'ignore').decode().lower()
    return [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', plain)]


# Toutes les pages de révision sont refaites avec la page commune du moment : un cours écrit plus tôt a aussi les nouveautés
subprocess.run([sys.executable, str(ROOT / 'systeme' / 'outils' / 'revisions' / 'construire.py')], check=False)
shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(ROOT / 'systeme' / 'site', OUT)
(OUT / 'cours').mkdir()

# La liste des cours à réviser vient des réglages de chacun : plusieurs cours peuvent être ajoutés en même temps sans que
# l'un efface l'autre.
pages = {}
for f in sorted((ROOT / 'systeme' / 'outils' / 'revisions' / 'cours').glob('*/cours.json')):
    c = json.loads(f.read_text(encoding='utf-8'))
    if c.get('publie') and (OUT / 'revisions' / f.parent.name / 'index.html').exists():
        pages[c['livre']] = f.parent.name
(OUT / 'revisions' / 'cours.json').write_text(json.dumps(pages, ensure_ascii=False), encoding='utf-8')

# Un navigateur garde les fichiers dix minutes ou plus : js/ et css/ portent donc l'empreinte de leur contenu
# (js-1a2b3c4d/), et une nouvelle version n'est jamais mélangée à l'ancienne. version.txt permet à une page restée
# ouverte de voir qu'elle a changé (js/version.js).
empreinte = hashlib.sha256()
for f in sorted(p for d in ('js', 'css', 'revisions') for p in (OUT / d).rglob('*') if p.is_file()) + [OUT / 'index.html']:
    empreinte.update(f.relative_to(OUT).as_posix().encode() + f.read_bytes())
version = empreinte.hexdigest()[:10]
page = (OUT / 'index.html').read_text(encoding='utf-8')
for d in ('js', 'css'):
    assert f'"{d}/' in page, f'index.html ne charge plus rien de {d}/'
    (OUT / d).rename(OUT / f'{d}-{version}')
    page = page.replace(f'"{d}/', f'"{d}-{version}/')
(OUT / 'index.html').write_text(page, encoding='utf-8')
(OUT / 'version.txt').write_text(version, encoding='utf-8')

shelves = []
for folder in sorted((p for p in SRC.iterdir() if p.is_dir() and not p.name.startswith('.')), key=order):
    books = []
    for pdf in sorted((p for p in folder.rglob('*') if p.is_file() and p.suffix.lower() == '.pdf'), key=order):
        digest = hashlib.sha256(pdf.read_bytes()).hexdigest()[:16]
        shutil.copyfile(pdf, OUT / 'cours' / f'{digest}.pdf')
        books.append({'source': pdf.relative_to(SRC).as_posix(), 'title': clean(pdf.stem), 'url': f'cours/{digest}.pdf', 'hash': digest})
    shelves.append({'folder': folder.name, 'name': clean(folder.name), 'books': books})

lines = (SRC / 'titre.txt').read_text(encoding='utf-8-sig').splitlines() if (SRC / 'titre.txt').exists() else []
title, author = ([x.strip() for x in lines] + ['', ''])[:2]
catalogue = {'title': title, 'author': author, 'shelves': shelves}
(OUT / 'catalogue.json').write_text(json.dumps(catalogue, ensure_ascii=False, indent=1), encoding='utf-8')
print(f"{len(shelves)} étagères, {sum(len(s['books']) for s in shelves)} livres → {OUT}")
