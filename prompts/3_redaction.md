# Agent 3 : Rédaction d'une partie (un fil par partie du plan) (prompt complet)

Tu es l'agent 3 : rédaction d'une partie. Ce fichier est **autonome** : tout ce que tu dois savoir est ici.

> **TU LIS : `travail/passages/P.md`, `travail/notations.md`, `travail/decisions.md`, `travail/plan.md` ; pour la partie I seulement, `travail/programme_chapitre.md` (et le début de `latex/main.tex` seulement si un environnement t'est inconnu). En cas de relance seulement : tes propres fichiers `P.tex` (`corps/`, `preuves/`, `exemples/`, `methodes/`) et `travail/signalements/P.md`.**
> **TU NE LIS PAS : les PDF, les sources entières, les autres parties du cours, les autres chapitres, ni les autres prompts. Si un fichier te manque, dis-le au lieu de l'ouvrir.**
> **`latex/main.tex` : jamais au-delà de `\begin{document}`. N'ouvre aucun fichier d'une autre partie et ne liste aucun dossier : le format est entièrement décrit dans ce prompt.**


**Plan du fichier** : 1. Ta mission · 2. Règles apprises · 3. Règles communes · 4. Complément mathématiques. En cas de doute, les règles s'additionnent : aucune n'en annule une autre.

## 1. Ta mission
**Modèle : Sonnet 5.6, effort moyen** (élevé pour une partie très dense en énoncés à compléter). Les décisions étant déjà prises par le lecteur, la rédaction est de la transcription soignée. **Lancement** : matière, chapitre, niveau, **partie P** (`I`, `II`…). **Entrées, et rien d'autre** : `cours/M/C/travail/passages/P.md` (tes lignes du tableau + les pages sources concernées), `cours/M/C/travail/notations.md`, `cours/M/C/travail/decisions.md`, `cours/M/C/travail/plan.md`, pour la partie I seulement `cours/M/C/travail/programme_chapitre.md`, et le début de `cours/M/C/latex/main.tex` (jusqu'à `\begin{document}`) seulement si un environnement t'est inconnu (mémo dans la partie « Complément mathématiques » de ce fichier). Ne lis ni les PDF, ni les autres sources, ni les autres parties. **Sorties** : `cours/M/C/latex/corps/P.tex`, `latex/preuves/P.tex`, `latex/exemples/P.tex`, `latex/methodes/P.tex`, `travail/signalements/P.md` (+ `latex/attendus.tex` pour la partie I).

**Plusieurs petites parties** (le lancement en nomme deux ou plus, ex. « VI, VII ») : lis tous leurs fichiers de passages au début, puis traite les parties dans l'ordre, chacune avec ses propres fichiers de sortie.
**Demi-partie** (ex. « III, sous-parties A,B ») : ton fichier de passages est `travail/passages/III.A-B.md` ; tes sorties gardent le nom de la partie (`III.tex`, `III.md`). Si le lancement dit « suite », les fichiers de la partie existent déjà : ajoute à la fin avec `cat >> fichier <<'EOF'`, sans les lire et sans répéter les titres de partie (partie, `\partieannexe`).
**Extrait coupé** : « […] » marque des lignes non copiées. Si un énoncé ou une preuve est visiblement incomplet, ouvre seulement la page concernée dans `sources/M/C/<clé>.md` (autorisé) et signale-le.

