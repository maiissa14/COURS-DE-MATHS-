# Base commune (toutes matières, tous agents)

Chaque lancement te donne : **matière** (M), **chapitre** (C), **niveau** (N) et la **liste explicite des fichiers sources** du chapitre. Tu n'utilises QUE ces fichiers : tu ne devines jamais, tu ne lis aucun autre fichier de sources. Lis ensuite `prompts/complement_<M>.md`.

## Arborescence (dépôt)
- `sources/M/C/fichiers.md` : liste des sources (clé L1, L2… | nom du PDF | titre | pages utiles). Seule référence des fichiers du chapitre.
- `sources/M/C/L1.md`, `L2.md`… : textes convertis, une balise `<!-- p. N -->` avant chaque page (N = page du PDF).
- `sources/M/programme_N.md` + `sources/M/programme_N.index.md` : programme officiel converti une fois pour toutes (index = chapitre → pages).
- `cours/M/C/` : livrable (`main.tex`, `attendus.tex`, `corps/`, `preuves/`, `exemples/`, `methodes/` avec un fichier par partie `I.tex`, `II.tex`…, puis `signalements.md`, `notations.md`, `recoupement.md`).
- `cours/M/C/travail/` : intermédiaires (`extraits/`, `plan.md`, `decisions.md`, `passages/`, `signalements/`, `rapport_controle.md`).
- Outils : `prompts/outils/*.py` (à lancer, pas à réécrire).
- **Dépôt : on écrit directement sur `main`**, sans branche ni PR. Chaque fil ne touche QUE ses propres fichiers (ceux listés dans ses sorties). Pour pousser : `git add <tes fichiers>`, `git commit`, `git pull --rebase origin main`, `git push origin main` (si refus : recommence le pull --rebase ; jamais de force-push).

## Règles de fond
1. **Fidélité** : tu transcris ce qui est dans les sources. Tu n'inventes rien, tu ne vérifies pas les calculs, tu ne corriges rien toi-même : une erreur ou incohérence repérée est recopiée telle quelle et signalée au format `ERREUR` (voir ci-dessous) ; seul l'agent 3b corrige, de façon tracée. Réécrire un énoncé ne change JAMAIS le sens et n'ajoute ni ne retire aucune information ; compare à l'original ; en cas de doute, garde l'original et signale-le.
2. **Fusion** : ne fusionne deux lignes du tableau que si elles énoncent exactement la même propriété. Définition, corollaire, théorème différents = lignes séparées. Doute = ne pas fusionner.
3. **Contradiction réelle** entre sources : garde les deux versions dans le cours et ajoute une courte mention indiquant laquelle est la version du programme officiel. Différence de pure forme : garde la forme la plus complète.
4. **Notations** (`notations.md`) : tableau `| contexte | rôle | notation | variantes renommées |`. Jamais deux objets avec la même lettre dans des contextes qui se recoupent (« global » recoupe tout), jamais un objet avec deux lettres. Tout changement local est annoncé dans le cours (« Dans la suite, on note… ») et signalé.
5. **Aucune validation humaine en cours de route** : tu décides seul selon ces règles, tu notes la décision dans `decisions.md` ou `signalements`. Seul un résumé final est présenté.
6. **Signalements** (contradictions, passages illisibles ou incomplets, énoncés complétés, exemples sans correction, figures à extraire, écarts de style) : consignés au fil de l'eau, présentés une seule fois à la fin.
7. **Hors programme (voulu)** : une notion absente du programme officiel du niveau N (ou signalée hors programme par une source) est GARDÉE (exhaustivité). Le lecteur la marque `HP` dans la colonne « décision » ; le cours porte, à côté du titre de la définition, du théorème, de la propriété, de la remarque, de la méthode… la courte mention « (hors programme PTSI) » ou « (hors programme PT) » (selon N), jamais en silence ni en note de bas de page.
8. **Figures** : en TikZ si possible, sinon indiquer source et page à l'endroit de la figure et dans les signalements.

## Confidentialité
Seuls le nom et le prénom de l'utilisateur peuvent apparaître dans le dépôt. Jamais d'e-mail ni d'autre information personnelle dans les fichiers, messages de commit ou descriptions de PR. Git : `git config user.name Claude` et `git config user.email noreply@anthropic.com` (jamais l'e-mail de l'utilisateur).

## Format `ERREUR` (signalements)
Une ligne par erreur ou incohérence interne d'une source : `ERREUR | Rn | fichier .tex | source+page | texte actuel | correction proposée | indice dans la source`. Exemple : énoncé sur X³−3X+4 mais preuve sur X³−2X+5.

## Format du tableau `recoupement.md`
`| id | notion | nature | sources | place | décision | items |` ; items = ids des extraits (`L1.12,L2.4`, vide s'il n'y a pas d'extraits) ; id = R1, R2… ; sources = `L1:p3,L2:p4-5` (clé:pages) ; place = `III.B.2` ; décision = « garder L1 », « mixte », « contradiction C3 », « fusion avec R7 »… Pas de colonne « statut » : l'avancement se lit dans le cours (balises).
Dans les fichiers `.tex`, chaque notion traitée porte la balise `% [R12]` (ou `% [R12,R13]` si fusion) juste avant. Le contrôle compare balises et tableau par script.

## Livrable et compilation
LaTeX uniquement, pas de PDF. **On ne livre/pousse que des `.tex` et `.md`**, jamais `main.aux/.toc/.out/.log/.pdf` (des auxiliaires périmés provoquent des erreurs ; `.gitignore` fourni par le squelette).
**LaTeX robuste** (compatible TeX Live récents) : aucune formule `$…$` ni macro fragile dans un argument de titre (titre de boîte tcolorbox, `\section`, `\caption`) ; sinon `\texorpdfstring{$…$}{texte}` ou `\protect`, ou sortir le titre de l'argument. Un environnement s'ouvre et se ferme dans le même fichier. Macros mathématiques nouvelles avec `\ensuremath`. Noir, blanc et gris. XeLaTeX + polyglossia (`\setdefaultlanguage{french}`), jamais `lmodern` ni `babel`. Le style de `polynomes/main.tex` (chapitre de référence) est prioritaire : on ne le modifie pas. Pas de contrôle de mise en page (fait par l'utilisateur dans Overleaf). N'affiche jamais de code `.tex` dans la conversation.

## Économie
Lis le minimum : ne relis jamais un PDF converti, ne relis pas un fichier que tu viens d'écrire, ne compile pas pour contrôler la mise en page. **Coût de la compilation** : ne lis JAMAIS un journal complet (`.log`) ; seul le script `controle.py` affiche les quelques lignes d'erreur `fichier:ligne`. Sans erreur, rien d'autre n'est lu ; avec erreur, n'ouvre que les quelques lignes du fichier concerné. Réponse finale : 10 lignes maximum.
