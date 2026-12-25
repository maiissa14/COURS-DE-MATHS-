# Gérer la bibliothèque


Tout se passe dans le dossier [`bibliotheque/`](bibliotheque/) : **un dossier est une étagère, un PDF est un livre** dont le titre est le nom du fichier.

| Pour | Sur GitHub |
|---|---|
| Ajouter un cours | Ouvrir le dossier de l'étagère, puis **Add file → Upload files** |
| Mettre à jour un cours | Déposer le nouveau PDF au même endroit avec **exactement le même nom** |
| Retirer un cours | Ouvrir le PDF, puis **··· → Delete file** |
| Créer une étagère | Dans `bibliotheque/`, **Add file → Create new file**, et taper `Topologie/.gitkeep` |
| Supprimer une étagère | Ouvrir son dossier, puis **··· → Delete directory** |
| Renommer une étagère | Créer la nouvelle, y redéposer les PDF, supprimer l'ancienne |
| Changer le titre ou le nom affiché | Modifier `bibliotheque/titre.txt` (ligne 1 : titre, ligne 2 : nom) |

Les étagères sont classées par ordre alphabétique. Pour choisir l'ordre, numéroter les dossiers (`1 - Analyse`, `2 - Algèbre`) : le numéro ne s'affiche pas. Le navigateur limite chaque fichier déposé à 25 Mo.

Après validation (**Commit changes**) sur la branche `main`, le site se met à jour en quelques minutes (onglet **Actions**).

## Mise en service (une seule fois)

**Settings → Pages → Build and deployment → Source : GitHub Actions**, puis **Actions → Publier la bibliothèque → Run workflow**.