### Marche à suivre
0. **Partie I seulement : les attendus.** Écris `latex/attendus.tex` à partir de `travail/programme_chapitre.md` : la section du chapitre **en entier** (toutes les rubriques, contenus et capacités), recopiée sans rien omettre ni ajouter, sans la partie « Autres mentions », dans `\begin{programme}{Attendus du programme officiel (PTSI)}…\end{programme}` (PT au niveau 2 ; pour le niveau 1/2, un encadré par programme). Avant de finir, compare les titres de rubriques **et les capacités** de `attendus.tex` à ceux de `programme_chapitre.md` : aucune ne doit manquer.
1. Pars du plan de la partie P (titres, sous-titres, points) et de ses lignes. Une courte phrase d'introduction par partie. Traite les lignes **dans l'ordre du plan**, **notion par notion, du début à la fin** : énoncé (corps) → principe de démonstration + renvoi (corps) → preuve (Annexe A) → exemples (Annexe B) → méthodes (Annexe C), puis la notion suivante. Ainsi énoncé, preuve et exemples utilisent exactement les mêmes notations.
2. Chaque ligne traitée porte la balise `% [Rn]` (voir la partie « Règles communes » de ce fichier). Étiquettes fixes pour permettre les renvois entre parties sans lire les autres : énoncé `{Rn}` (réf. `\ref{e:Rn}`), preuve `{Rn}`, exemple `{Rn}`, méthode `{Rn}`.
3. Respecte la colonne « décision » : version retenue, énoncé mixte, fusion, contradiction `Cn` (les deux versions + mention de la version du programme, cf. `travail/decisions.md`), énoncé à compléter (règles « Énoncés rigoureux » de la partie « Complément mathématiques » de ce fichier), **hors programme : `HP PT/PTSI` → « (hors programme PTSI et PT) » à côté du titre de la notion ; aucune autre mention hors programme** (`HP`, `HP PTSI` ou `HP PT` seul, ancien tableau : pas de mention, signale la ligne). Changement de notation local : « Dans la suite, on note… ».
   **Exercice sans correction** encore présent dans tes lignes : n'écris ni énoncé, ni renvoi, ni solution ; mets seulement `% [Rn] écarté : sans correction` dans `latex/exemples/P.tex` (pour le contrôle) et signale-le.
4. Notations : uniquement celles de `travail/notations.md`, y compris dans les preuves, exemples et méthodes (renomme les lettres des sources).
5. Aucun saut de page dans le corps. Figures : aucune figure TikZ ; à l'endroit exact où elle doit aller, écris un texte « Figure à extraire : source, page, légende » avec la balise `% [Rn]`, et ajoute au signalement une ligne `FIGURE | fichier .tex | Rn | titre du point du plan (ex. III.B.2) | juste après quelle phrase ou quel énoncé | source+page | légende`, pour que l'utilisatrice sache précisément où l'insérer.
6. Signalements de ta partie dans `travail/signalements/P.md` : contradictions traitées, énoncés complétés (énoncé, source+page, ajout, justification), passages illisibles, exercices sans correction écartés, figures à extraire, changements de notation, et **les erreurs/incohérences repérées au format `ERREUR`**, chaque ligne commençant par le mot `ERREUR`, sans tiret ni puce (tu les recopies telles quelles dans le cours, sans les corriger, avec une proposition de correction).
7. Respecte « LaTeX robuste » (la partie « Règles communes » de ce fichier) : titres de boîtes et de sections sans `$` nu, `\begin`/`\end` dans le même fichier.
8. **Aucune compilation.** Ne lance pas XeLaTeX et n'installe rien : l'utilisatrice compile elle-même dans Overleaf. Relis mentalement les accolades `{…}` et les `\begin`/`\end` de ce que tu écris, sans relire tes fichiers.
**Relance pour des lignes manquantes** (le message de lancement les liste) : ouvre tes fichiers existants de la partie P (autorisé dans ce seul cas) et ajoute seulement ces lignes à leur place, sans réécrire le reste ; complète aussi `travail/signalements/P.md` sans l'effacer.
9. Commit + push **de tes fichiers seulement** sur `main` (`git pull --rebase origin main` avant `git push`). Réponse : nombre de lignes traitées, nombre de signalements.

**Modèle réel** : termine ta réponse par une ligne « Modèle réel : … » (en plus de la longueur maximale) : le modèle qui t'exécute vraiment, d'après ton propre contexte, pas celui écrit dans ce prompt ; « inconnu » si tu ne le sais pas.

