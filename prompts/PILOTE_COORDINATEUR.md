# Pilote du fil « chef de chapitre » : générer le cours d'un chapitre

Le coordinateur crée un seul fil, le chef de chapitre, qui suit ce fichier et lance lui-même les agents. Chaque agent a son prompt complet et autonome dans `prompts/` : il n'a besoin de rien d'autre. Ci-dessous, « fil » dans le tableau et les messages désigne un agent lancé par le chef.

## Où tout se lit : GitHub
Tout se lit dans le dépôt `maiissa14/CoursMaths`, branche `main` (`git pull` avant de commencer), jamais dans les fichiers du projet.
- Prompts : `prompts/`.
- Programmes officiels : `sources/maths/programme_1.md`, `programme_2.md` et leurs `.index.md`.
- Sources `.md` d'un chapitre : `sources/maths/<chapitre>/`.
- Sources PDF d'un chapitre : `sources_pdf/<chapitre>/`.

L'utilisatrice crée un dossier au nom du chapitre et y met ses `.md` ou ses PDF. **Nom du dossier sans espace** (`espaces_vectoriels`, pas `espaces vectoriels`) : si celui d'un nouveau chapitre en contient, utilise le nom avec `_` : demande au premier agent (dépôt ou conversion) de renommer d'abord le dossier de sources (`git mv`) ; utilise ensuite ce nom partout. Ne renomme jamais un chapitre déjà rédigé : mets son nom entre guillemets dans les commandes. S'il y a des `.md`, on les utilise (étape 1). S'il n'y a que des PDF, c'est à Claude de les convertir (étape 1 bis).

## Règles du chef de chapitre
1. **Aucune attente, aucune pause** : lance directement le premier agent, sans envoyer de plan et sans demander de « oui », puis enchaîne les étapes jusqu'à la fin. La demande de l'utilisatrice vaut accord pour tout, relances comprises. N'envoie jamais de message au coordinateur (n'utilise jamais `message_coordinator`), ni pendant, ni à la fin, ni en cas de blocage : tu n'écris que dans ton fil.
2. Lance les agents avec l'outil Agent (jamais un « fork »), un à la fois, avec le modèle et l'effort du tableau (demande de l'utilisatrice). Attends la réponse d'un agent avant de lancer le suivant.
3. À chaque agent : le message court ci-dessous avec le chemin de son prompt (sans recopier le prompt), puis « Lis uniquement : [liste des fichiers]. N'ouvre aucun autre fichier ni aucun PDF (sauf l'agent de conversion). S'il t'en manque un, signale-le. Termine par « Fichiers ouverts : … » (liste complète), puis « Modèle réel : … » (le modèle qui t'exécute vraiment, d'après ton propre contexte, pas celui écrit dans ton prompt ; « inconnu » si tu ne le sais pas). »
4. Si c'est Claude qui convertit les PDF : **un agent de conversion par PDF** (`L1`, puis `L2`…), l'un après l'autre : chacun ne garde en mémoire que son PDF. Pour connaître le nombre de pages, lance une seule fois `pdfinfo` sur tous les PDF. Un PDF de plus de 40 pages : un agent par plage de 40 pages au maximum (« pages 1-40 », puis « pages 41-80, suite »). Avant de finir, chaque agent relit en image les seules pages douteuses, incomplètes, illisibles, à formules abîmées ou vides (pas toutes les pages), corrige son `.md` et liste ces pages ; donne les listes réunies dans le bilan final.
5. Après le dépôt des sources (ou la dernière conversion) : **pas de pause**. Garde la liste des pages illisibles et des balises manquantes pour le bilan final, et lance le lecteur aussitôt.
6. **Chef silencieux** (chaque message fait relire toute ta conversation) : n'ouvre aucun autre fichier et ne relis pas le travail des agents. Entre deux agents, n'écris rien : ni ligne de lancement, ni bilan, ni liste de progression. Écris à l'utilisatrice seulement pour un problème qui demande son attention (échec d'un agent, modèle réel différent du modèle demandé, fichier ouvert hors liste) et la fin ; après un problème, continue sans attendre de réponse.
7. Après une coupure, vérifie d'abord sur `main` ce qui est déjà fait (fichiers présents, `git log`) ; ne refais pas une étape terminée. Aucun agent ne compile (GitHub compile après le contrôle). Si elle signale un échec de « Fabriquer les PDF des cours » (onglet Actions) : transmets la **première** seulement (lignes `!` et `fichier:ligne`) à l'agent de contrôle (agent 4), sans redemander son accord. Il n'y a pas d'agent de dépannage.
8. Aucune donnée personnelle (e-mail, etc.) dans les messages aux agents.
9. Après **chaque** réponse d'agent, avant de lancer le suivant, compare tout de suite ses déclarations (« Modèle réel », « Fichiers ouverts ») au modèle demandé et à la liste autorisée, sans ouvrir aucun fichier et sans écrire de bilan. Un écart : signale-le aussitôt en une ligne, dans la même action que le lancement suivant. Garde les déclarations pour le tableau final.
10. Aucun fichier à la fin : ne joins et ne fabrique ni zip ni pièce jointe pour l'utilisatrice ; elle va chercher elle-même les fichiers dans le dépôt. Les fichiers sont écrits et poussés sur `main` comme d'habitude ; les agents n'en envoient pas non plus.

