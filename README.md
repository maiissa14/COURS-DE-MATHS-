# Cours de mathématiques — CPGE et licence

Ce dépôt rassemble des cours de mathématiques approfondis, rédigés en **LaTeX** et construits à partir d'un travail de recherche, de comparaison et de synthèse de plusieurs ressources : manuels, cours d'enseignants, documents pédagogiques, méthodes de résolution, exemples et démonstrations.

L'objectif n'est pas simplement de réunir des résultats. Il s'agit de produire des supports cohérents, progressifs et suffisamment détaillés pour permettre de comprendre les notions, de maîtriser les techniques de calcul et de retrouver les raisonnements qui justifient les résultats utilisés.

Les chapitres sont organisés autour d'un fil pédagogique commun : définitions, propriétés, propositions, démonstrations, remarques, exemples corrigés et méthodes. Le contenu peut dépasser les exigences du programme dont il est issu lorsque cela permet d'éclairer une notion ou de présenter des outils complémentaires.

## 📚 La bibliothèque en ligne

**[Ouvrir la bibliothèque](https://maiissa14.github.io/CoursMaths/)** : les cours rangés sur des étagères en 3D, que l'on feuillette comme des livres.

Le site est en lecture seule. Seules les personnes ayant le droit d'écrire sur ce dépôt peuvent changer les cours et les étagères.

### Gérer les cours et les étagères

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

### Mise en service (une seule fois)

**Settings → Pages → Build and deployment → Source : GitHub Actions**, puis **Actions → Publier la bibliothèque → Run workflow**.

### Crédit

Le site est adapté de [Folio](https://proclus381.github.io/folio/), de [proclus381](https://github.com/proclus381/folio), avec son accord. Les bibliothèques et polices incluses gardent leurs licences (dans `site/vendor/` et `site/fonts/`).

## Objectifs du projet

- **Approfondir les notions** en confrontant plusieurs présentations d'un même sujet.
- **Rendre les raisonnements lisibles** en faisant apparaître les étapes importantes des démonstrations.
- **Mettre en évidence les méthodes** utiles pour traiter les exercices et reconnaître les situations classiques.
- **Relier les résultats entre eux** grâce à une organisation en parties, sous-parties et annexes.
- **Constituer des documents évolutifs**, qui peuvent être complétés, corrigés et enrichis au fil du travail.

## Contenu des cours

Un chapitre peut notamment comporter :

- les attendus du programme officiel correspondant au thème étudié ;
- un cours structuré avec définitions, notations, propriétés et résultats fondamentaux ;
- des explications et remarques destinées à préciser les points délicats ;
- des démonstrations détaillées, regroupées si nécessaire dans une annexe ;
- des exemples corrigés pour illustrer les notions et les techniques ;
- des fiches de méthodes qui synthétisent les démarches réutilisables ;
- des renvois entre le cours, les exemples, les preuves et les méthodes.

Le contenu exact varie selon le chapitre et les ressources disponibles. Le document consacré aux polynômes sert ici de premier aperçu de cette organisation.

## Aperçu — chapitre « Polynômes »

Quelques pages du cours pour découvrir sa structure et les différents types de contenu.

<table>
<tr>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8078.jpeg" alt="Table des matières du chapitre Polynômes" width="100%"><br><sub><b>Table des matières</b> — Une vue d'ensemble du chapitre, de ses parties et de sa progression.</sub></td>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8079.jpeg" alt="Attendus du programme officiel" width="100%"><br><sub><b>Programme officiel</b> — Les attendus PTSI et les capacités associées, pour situer le contenu du cours.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8080.jpeg" alt="Définition d'un polynôme" width="100%"><br><sub><b>Définitions et explications</b> — Notions formalisées, encadrés de définition, remarques et points de vigilance.</sub></td>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8081.jpeg" alt="Démonstrations complètes" width="100%"><br><sub><b>Démonstrations</b> — Une annexe qui rassemble les justifications détaillées des résultats du cours.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8082.jpeg" alt="Exemples corrigés" width="100%"><br><sub><b>Exemples corrigés</b> — Des applications autour des opérations, du degré, de l'évaluation et de formules classiques.</sub></td>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8083.jpeg" alt="Fiches de méthodes" width="100%"><br><sub><b>Fiches de méthodes</b> — Des démarches réutilisables, notamment l'identification des coefficients et la méthode de Horner.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="aper%C3%A7u/IMG_8086.jpeg" alt="Cours sur la divisibilité" width="100%"><br><sub><b>Divisibilité et division euclidienne</b> — Un extrait de cours avec définitions, propriétés et renvois vers les preuves.</sub></td>
</tr>
</table>

## Méthode de construction

La méthode de construction des cours est **définie dans le dossier [`prompts/`](prompts/)** du dépôt. Il ne s'agit pas seulement d'une description générale du processus : ces fichiers constituent les consignes que je fournis à mon agent IA pour guider son travail, organiser les différentes étapes et préciser le rôle de chaque intervention.

Le déroulement est notamment structuré par le prompt de coordination et par des prompts spécialisés dans l'extraction, la lecture croisée, la rédaction, le contrôle et la synthèse. L'agent suit ainsi une méthode préparée en amont, plutôt que de produire le cours à partir d'une simple demande générale.

Les grandes étapes sont les suivantes :

1. **Collecte des ressources.** Réunir plusieurs sources portant sur le thème étudié : ouvrages, cours, documents pédagogiques, méthodes, exemples et démonstrations.
2. **Extraction des contenus.** Repérer dans chaque ressource les définitions, résultats, raisonnements, techniques et exemples utiles, en conservant autant que possible leur contexte et leurs références.
3. **Lecture croisée et comparaison.** Confronter les sources afin d'identifier les éléments communs, les explications complémentaires, les différences de présentation et les points qui demandent une vérification.
4. **Construction du plan.** Organiser les notions dans un ordre pédagogique cohérent, en distinguant le cours principal, les démonstrations, les exemples et les méthodes.
5. **Rédaction en LaTeX.** Construire progressivement le document, partie par partie, en suivant les consignes de rédaction définies dans les prompts.
6. **Contrôle et vérification.** Reprendre les résultats, les calculs, les notations et la structure ; signaler les points incertains ou les éléments qui nécessitent une attention particulière.
7. **Relecture personnelle et finalisation.** Vérifier et retravailler le contenu, puis effectuer les dernières modifications et compiler le document dans Overleaf.

Les prompts détaillent les attentes et les consignes propres à chaque étape. Ils sont donc à la fois la documentation de la méthode et le cadre de travail transmis à l'agent IA. Celui-ci m'assiste dans l'analyse et la rédaction, mais la vérification, la relecture et les corrections finales restent personnelles.

## Public visé et niveau

Les cours prennent principalement appui sur le programme **PTSI-PT**. Ils vont toutefois proposer des compléments ou des approfondissements au-delà de ce cadre. Ils pourront alors également être utiles aux étudiants d'autres filières scientifiques de CPGE ainsi qu'aux étudiants de **L1, L2 ou L3**.

## Évolution du dépôt

Le dépôt a vocation à s'enrichir progressivement. Les cours peuvent être réorganisés, corrigés et complétés à mesure que les sources sont vérifiées et que de nouveaux exemples, démonstrations ou approfondissements sont ajoutés.

---

*Ces documents sont des supports de travail évolutifs, destinés à accompagner l'apprentissage et l'approfondissement des mathématiques.*
