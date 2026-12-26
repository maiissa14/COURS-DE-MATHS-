"""Fabrique les PDF des cours et les range dans la bibliothèque (lancé par GitHub Actions).

Publie un cours quand travail/pret.txt vient de changer (écrit par le dernier agent), ou quand on le demande à la main :
contrôle (systeme/outils/controle.py), compilation, bilan dans travail/bilan.md. Aucun agent.
Sinon (essai), compile tous les cours sans rien publier."""
import os, re, shutil, subprocess, sys, tempfile, unicodedata
from pathlib import Path

import cote_a_cote

ROOT = Path(__file__).resolve().parent.parent.parent
COURS = ROOT / 'cours'
IMAGE = 'texlive/texlive:latest'
nfc = lambda s: unicodedata.normalize('NFC', s)


def git(*a):
    return subprocess.run(['git', '-c', 'core.quotepath=off', *a], cwd=ROOT, capture_output=True, text=True)


def choisir():
    """(dossiers des cours à compiler, publier ?)"""
    tous = sorted(d for d in COURS.iterdir() if (d / 'latex' / 'main.tex').is_file())
    demande = nfc(os.environ.get('CHAPITRE', '').strip())
    if demande == 'tous':
        return tous, True
    if demande:
        d = [c for c in tous if nfc(c.name) == demande]
        if not d:
            sys.exit(f"Cours « {demande} » introuvable. Dossiers : {', '.join(c.name for c in tous)}")
        return d, True
    avant = os.environ.get('AVANT', '')
    diff = git('diff', '--name-only', '-z', avant, 'HEAD')
    if avant.strip('0') and diff.returncode == 0:
        touches = {nfc(f.split('/')[1]) for f in diff.stdout.split('\0') if f.startswith('cours/') and f.endswith('/travail/pret.txt')}
        if touches:
            return [c for c in tous if nfc(c.name) in touches], True
    return tous, False


def controler(d):
    """Lance le contrôle, qui écrit le rapport et le bilan. Rend les lignes bloquantes (vide = réussi)."""
    r = subprocess.run([sys.executable, 'systeme/outils/controle.py', d.name], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        return ['contrôle impossible : ' + (r.stderr.strip().splitlines() or ['?'])[-1]]
    return [l for l in r.stdout.splitlines() if l.startswith('BLOQUANT')]


def noter(d, texte):
    with open(d / 'travail' / 'bilan.md', 'a', encoding='utf-8') as f:
        f.write(f'## Publication\n\n{texte}\n')


def compiler(d, sortie):
    """Trois passes XeLaTeX dans une copie du dossier latex/. Rend les lignes d'erreur (vide = réussi)."""
    with tempfile.TemporaryDirectory() as tmp:
        w = Path(tmp) / 'c'
        shutil.copytree(d / 'latex', w, ignore=shutil.ignore_patterns('main.aux', 'main.toc', 'main.out', 'main.log', 'main.pdf'))
        sources = ROOT / 'sources' / d.name / 'figures'
        if sources.is_dir():
            shutil.copytree(sources, w / 'figures', dirs_exist_ok=True)
        cote_a_cote.appliquer(w)
        # « Latin Modern » est appelée par son nom : on montre les polices de TeX Live à fontconfig.
        script = ('cp /usr/local/texlive/*/texmf-var/fonts/conf/texlive-fontconfig.conf /etc/fonts/conf.d/09-texlive.conf 2>/dev/null; '
                  'fc-cache -f >/dev/null 2>&1; '
                  'for k in 1 2 3; do xelatex -interaction=nonstopmode -halt-on-error -file-line-error main.tex >passe.txt 2>&1 || exit 1; done')
        r = subprocess.run(['docker', 'run', '--rm', '-v', f'{w}:/w', '-w', '/w', IMAGE, 'sh', '-c', script], capture_output=True, text=True)
        if r.returncode == 0 and (w / 'main.pdf').is_file():
            log = (w / 'main.log').read_text(errors='ignore') if (w / 'main.log').is_file() else ''
            casses = re.findall(r"(?:Reference|Citation) [`'][^']*' on page \S+ undefined", log)
            if casses:
                return [f'renvoi cassé (« ?? » dans le PDF) : {x}' for x in dict.fromkeys(casses)][:6]
            shutil.copy(w / 'main.pdf', sortie)
            return []
        journal = w / 'passe.txt'
        lignes = journal.read_text(errors='ignore').splitlines() if journal.is_file() else r.stderr.splitlines()
        debut = next((i for i, l in enumerate(lignes) if l.startswith('! ') or re.search(r'\.tex:\d+:', l)), None)
        erreurs = [l[:200] for l in lignes[debut:debut + 4]] if debut is not None else []
        return erreurs[:6] or lignes[-6:] or ['compilation impossible']


def rangement():
    r = {}
    for l in (ROOT / 'systeme' / 'outils' / 'rangement.txt').read_text(encoding='utf-8').splitlines():
        c = [x.strip() for x in l.split('|')]
        if len(c) == 3 and not l.startswith('#'):
            r[nfc(c[0])] = (c[1], c[2])
    return r


def dossier(etagere):
    """Le dossier de la matière, qu'il porte un numéro d'ordre ou non (« 4 - Algèbre » pour « Algèbre »)."""
    nom = lambda s: re.sub(r'^\d+\s*[-_.)]\s*', '', nfc(s)).strip().lower()
    biblio = ROOT / 'bibliotheque'
    return next((d for d in sorted(biblio.iterdir()) if d.is_dir() and nom(d.name) == nom(etagere)), biblio / etagere)


def main():
    cours, publier = choisir()
    print('Publication' if publier else 'Essai, rien ne sera publié', ':', ', '.join(c.name for c in cours))
    sortie = ROOT / '_pdf'
    sortie.mkdir(exist_ok=True)
    places, echecs = rangement(), []
    for d in cours:
        if publier and (bloquant := controler(d)):
            echecs.append(d.name)
            print(f'::error::{d.name} : contrôle à corriger, pas publié')
            print('\n'.join(bloquant))
            noter(d, 'PDF non publié : le contrôle a trouvé les points à régler listés en haut.')
            continue
        etagere, titre = places.get(nfc(d.name), ('Nouveaux cours', d.name))
        erreurs = compiler(d, sortie / f'{titre}.pdf')
        if erreurs:
            echecs.append(d.name)
            print(f'::error::{d.name} : {erreurs[0]}')
            print('\n'.join(erreurs))
            if publier:
                noter(d, 'PDF non publié, la compilation a échoué :\n\n```\n' + '\n'.join(erreurs) + '\n```')
            continue
        print(f'{d.name} : PDF fabriqué ({(sortie / f"{titre}.pdf").stat().st_size // 1024} Ko)')
        if publier:
            cible = dossier(etagere)
            cible.mkdir(parents=True, exist_ok=True)
            shutil.copy(sortie / f'{titre}.pdf', cible / f'{titre}.pdf')
            noter(d, f'PDF publié : bibliotheque/{cible.name}/{titre}.pdf')
    if echecs:
        sys.exit('Échec : ' + ', '.join(echecs))


if __name__ == '__main__':
    main()