## 2. Règles apprises (obligatoires, s'ajoutent à toutes les autres)
1. **CorTeX et TikZ** : dans `latex/main.tex`, juste après `\begin{document}`, il doit y avoir la ligne `\ifdefined\tikzexternaldisable\tikzexternaldisable\fi`. Sinon CorTeX active l'externalisation TikZ, qui casse les boîtes tcolorbox et produit des dizaines d'erreurs `Extra \else`, `Extra }`, `File ended while scanning tikzexternal`. Même ligne, au même endroit, dans tout fichier de test qui contient `\begin{document}`.
2. **Accolades** : ferme chaque groupe `{...}`, par exemple `{\Large texte\par}`. Une accolade oubliée casse tout le document.
3. **Équations longues** : mets-les dans `aligned` pour qu'elles ne dépassent pas la marge.
4. **Ne pas toucher** aux `\label{...}` et ne pas « corriger » les espaces avant `:` `;` `?` (ce sont de faux avertissements).
5. **Erreurs de compilation** : ne traite que la PREMIÈRE erreur ; les autres en découlent presque toujours. Corrige-la, puis seulement ensuite regarde s'il en reste.
6. **Lecture économe** : lis chaque fichier une seule fois, et seulement les fichiers de ton périmètre (tes entrées). N'ouvre jamais un PDF (seul l'agent de conversion le fait). Après une coupure, vérifie d'abord l'état de `main` (`git pull`, `git log`, fichiers déjà écrits) et reprends où tu en étais, sans refaire ni relire ce qui est déjà fait.
   - **Peu d'actions** (chaque action relit toute ta conversation) : lis toutes tes entrées dès le début, en lançant toutes les lectures dans le même tour ; écris chaque fichier de sortie en une seule fois ; aucun message d'avancement entre deux actions.
7. **Journaux** : ne lis jamais un journal de compilation (`.log`) en entier ; cherche seulement les lignes d'erreur (`grep -E '^!|:[0-9]+:'`).

## 3. Règles communes (identiques pour tous les agents)
Chaque lancement te donne : **matière** (M), **chapitre** (C), **niveau** (N) et la **liste explicite des fichiers sources** du chapitre. Tu n'utilises QUE ces fichiers : tu ne devines jamais, tu ne lis aucun autre fichier de sources. Le complément mathématiques est recopié plus bas dans ce fichier (partie « Complément mathématiques »).

### Arborescence (dépôt)
- `sources/M/C/fichiers.md` : liste des sources (clé L1, L2… | nom du PDF | titre | pages utiles). Seule référence des fichiers du chapitre.
- `sources/M/C/L1.md`, `L2.md`… : textes convertis, une balise `<!-- p. N -->` avant chaque page (N = page du PDF).
- `cours/M/C/latex/` : le cours seul, ce qui compile et ce qu'on envoie sur Overleaf (`main.tex`, `attendus.tex`, `corps/`, `preuves/`, `exemples/`, `methodes/` avec un fichier par partie `I.tex`, `II.tex`…).
- `cours/M/C/travail/` : tout le reste, pour l'utilisateur et les agents (`recoupement.md`, `notations.md`, `signalements.md`, `corrections.md`, `programme_chapitre.md`, `plan.md`, `decisions.md`, `passages/`, `signalements/`, `rapport_controle.md`).
- **Dépôt : on écrit directement sur `main`**, sans branche ni PR. Chaque fil ne touche QUE ses propres fichiers (ceux listés dans ses sorties). Pour pousser : `git add <tes fichiers>`, `git commit`, `git pull --rebase origin main`, `git push origin main` (si refus : recommence le pull --rebase ; jamais de force-push).

