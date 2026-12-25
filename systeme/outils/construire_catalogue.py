"""Assemble le site à publier : systeme/site/ + les PDF de bibliotheque/ + catalogue.json.

Chaque dossier de bibliotheque/ est une étagère, chaque PDF dedans est un livre.
titre.txt : première ligne le titre, deuxième ligne le nom affiché dessous.
"""
import hashlib, json, pathlib, re, shutil, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SRC = ROOT / 'bibliotheque'
OUT = ROOT / (sys.argv[1] if len(sys.argv) > 1 else '_site')
PREFIX = re.compile(r'^\d+\s*[-_.)]\s*')  # « 1 - Analyse » : le numéro ne sert qu'à l'ordre


def clean(name):
    return PREFIX.sub('', unicodedata.normalize('NFC', name)).replace('_', ' ').strip()


def order(path):
    plain = unicodedata.normalize('NFD', path.name).encode('ascii', 'ignore').decode().lower()
    return [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', plain)]


shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(ROOT / 'systeme' / 'site', OUT)
(OUT / 'cours').mkdir()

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
