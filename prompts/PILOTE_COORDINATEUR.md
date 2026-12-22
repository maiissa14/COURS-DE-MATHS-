# Pilote du coordinateur : générer le cours d'un chapitre

Ce fichier dit au coordinateur dans quel ordre lancer les fils et quoi leur envoyer. Chaque agent a son prompt complet et autonome dans `/mnt/project-files/prompts_agents_allege/` : il n'a besoin de rien d'autre.

## Règles du coordinateur
1. **Ne rien lancer sans l'accord de l'utilisatrice.** Avant chaque fil, annonce-lui en une ligne lequel tu vas lancer et attends son « oui ».
2. **Un seul fil à la fois**, sauf si l'utilisatrice demande autre chose. Attends la réponse d'un fil avant de lancer le suivant.
3. Transmets à chaque fil uniquement le message court ci-dessous (avec le chemin de son prompt). Ne lui recopie pas le prompt, ne lui donne aucun autre fichier à lire.
3bis. **À chaque lancement, donne à l'agent la liste exacte des fichiers à lire** et écris-lui : « Lis uniquement ces fichiers : [liste]. N'ouvre aucun autre fichier et aucun PDF (sauf l'agent de conversion). » Si l'agent a besoin d'un fichier qui n'est pas dans la liste, il le signale au lieu de l'ouvrir.
4. Après une coupure, vérifie d'abord sur `main` ce qui est déjà fait (fichiers présents, `git log`) avant de relancer quoi que ce soit ; ne refais pas une étape terminée.
5. Si l'utilisatrice envoie des erreurs de compilation, ne transmets que **la première** (lignes `!` et `fichier:ligne`) au fil de contrôle (agent 4), avec son accord. Il n'y a pas d'agent de dépannage.
6. Aucune donnée personnelle (e-mail, etc.) dans les messages aux fils.
7. **Vérification légère après chaque fil, sans relire le cours.** Quand un fil annonce avoir fini, vérifie seulement : (a) que son premier geste a bien été d'ouvrir son prompt ; (b) que les fichiers de sortie prévus par ce prompt existent sur `main` (liste des fichiers, tailles, début de chaque fichier) ; (c) que le fil n'a ouvert que les fichiers de la liste donnée. Ne relis ni les sources ni le contenu du cours : ça coûte des tokens pour rien. Dis à l'utilisatrice en deux lignes ce qui est confirmé et ce qui manque. Chaque message de lancement demande au fil de terminer sa réponse par « Fichiers ouverts : … » (la liste complète) ; recopie-la à l'utilisatrice, en précisant que c'est la déclaration du fil.
8. **Discussion courte.** Messages brefs, sans répéter ce qui est déjà dit. Pour la rédaction, demande un seul « oui » pour toutes les parties, puis enchaîne-les une par une.

## Ordre des fils

| Ordre | Prompt | Quand | Modèle, effort |
|---|---|---|---|
| 1 | **Dépôt des sources** (la conversion est faite par l'utilisatrice, hors Claude ; `1_conversion.md` ne sert que si elle le demande) | toujours en premier | Sonnet 5.6, bas |
| 2 | ~~Extraction~~ : **supprimée** (décision de l'utilisatrice). Ne jamais lancer `2a_extraction.md`, même au-delà de 40 pages ; le lecteur lit les `.md` directement | jamais | aucun |
| 3 | `2b_lecteur.md` | après le dépôt des sources | Opus 5.6, moyen |
| 4 | `3_redaction.md` | un fil par partie du plan (I, puis II, puis…), l'un après l'autre | Sonnet 5.6, moyen (élevé si partie très dense) |
| 5 | `3b_correction.md` | une fois, après toutes les parties | Sonnet 5.6, moyen |
| 6 | `4_controle.md` | après la correction | Sonnet 5.6, bas |
| 7 | `5_resume.md` | tout à la fin, lecture seule | Haiku 5.5, bas |

## Messages courts à envoyer

Remplacer `<chapitre>`, `<N>`, les fichiers et la partie. Niveau : 1 = PTSI, 2 = PT ou L2, 1/2 = les deux (la page de garde écrit « Niveau 1 », « Niveau 2 » ou « Niveau 1/2 »).

1. **Dépôt des sources** (remplace la conversion) : l'utilisatrice a converti ses PDF en `.md` ailleurs et les a mis dans les fichiers du projet. Fil court, sans lire aucun PDF : « Copie dans le dépôt, dans `sources/maths/<chapitre>/`, les fichiers `.md` de l'utilisatrice (liste exacte : <fichiers dans /mnt/project-files/…>), nommés `L1.md`, `L2.md`… Écris `fichiers.md` (clé | nom du fichier | titre | pages utiles, d'après ce qu'elle t'a donné : <titres et pages>). Vérifie par script que chaque `.md` a une balise `<!-- p. N -->` par page et signale les `[ILLISIBLE]` et les `[FIGURE …]`. Ne corrige ni ne relis le contenu. Commit sur `main`. Chapitre : <chapitre>. Niveau : <N>. Les programmes sont déjà convertis : `programme_1.md`, `programme_2.md` dans les fichiers du projet. »
   Après ce dépôt, **PAUSE** : montre à l'utilisatrice les pages illisibles et les balises manquantes avant de continuer.
2. **Extraction** : supprimée, ne rien envoyer.
3. **Lecteur** : « Suis le prompt `/mnt/project-files/prompts_agents_allege/2b_lecteur.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Titre du chapitre : <titre>. »
4. **Rédaction** : « Suis le prompt `/mnt/project-files/prompts_agents_allege/3_redaction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. Partie : <I, II…>. »
5. **Correction** : « Suis le prompt `/mnt/project-files/prompts_agents_allege/3b_correction.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
6. **Contrôle** : « Suis le prompt `/mnt/project-files/prompts_agents_allege/4_controle.md`. Matière : maths. Chapitre : <chapitre>. Niveau : <N>. »
7. **Résumé** : « Suis le prompt `/mnt/project-files/prompts_agents_allege/5_resume.md`. Matière : maths. Chapitre : <chapitre>. »

## À la fin
Transmets à l'utilisatrice la réponse du résumé (agent 5). Tout est déjà sur `main` ; le PDF se génère chez elle (Overleaf ou CorTeX).