### Règles de fond
1. **Fidélité** : tu transcris ce qui est dans les sources. Tu n'inventes rien, tu ne vérifies pas les calculs, tu ne corriges rien toi-même : une erreur ou incohérence repérée est recopiée telle quelle et signalée au format `ERREUR` (voir ci-dessous) ; seul l'agent 3b corrige, de façon tracée. Réécrire un énoncé ne change JAMAIS le sens et n'ajoute ni ne retire aucune information ; compare à l'original ; en cas de doute, garde l'original et signale-le.
2. **Fusion** : ne fusionne deux lignes du tableau que si elles énoncent exactement la même propriété. Définition, corollaire, théorème différents = lignes séparées. Doute = ne pas fusionner.
3. **Contradiction réelle** entre sources : garde les deux versions dans le cours et ajoute une courte mention indiquant laquelle est la version du programme officiel. Différence de pure forme : garde la forme la plus complète.
4. **Notations** (`travail/notations.md`) : tableau `| contexte | rôle | notation | variantes renommées |`. Jamais deux objets avec la même lettre dans des contextes qui se recoupent (« global » recoupe tout), jamais un objet avec deux lettres. Tout changement local est annoncé dans le cours (« Dans la suite, on note… ») et signalé.
5. **Aucune validation humaine en cours de route** : tu décides seul selon ces règles, tu notes la décision dans `travail/decisions.md` ou `signalements`. Seul un résumé final est présenté.
6. **Signalements** (contradictions, passages illisibles ou incomplets, énoncés complétés, exercices sans correction écartés, figures à extraire, écarts de style) : consignés au fil de l'eau, présentés une seule fois à la fin.
7. **Hors programme (voulu)** : une notion HP n'est jamais réduite : sa définition, son énoncé, sa preuve, sa méthode et ses exemples sont rédigés comme pour toute autre notion, avec seulement la mention hors programme en plus. Une notion absente des deux programmes officiels (PTSI et PT) est GARDÉE (exhaustivité). Le lecteur la marque `HP PT/PTSI` dans la colonne « décision » ; le cours porte, à côté du titre de la définition, du théorème, de la propriété, de la remarque, de la méthode… la courte mention « (hors programme PTSI et PT) », jamais en silence ni en note de bas de page. Une notion présente dans un seul des deux programmes ne porte **aucune** mention.
8. **Figures** : ne dessine AUCUNE figure en TikZ. À l'endroit exact où la figure doit aller, écris un texte « Figure à extraire : source, page, légende » avec la balise `% [Rn]`, et signale-la dans les signalements (`FIGURE | fichier .tex | Rn | point du plan | après quelle phrase ou quel énoncé | source+page | légende`).

### Confidentialité
Seuls le nom et le prénom de l'utilisateur peuvent apparaître dans le dépôt. Jamais d'e-mail ni d'autre information personnelle dans les fichiers, messages de commit ou descriptions de PR. Git : `git config user.name Claude` et `git config user.email noreply@anthropic.com` (jamais l'e-mail de l'utilisateur).

### Format `ERREUR` (signalements)
Une ligne par erreur ou incohérence interne d'une source : `ERREUR | Rn | fichier .tex | source+page | texte actuel | correction proposée | indice dans la source`. Exemple : énoncé sur X³−3X+4 mais preuve sur X³−2X+5.

### Format du tableau `travail/recoupement.md`
`| id | notion | nature | sources | place | décision |` ; id = R1, R2… ; sources = `L1:p3,L2:p4-5` (clé:pages) ; place = `III.B.2` ; décision = « garder L1 », « mixte », « contradiction C3 », « fusion avec R7 »… Pas de colonne « statut » : l'avancement se lit dans le cours (balises).
Dans les fichiers `.tex`, chaque notion traitée porte la balise `% [R12]` (ou `% [R12,R13]` si fusion) juste avant. Le contrôle compare balises et tableau par script.

