# CoursMaths

Parle français, simplement : l'utilisatrice n'est pas développeuse. Prends les décisions techniques toi-même.

- **Site de révision** (« Ajoute le cours … aux révisions », explications, flashcards, animations, exercices) : suis `revisions/PROMPT.md`, et rien dans `prompts/`.
- **Écrire un cours en LaTeX :** suis `prompts/PILOTE_COORDINATEUR.md`, et rien dans `revisions/`.
- Un agent lancé avec un autre fichier de `prompts/` suit ce fichier, pas celui-ci.
- Ne modifie jamais les fichiers `cours/*/latex/` pour les révisions.
- **Mise en ligne du site (révisions et bibliothèque) : envoie sur `main` sans demander**, dès que les contrôles passent (`git fetch origin main`, puis `git push origin HEAD:main`, jamais de force). L'utilisatrice a donné son accord une fois pour toutes. Vérifie ensuite que la publication GitHub a réussi et donne le lien. Demande seulement avant de supprimer un cours, un PDF ou sa progression.
- La bibliothèque 3D (`systeme/site/`) vient de Folio, de proclus381 : garde ce crédit.