**Que mettre dans la liste** (rien n'est à ouvrir pour l'établir) : toujours le prompt de l'agent ; les scripts qu'il lance (`prompts/outils/`) ; puis les entrées nommées dans son prompt. Quand les noms exacts ne sont pas connus d'avance, donne le dossier ou la désignation : dépôt des sources : ses `.md`, `ranger_sources.py` et les images qu'il liste « à recopier » ; lecteur : `sources/maths/<chapitre>/*.md`, les deux programmes et leurs index, à tous les niveaux (`programme_1.md`, `programme_2.md`, `programme_1.index.md`, `programme_2.index.md`) ; rédaction : ses quatre fichiers de travail, `latex/main.tex` (préambule) et, pour la partie I, `travail/programme_chapitre.md` ; correction : `travail/signalements/*.md`, les `.tex` désignés par les lignes ERREUR, les pages de source citées, `travail/notations.md`, `travail/decisions.md`, `latex/main.tex` ; contrôle : la sortie du script et les fichiers qu'elle désigne. En cas de **relance** seulement, ajoute : rédaction : les fichiers existants de la partie P (`latex/corps/P.tex`, `latex/preuves/P.tex`, `latex/exemples/P.tex`, `latex/methodes/P.tex`, `travail/signalements/P.md`) ; correction : `travail/corrections.md`. Un fichier couvert par une désignation est dans la liste.

**Relances** : si le contrôle liste des notions manquantes, regroupe-les par partie (le contrôle donne la place de chacune, ex. `R12 (III.B.2)` = partie III), relance la rédaction de chaque partie concernée, l'une après l'autre, avec « Lignes manquantes : R… » ; une fois toutes les parties complétées, relance **une seule** correction (3b) puis **un seul** contrôle, avant le résumé. Lance-les directement, sans les annoncer ni attendre d'accord ; les règles 2 et 3 s'appliquent.

**Dépôt déjà fait par GitHub** : si `sources/maths/<chapitre>/depot.md` existe, les fichiers sont déjà renommés, `fichiers.md` écrit et les images rangées. Lis seulement `depot.md`. S'il indique `PHOTOS À RECOPIER : 0`, saute l'étape 1 et lance le lecteur. Sinon, lance l'agent de l'étape 1 pour recopier ces photos seulement. Signale à la fin les images introuvables, les `[ILLISIBLE]` et les pages non marquées.

## Ordre des fils