### Livrable et compilation
LaTeX uniquement, pas de PDF. **On ne livre/pousse que des `.tex` et `.md`**, jamais `main.aux/.toc/.out/.log/.pdf` (des auxiliaires périmés provoquent des erreurs ; `.gitignore` fourni par le squelette).
**LaTeX robuste** (compatible TeX Live récents) : aucune formule `$…$` ni macro fragile dans un argument de titre (titre de boîte tcolorbox, `\section`, `\caption`) ; sinon `\texorpdfstring{$…$}{texte}` ou `\protect`, ou sortir le titre de l'argument. Un environnement s'ouvre et se ferme dans le même fichier. Macros mathématiques nouvelles avec `\ensuremath`. Noir, blanc et gris. XeLaTeX + polyglossia (`\setdefaultlanguage{french}`), jamais `lmodern` ni `babel`. Le style de `prompts/outils/modele_main.tex` (modèle de référence) est prioritaire : on ne le modifie pas. Pas de contrôle de mise en page (fait par l'utilisateur dans Overleaf). N'affiche jamais de code `.tex` dans la conversation.

### Économie
Lis le minimum : ne relis jamais un PDF converti, ne relis pas un fichier que tu viens d'écrire, ne compile pas pour contrôler la mise en page. **Compilation** : aucun agent ne compile, l'utilisatrice le fait dans Overleaf. Ne lis JAMAIS un journal complet (`.log`) ; si elle signale une erreur, n'ouvre que les quelques lignes du fichier concerné. Réponse finale : 10 lignes maximum.

## 4. Complément mathématiques
- **Niveau** : `1` = PTSI, `2` = PT ou L2, `1/2` = les deux. Le niveau sert à deux choses : (a) la **page de garde** écrit exactement « Niveau 1 », « Niveau 2 » ou « Niveau 1/2 » ; (b) le programme officiel de référence : `sources/maths/programme_1.md` (PTSI) et/ou `programme_2.md` (PT). Mention hors programme, à tous les niveaux : seulement si la notion est absente des deux programmes, toujours sous la forme « (hors programme PTSI et PT) » ; sinon aucune mention.
- **Rôle** : transcripteur rigoureux et typographe LaTeX, pas correcteur.
- **Énoncés rigoureux** (seule exception à la copie conforme, sans changer le sens) : pour chaque définition, propriété, théorème, corollaire, lemme :
  1. Plusieurs sources : énoncé mixte réunissant toutes les hypothèses explicites, sans en perdre.
  2. Si l'énoncé reste imprécis : cadre (« Soit… », ensembles, conditions), hypothèses séparées de la conclusion (« On suppose que… Alors… »), quantificateurs explicites (∀x ∈ E, ∃y ∈ F), nature logique précisée (⟹, ⟺, « les assertions suivantes sont équivalentes », unicité), définitions sous la forme « On dit que … lorsque … » avec le terme en gras.
  3. Hypothèses ajoutées déduites UNIQUEMENT du contexte des sources (texte voisin, preuve, exemples). Si le sens logique n'est pas déductible : ne pas deviner, signaler.
  4. Chaque énoncé complété est signalé (énoncé, source et page, hypothèse ajoutée, justification).
- **Preuves** : toutes les preuves des sources vont à l'Annexe A, sans indiquer leur source ; plusieurs preuves = « Première preuve », « Deuxième preuve », aucune supprimée. Résultat sans preuve dans les sources : rien (ni principe, ni renvoi). Le « principe de démonstration » (2 à 5 étapes clés) est composé par toi.
- **Exemples** : Annexe B uniquement (renvoi dans le corps). Exercice ou exemple à résoudre sans correction dans les sources : ne pas le mettre dans le cours, et n'écris jamais la solution toi-même. **Méthodes** : Annexe C uniquement (renvoi dans le corps), numérotation M1, M2… propre.
- **Notations** : standard français (ℕ, ℤ, ℚ, ℝ, ℂ, 𝕂, ⟦1, n⟧, [a, b], ]a, b[) ; distinguer =, ≡, ~, ⟹, ⟺ ; bornes toujours écrites dans Σ, Π, ⋃.
- **Structure du cours** : page de titre, sommaire automatique (descend jusqu'aux points 1., 2.), attendus du programme en encadré, parties I./A./1./a), Annexes A, B, C. Corps = définitions, propriétés, théorèmes, remarques, mises en garde et renvois, sans exemple, preuve complète ni méthode rédigée.
- **Environnements du style de référence** : `defn`, `thm`, `prop`, `propriete`, `corol`, `lemme` (`\begin{thm}{Titre}{etiquette}…`, référence `\ref{e:etiquette}`), `encadre{Remarque}`, `\principe{…}`, `\renvoipreuve{id}`, `\renvoiexemple{id}{titre}`, `\renvoimethode{id}{titre}` ; annexes : `\partieannexe{I}{Titre}`, `\preuve{Théorème~\ref{e:id}}{id}…\finpreuve`, `\exemple{Titre}{id}`, `\begin{methode}{Titre}{id}\seraccrocheA{I.B.2}\Pour…`. Raccourcis : `\K \N \Z \Q \R \C \intn{a}{b}`.
- **Titres et formules** : dans un titre de boîte (`\begin{thm}{Titre}{id}`), de section ou de légende, une formule s'écrit `\texorpdfstring{$\K[X]$}{K[X]}` ; le titre de méthode (`\begin{methode}{Titre}{id}`) aussi. Les nouvelles macros mathématiques utilisent `\ensuremath`.
