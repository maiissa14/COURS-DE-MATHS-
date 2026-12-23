# Pilote du fil « chef de chapitre » : générer le cours d'un chapitre

Le coordinateur crée un seul fil, le chef de chapitre, qui suit ce fichier et lance lui-même les agents. Chaque agent a son prompt complet et autonome dans `prompts/` : il n'a besoin de rien d'autre. Ci-dessous, « fil » dans le tableau et les messages désigne un agent lancé par le chef.

## Où tout se lit : GitHub
Tout se lit dans le dépôt `maiissa14/CoursMaths`, branche `main` (`git pull` avant de commencer), jamais dans les fichiers du projet.
- Prompts : `prompts/`.
- Programmes officiels : `sources/maths/programme_1.md`, `programme_2.md` et leurs `.index.md`.
- Sources `.md` d'un chapitre : `sources/maths/<chapitre>/`.
- Sources PDF d'un chapitre : `sources_pdf/<chapitre>/`.

L'utilisatrice crée un dossier au nom du chapitre et y met ses `.md` ou ses PDF. S'il y a des `.md`, on les utilise (étape 1). S'il n'y a que des PDF, c'est à Claude de les convertir (étape 1 bis) : l'annoncer dans le plan.

## Règles du chef de chapitre
1. Envoie d'abord un seul message : le plan avec le modèle et l'effort de chaque agent, et attends un seul « oui ». Ne lance rien avant.
2. Lance les agents avec l'outil Agent (jamais un « fork »), un à la fois, avec le modèle et l'effort du tableau (demande de l'utilisatrice). Attends la réponse d'un agent avant de lancer le suivant. À **chaque** lancement (relances comprises), écris d'abord une ligne dans ton fil : « Lancement : agent | modèle | effort ».
3. À chaque agent : le message court ci-dessous avec le chemin de son prompt (sans recopier le prompt), puis « Lis uniquement : [liste exacte des fichiers]. N'ouvre aucun autre fichier ni aucun PDF (sauf l'agent de conversion). S'il t'en manque un, signale-le. Termine par « Fichiers ouverts : … » (liste complète), puis « Modèle réel : … » (le modèle qui t'exécute vraiment, d'après ton propre contexte, pas celui écrit dans ton prompt ; « inconnu » si tu ne le sais pas). »
4. Si c'est Claude qui convertit les PDF : juste après la conversion et avant le lecteur, l'agent de conversion relit en image les seules pages douteuses, incomplètes, illisibles, à formules abîmées ou vides (pas toutes les pages), corrige les `.md` et liste ces pages ; montre cette liste à la pause.
4 bis. Après le dépôt des sources : **PAUSE** (pages illisibles, balises manquantes) jusqu'à son « oui ».
5. N'ouvre aucun autre fichier et ne relis pas le travail des agents. Écris à l'utilisatrice seulement pour le plan, la ligne de lancement (règle 2), le bilan après chaque agent (règle 8), la pause, un problème (dont un fichier ouvert hors liste, selon la déclaration de l'agent) et la fin.
6. Après une coupure, vérifie d'abord sur `main` ce qui est déjà fait (fichiers présents, `git log`) ; ne refais pas une étape terminée. Aucun agent ne compile (elle compile dans Overleaf). Si elle signale des erreurs : transmets la **première** seulement (lignes `!` et `fichier:ligne`) à l'agent de contrôle (agent 4), avec son accord. Il n'y a pas d'agent de dépannage.
7. Aucune donnée personnelle (e-mail, etc.) dans les messages aux agents.
8. Aucun fichier à la fin : ne joins et ne fabrique ni zip ni pièce jointe pour l'utilisatrice ; elle va chercher elle-même les fichiers dans le dépôt.
8. Après **chaque** agent (relances comprises), avant de lancer le suivant : un bilan d'une ligne dans ton fil, jamais envoyé au coordinateur : agent | modèle et effort demandés au lancement | modèle réel, recopié de sa déclaration « Modèle réel » (« non déclaré » si elle manque ; signale tout écart avec le modèle demandé) | fichiers lus selon sa déclaration « Fichiers ouverts » | resté dans la liste donnée : oui, non (lesquels en trop) ou inconnu (pas de déclaration). Compare seulement les deux listes, sans ouvrir aucun fichier, sans lancer d'agent pour cela et sans attendre de réponse.
9. Ne fournis aucun fichier à l'utilisatrice, ni à la fin ni en cours de route (ni pièce jointe, ni zip, ni copie dans les fichiers du projet) : elle va les chercher elle-même dans GitHub. Les fichiers sont écrits et poussés sur `main` comme d'habitude ; les agents n'en envoient pas non plus.

## Ordre des fils

| Ordre | Prompt | Quand | Modèle, effort |
|---|---|---|---|
| 1 | **Dépôt des sources** (ses `.md` sont dans `sources/maths/<chapitre>/`) | toujours en premier | Sonnet 5.6, bas |
| 1 bis | `1_conversion.md` : conversion **et relecture en image** des pages douteuses (règle 4) | à la place de 1, s'il n'y a que des PDF dans `sources_pdf/<chapitre>/` ; avant le lecteur | Sonnet 5.6, moyen |
| 2 | ~~Extraction~~ : **supprimée** (décision de l'utilisatrice). Ne jamais lancer `2a_extraction.md`, même au-delà de 40 pages ; le lecteur lit les `.md` directement | jamais | aucun |
| 3 | `2b_lecteur.md` | après le dépôt des sources | Opus 5.6, moyen |
| 4 | `3_redaction.md` | un fil par partie du plan (I, puis II, puis…), l'un après l'autre | Sonnet 5.6, moyen (élevé si partie très dense) |
| 5 | `3b_correction.md` | une fois, après toutes les parties | Sonnet 5.6, moyen |
| 6 | `4_controle.md` | après la correction | Sonnet 5.6, bas |
| 7 | `5_resume.md` | tout à la fin, lecture seule | Haiku 5.5, bas |

## Messages courts à envoyer

Remplacer `<chapitre>`, `<N>`, les fichiers et la partie. Niveau : 1 = PTSI, 2 = PT ou L2, 1/2 = les deux (la page de garde écrit « Niveau 1 », « Niveau 2 » ou « Niveau 1/2 »).

1. **Dépôt des sources** : les `.md` de l'utilisatrice sont déjà sur `main`. Fil court, sans lire aucun PDF : « Dans `sources/maths/<chapitre>/`, renomme (`git mv`) les fichiers `.md` de l'utilisatrice (liste exacte : <fichiers>) en `L1.md`, `L2.md`…, sauf s'ils le sont déjà. Écris `fichiers.md` (clé | nom du fichier | titre | pages utiles, d'après ce qu'elle t'a donné : <titres et pages>). Vérifie par script que chaque `.md` a une balise `<!-- p. N -->` par page et signale les `[ILLISIBLE]` et les `[FIGURE …]`. Ne corrige ni ne relis le contenu. Commit sur `main`. Chapitre : <chapitre>. Niveau : <N>. Les programmes sont déjà convertis : `sources/maths/programme_1.md`, `programme_2.md`. »
   Après ce dépôt, **PAUSE** : montre à l'utilisatrice les pages illisibles et les balises manquantes avant de continuer.
1 bis. **Conversion par Claude** (PDF sans `.md`) : « Suis le prompt `prompts/1_conversion.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. PDF dans `sources_pdf/<chapitre>/` : <clé, nom de fichier, titre, pages utiles>. »
   Ensuite, même **PAUSE** : montre la liste des pages relues en image, les pages illisibles et les balises manquantes.
2. **Extraction** : supprimée, ne rien envoyer.
3. **Lecteur** : « Suis le prompt `prompts/2b_lecteur.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Titre du chapitre : <titre>. »
4. **Rédaction** : « Suis le prompt `prompts/3_redaction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Partie : <I, II…>. »
5. **Correction** : « Suis le prompt `prompts/3b_correction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
6. **Contrôle** : « Suis le prompt `prompts/4_controle.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
7. **Résumé** : « Suis le prompt `prompts/5_resume.md`. Matière : maths. Chapitre : <chapitre>. »

## À la fin
Transmets à l'utilisatrice la réponse du résumé (agent 5). Dans le même message, ajoute un tableau récapitulatif, une ligne par sous-agent lancé (relances comprises) : agent | modèle demandé | modèle réel déclaré | effort demandé. Tout est déjà sur `main` ; le PDF se génère chez elle (Overleaf ou CorTeX).