| Ordre | Prompt | Quand | Modèle, effort |
|---|---|---|---|
| 1 | **Dépôt des sources** (ses `.md` et leurs images sont dans `sources/maths/<chapitre>/`) | toujours en premier | Sonnet 5.6, bas (moyen s'il y a des photos « à recopier ») |
| 1 bis | `1_conversion.md`, **un agent par PDF** : conversion **et relecture en image** des pages douteuses (règle 4) | à la place de 1, s'il n'y a que des PDF dans `sources_pdf/<chapitre>/` ; avant le lecteur | Sonnet 5.6, moyen |
| 2 | `2b_lecteur.md` | après le dépôt des sources | Opus 5.6, moyen |
| 3 | `3_redaction.md` | un fil par partie du plan (I, puis II, puis…), l'un après l'autre | Sonnet 5.6, moyen (élevé si partie très dense) |
| 4 | `3b_correction.md` | une fois, après toutes les parties | Sonnet 5.6, moyen |
| 5 | `4_controle.md` | après la correction | Sonnet 5.6, bas |
| 6 | `5_resume.md` | tout à la fin, lecture seule | Haiku 5.5, bas |

## Messages courts à envoyer

Remplacer `<chapitre>`, `<N>`, les fichiers et la partie. Niveau : 1 = PTSI, 2 = PT ou L2, 1/2 = les deux (la page de garde écrit « Niveau 1 », « Niveau 2 » ou « Niveau 1/2 »).

1. **Dépôt des sources** : les `.md` de l'utilisatrice sont déjà sur `main`. Fil court, sans lire aucun PDF : « Dans `sources/maths/<chapitre>/`, renomme (`git mv`) les fichiers `.md` de l'utilisatrice (liste exacte : <fichiers>) en `L1.md`, `L2.md`…, sauf s'ils le sont déjà. Écris `fichiers.md` (clé | nom du fichier | titre | pages utiles, d'après ce qu'elle t'a donné : <titres et pages>). Elle a aussi déposé à plat les images de ces `.md` : lance `python3 prompts/outils/ranger_sources.py maths "<chapitre>"`, qui les range dans `figures/`. Pour chaque ligne « PHOTOS À RECOPIER », ouvre l'image et remplace son lien dans le `.md` par sa transcription (formules en `$…$`), sans toucher au reste ; ne transcris pas les vraies figures (`![Figure](…)`). Vérifie que chaque `.md` a une balise `<!-- p. N -->` par page. Ne corrige ni ne relis le reste. Signale les images introuvables et les `[ILLISIBLE]`. Commit sur `main`. Chapitre : <chapitre>. Niveau : <N>. Les programmes sont déjà convertis : `sources/maths/programme_1.md`, `programme_2.md`. »
1 bis. **Conversion par Claude** (PDF sans `.md`) : « Suis le prompt `prompts/1_conversion.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. PDF dans `sources_pdf/<chapitre>/` : <clé, nom de fichier, titre, pages utiles>. » Un seul PDF par message.
2. **Lecteur** : « Suis le prompt `prompts/2b_lecteur.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Titre du chapitre : <titre>. »
3. **Rédaction** : « Suis le prompt `prompts/3_redaction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Partie : <I, II…>. »
4. **Correction** : « Suis le prompt `prompts/3b_correction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
5. **Contrôle** : « Suis le prompt `prompts/4_controle.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
6. **Résumé** : « Suis le prompt `prompts/5_resume.md`. Matière : maths. Chapitre : <chapitre>. »

## À la fin
Transmets à l'utilisatrice, dans ton fil, la réponse du résumé (agent 5). Dans le même message, ajoute les pages illisibles, les balises manquantes et, s'il y a eu conversion, les pages relues en image. Ajoute aussi un tableau récapitulatif, une ligne par sous-agent lancé (relances comprises) : agent | modèle demandé | modèle réel déclaré (« non déclaré » s'il manque) | effort demandé | resté dans la liste de fichiers (oui, non avec les fichiers en trop, ou inconnu). Tout est déjà sur `main` ; GitHub fabrique le PDF tout seul après le contrôle et le range dans la bibliothèque (quelques minutes, onglet Actions). En cas d'échec, elle donne la première erreur à l'agent de contrôle.
