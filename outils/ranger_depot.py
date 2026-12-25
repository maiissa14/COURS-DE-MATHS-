"""Range les sources que l'on vient de déposer (lancé par GitHub Actions) : sans agent.

Dans sources/maths/<chapitre>/ : ouvre les .zip et les sous-dossiers déposés, renomme les nouveaux .md en L1, L2…, tient fichiers.md à jour,
range les images dans figures/ et écrit depot.md (ce qui reste à faire à la main ou par un agent)."""
import os, re, shutil, subprocess, sys, unicodedata, zipfile
from pathlib import Path

ROOT = Path.cwd()
SOURCES = ROOT / 'sources' / 'maths'
IMAGES = ('.jpg', '.jpeg', '.png', '.webp')
RESERVES = re.compile(r'L\d+\.md|fichiers\.md|depot\.md')
nfc = lambda s: unicodedata.normalize('NFC', s)


def git(*a):
    return subprocess.run(['git', '-c', 'core.quotepath=off', *a], capture_output=True, text=True)


def chapitres():
    demande = nfc(os.environ.get('CHAPITRE', '').strip())
    dossiers = sorted(d for d in SOURCES.iterdir() if d.is_dir())
    if demande:
        return [d for d in dossiers if nfc(d.name) == demande]
    diff = git('diff', '--name-only', '-z', os.environ.get('AVANT', ''), 'HEAD')
    if diff.returncode:
        return dossiers  # sans danger : un dossier déjà rangé n'est pas touché
    touches = {nfc(f.split('/')[2]) for f in diff.stdout.split('\0') if f.startswith('sources/maths/') and f.count('/') >= 3}
    return [d for d in dossiers if nfc(d.name) in touches]


def ordre(f):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r'(\d+)', f.name)]


def aplatir(d):
    """Sort les .md et les images des .zip et des sous-dossiers déposés, puis retire ceux-ci. Rend les noms en double."""
    doubles = []

    def poser(nom, octets):
        nom = nfc(Path(nom).name)
        cible = d / nom
        if nom.startswith('.') or Path(nom).suffix.lower() not in ('.md', *IMAGES) or RESERVES.fullmatch(nom):
            return
        if cible.exists() and cible.read_bytes() != octets:
            doubles.append(nom)
            return
        cible.write_bytes(octets)

    for z in [f for f in d.iterdir() if f.suffix.lower() == '.zip']:
        with zipfile.ZipFile(z) as a:
            for i in a.infolist():
                if not i.is_dir() and '__MACOSX' not in i.filename:
                    poser(i.filename, a.read(i))
        z.unlink()
    for s in [f for f in d.iterdir() if f.is_dir() and f.name != 'figures']:
        for f in sorted(s.rglob('*')):
            if f.is_file():
                poser(f.name, f.read_bytes())
        shutil.rmtree(s)
    return doubles


def ranger(d):
    doubles = aplatir(d)
    fichiers = list(d.iterdir())
    a_ranger = any((f.suffix.lower() == '.md' and not RESERVES.fullmatch(f.name)) or f.suffix.lower() in IMAGES for f in fichiers)
    if not a_ranger and not (d / 'depot.md').exists():
        return
    if ' ' in d.name and not (ROOT / 'cours' / 'maths' / d.name).exists():
        vers = d.with_name(d.name.replace(' ', '_'))  # les prompts veulent un nom sans espace
        if not vers.exists():
            d = d.rename(vers)
    nouveaux = sorted((f for f in d.iterdir() if f.suffix.lower() == '.md' and not RESERVES.fullmatch(f.name)), key=ordre)
    liste = d / 'fichiers.md'
    texte = liste.read_text(encoding='utf-8') if liste.exists() else f'# Chapitre : {d.name}\n\n| clé | nom du fichier | titre | pages utiles |\n|---|---|---|---|\n'
    lignes = texte.rstrip('\n').split('\n')
    connus = {nfc(m.group(2).strip()): m.group(1) for l in lignes if (m := re.match(r'\| *(L\d+) *\|([^|]*)\|', l))}
    pris = [int(f.stem[1:]) for f in d.glob('L*.md') if re.fullmatch(r'L\d+', f.stem)] + [int(k[1:]) for k in connus.values()]
    suivant = max(pris, default=0) + 1
    for f in nouveaux:
        cle = connus.get(nfc(f.name))  # même nom déposé à nouveau : il remplace l'ancienne version
        if not cle:
            cle, suivant = f'L{suivant}', suivant + 1
            lignes.append(f"| {cle} | {f.name} | {re.sub(r'[-_]+', ' ', f.stem).strip()} | toutes |")
        f.replace(d / f'{cle}.md')
    liste.write_text('\n'.join(lignes) + '\n', encoding='utf-8')
    bilan = subprocess.run([sys.executable, 'prompts/outils/ranger_sources.py', 'maths', d.name], capture_output=True, text=True, check=True).stdout
    sans = [p.name for p in sorted(d.glob('L*.md'), key=ordre) if not re.search(r'<!-- p\. \d+ -->', p.read_text(encoding='utf-8'))]
    if doubles:
        bilan += f"FICHIERS EN DOUBLE, NON PRIS : {', '.join(doubles)}\n"
    (d / 'depot.md').write_text(f"# Dépôt rangé par GitHub\n\n```\n{bilan}PAGES NON MARQUÉES : {', '.join(sans) or 'aucune'}\n```\n", encoding='utf-8')
    print(f'{d.name} :\n{bilan}')


def main():
    for d in chapitres():
        ranger(d)


if __name__ == '__main__':
    main()
