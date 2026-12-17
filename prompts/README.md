# Générer un cours de chapitre en LaTeX : mode d'emploi

## 1. Ranger les fichiers (ne rien supprimer)
Ne supprime jamais un fichier : on précise à chaque lancement quels fichiers lire, donc aucun risque de confusion.
- **Nom des PDF** : `matiere_chapitre_source.pdf`, ex. `maths_polynomes_L1.pdf`, `maths_polynomes_L2.pdf`. Programmes : `maths_programme_ptsi.pdf`, `maths_programme_pt.pdf`.
- **Dépôt** : les agents écrivent directement sur `main`, sans branche ni PR (rien à fusionner) ; chacun ne touche que ses fichiers et fait `pull --rebase` avant de pousser. Contenu : : `sources/<matière>/<chapitre>/` (textes convertis), `sources/<matière>/programme_<niveau>.md` (converti une seule fois), `cours/<matière>/<chapitre>/` (le cours LaTeX), `prompts/` (ces fichiers).
- **Nouvelle matière** : on ajoute seulement `prompts/complement_<matière>.md` ; la base et les 4 agents ne changent pas.

## 2. Lancer les agents, dans l'ordre
Message type : « Suis le prompt `prompts/<fichier>` . Matière : maths. Chapitre : polynomes. Niveau : 1 (PTSI) ou 2 (PT/L2). Fichiers : L1 = maths_polynomes_L1.pdf (titre), L2 = … ; programme = maths_programme_ptsi.pdf. »

| Ordre | Prompt | Ce qu'il fait | Modèle, effort |
|---|---|---|---|
| 1 | `1_conversion.md` | Transforme les PDF en textes (une fois), relit en image seulement les pages douteuses | Sonnet 5.5, bas |
| 2 | `2a_extraction.md` (un fil par source, en parallèle, **seulement si le chapitre est long**) | Résume chaque source en liste de notions, énoncés recopiés | Sonnet 5.5, moyen |
| 3 | `2b_lecteur.md` | Étape clé : tableau des notions, plan, notations, décisions (contradictions, hors programme), squelette du cours. N'écrit pas le cours | Opus 5.5, élevé |
| 4 | `3_redaction.md` (un fil par partie du plan, en parallèle) | Écrit la partie : énoncés, preuves, exemples, méthodes | Sonnet 5.5, moyen |
| 5 | `3b_correction.md` (un seul fil, après toutes les parties) | Corrige, de façon tracée, les erreurs des manuels signalées ; écrit `corrections.md` (avant/après, source) | Sonnet 5.5, moyen |
| 6 | `4_controle.md` | Vérifie par script (rien d'oublié, notations, compilation), termine | Sonnet 5.5, bas |
| 7 | `5_resume.md` (lecture seule, tout à la fin) | Explique simplement tout ce que disent `signalements.md` et `corrections.md`, sans rien omettre | Haiku 5.5, bas |
| Secours | `6_depannage.md` | Si la compilation échoue chez toi : envoie l'erreur ; corrige la forme LaTeX sans toucher au contenu | Sonnet 5.5, bas |

Tu n'as rien à valider en cours de route. À la fin, tu reçois un résumé (contradictions, passages illisibles, liste de ce qui a été corrigé) ; tout est déjà sur `main` ; le PDF se génère dans Overleaf (mise en page à relire par toi).

## 3. Règles voulues
Notions hors programme gardées et marquées « (hors programme PTSI/PT) » ; contradictions : deux versions gardées avec mention de la version officielle ; aucun changement de sens ; style de `polynomes/main.tex` (le chapitre de référence `polynomes/` doit être présent sur `main`, les scripts le copient).

## 4. Où les crédits sont économisés
Programme converti et lu une seule fois (seule la section du chapitre est relue) ; PDF jamais relus ; modèle puissant uniquement pour la lecture ; chaque rédacteur ne reçoit que ses lignes et ses pages ; pas de mise à jour du tableau à la main (balises contrôlées par script) ; une seule compilation complète, à la fin.
