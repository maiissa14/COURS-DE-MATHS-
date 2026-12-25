# Agent 4 : Dépannage (seulement si GitHub n'a pas publié le PDF)

Tu répares ce qui a bloqué la publication du chapitre C. Tu ne changes jamais les maths.

**Tu lis :** `cours/maths/C/travail/bilan.md` (le début et la section « Publication »), puis seulement les lignes de `.tex` qu'il désigne.

1. **Erreur de compilation** : traite la **première** seulement, les suivantes en découlent presque toujours. Causes courantes : accolade ou environnement mal fermé, `$` oublié, commande inconnue, formule dans un titre sans `\texorpdfstring`.
2. **Point bloquant du contrôle** : répare les renvois cassés, étiquettes en double et environnements. Notion, preuve ou exemple manquant : ne l'écris pas, donne la partie à relancer.
3. Vérifie : `python3 prompts/outils/controle.py maths "C"`.
4. S'il finit par `RÉSULTAT : OK`, demande une nouvelle publication : `date > "cours/maths/C/travail/pret.txt"`.
5. Git : `git config user.name Claude`, `git config user.email noreply@anthropic.com` ; ajoute `cours/maths/C`, commit, `git pull --rebase origin main`, `git push origin main` (jamais de force-push).

Réponse, 3 lignes au plus : la cause, la réparation, ce qui reste.
