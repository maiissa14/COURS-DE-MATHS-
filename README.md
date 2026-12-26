# Bibliothèque de mathématiques — CPGE et licence

## [Ouvrir la bibliothèque](https://maiissa14.github.io/CoursMaths/)

Des cours de mathématiques approfondis, rangés par matière sur une étagère en 3D, que l'on feuillette comme de vrais livres.
Rien à installer, et le site est en lecture seule.

## En bref

| | |
|---|---|
| **Objectif** | Pouvoir approfondir chaque notion : définitions, démonstrations, figures, exemples et méthodes au même endroit |
| **En ligne** | 8 cours (792 pages) : 7 d'algèbre et 1 de géométrie ; les autres chapitres suivront |
| **Sources** | Mes cours, complétés par des recherches en bibliothèque et sur internet |
| **Outils** | LaTeX, Python, GitHub, Claude (projets et Claude Code) |
| **Niveau** | Programme PTSI-PT et MPSI-MP, avec des compléments utiles en L1, L2 et L3 |

## Ma démarche

```mermaid
flowchart TD
    A["Besoin : approfondir chaque notion"] --> B["Recherche : mes cours, la bibliothèque, internet"]
    B --> C["Comparaison et choix des meilleures sources"]
    C --> D["Consignes écrites pour l'IA, testées et corrigées"]
    D --> E["Rédaction en LaTeX, partie par partie"]
    E --> F["Contrôle et relecture"]
    F --> G["Bibliothèque en ligne"]
    D -. "convertir les PDF coûtait trop cher" .-> H["Nouveau projet : Cours au propre"]
```

### 1. Chercher au-delà de mes cours

Je voulais comprendre les notions en profondeur, pas seulement retenir des résultats. Pour chaque chapitre, j'ai
cherché en bibliothèque et sur internet d'autres cours en plus de ceux que j'avais déjà : certains avaient plus
de figures, d'autres des démonstrations en plus. Ce travail m'a appris à chercher,
à comparer et à trier des sources.

### 2. Organiser le travail de l'IA

Une simple demande ne donne pas un bon cours. J'ai écrit des consignes détaillées ([dossier `prompts/`](prompts/))
et découpé le travail entre plusieurs agents, chacun avec un rôle précis.

```mermaid
flowchart LR
    S["Sources en texte et images"] --> A1["Rangement et taille (scripts)"]
    A1 --> A2["Lecture croisée et plan"]
    A2 --> A3["Rédaction par partie"]
    A3 --> A4["Contrôle (scripts)"]
    A4 --> A5["Correction des erreurs"]
    A5 --> A6["PDF et bilan (GitHub Actions)"]
```

| Étape | Ce qu'elle fait | Modèle et effort demandés |
|---|---|---|
| Rangement et taille | Range les sources déposées et signale un chapitre trop long, à découper | Scripts, sans agent |
| Lecture croisée | Liste tout ce que contiennent les sources, les recoupe, fixe le plan et les notations | Opus, moyen |
| Rédaction | Rédige une partie à la fois en LaTeX, à partir des seuls passages utiles | Sonnet, moyen (élevé pour une grosse partie) |
| Contrôle | Vérifie que chaque notion, preuve, exemple, méthode et figure est bien là | Scripts, sans agent |
| Correction | Corrige les erreurs de maths signalées, en gardant une trace | Sonnet, moyen |
| PDF et bilan | Refait le contrôle, compile, range le PDF dans la bibliothèque et rend compte | GitHub Actions, sans agent |

Un chef de chapitre ([`PILOTE_COORDINATEUR.md`](prompts/PILOTE_COORDINATEUR.md)) lance les agents un par un, sans
lire les sources ni écrire le cours. Deux agents ne servent qu'en secours : la conversion d'un PDF qui n'a pas encore
de version texte (Sonnet, moyen) et le dépannage de la compilation ou des renvois (Sonnet, bas).

L'étape la plus décisive, la lecture croisée, reçoit le modèle le plus puissant. Les tâches plus mécaniques
reçoivent des réglages plus légers.

Les consignes imposent aussi la fidélité aux sources :

- le rédacteur n'ajoute ni notion, ni théorème, ni exemple absent des sources ;
- s'il comble un trou dans une démonstration, le cours l'indique par « (étape ajoutée) » ;
- une erreur de maths est signalée, puis corrigée par un autre agent, avec une mention dans le cours ;
- chaque chapitre a un bilan (`cours/<chapitre>/travail/bilan.md`) : corrections, étapes ajoutées et questions restantes.

### 3. Économiser les tokens sans perdre en qualité

J'ai multiplié les essais et les demandes pour réduire la consommation : chaque agent ne lit que les fichiers dont
il a besoin, les vérifications répétitives sont confiées à des scripts, et les échanges inutiles sont supprimés.
Certaines économies dégradaient le résultat : je les ai annulées. J'ai ainsi appris la différence entre les projets
Claude et Claude Code, à quoi sert chacun, et quel modèle utiliser pour quelle partie.

### 4. Un problème devenu un projet

La conversion des PDF, surtout des scans, coûtait trop cher. J'ai donc créé un second projet, gratuit, qui fait
cette conversion : **[Cours au propre](https://maiissa14.github.io/cours-au-propre/mineru.html)**
([son dépôt et sa démarche](https://github.com/maiissa14/cours-au-propre)).

### 5. Rendre les cours agréables à consulter

Plutôt qu'une liste de fichiers, j'ai voulu une bibliothèque interactive. Ajouter un PDF dans
[`bibliotheque/`](bibliotheque/) suffit : un script et GitHub Actions publient le site automatiquement
([mode d'emploi](#gérer-la-bibliothèque)).

## Ce que contient un cours

- les attendus du programme officiel ;
- les définitions, propriétés et théorèmes, avec leurs notations ;
- des remarques sur les points délicats ;
- des démonstrations détaillées, en annexe ;
- des exemples corrigés et des fiches de méthodes ;
- des figures reprises des sources, et des renvois entre le cours, les preuves et les exemples.

## Les cours

| Matière | Cours en ligne | Pages |
|---|---|---|
| Géométrie et courbes | Géométrie plane et de l'espace | 138 |
| Algèbre | Arithmétique | 65 |
| Algèbre | Polynômes | 110 |
| Algèbre | Systèmes linéaires et calcul matriciel | 128 |
| Algèbre | Espaces vectoriels | 90 |
| Algèbre | Applications linéaires | 90 |
| Algèbre | Dimension finie | 76 |
| Algèbre | Matrices d'applications linéaires | 95 |

Les prochains chapitres sont suivis dans la [liste d'avancement](systeme/suivi%20chapitres%20faits%20et%20manquants).

## Ce que ce projet m'a appris

- **La recherche documentaire** : trouver, comparer et choisir des sources.
- **Le prompt engineering** : écrire des consignes précises, les tester et les améliorer.
- **L'organisation d'agents** : découper un travail long et contrôler chaque étape.
- **La maîtrise des coûts** : choisir le bon outil et le bon modèle pour chaque tâche.
- **La résolution de problèmes** : transformer une limite en un nouveau projet.

## Organisation du dépôt

| Dossier | Contenu |
|---|---|
| `sources/` | Documents de départ, un dossier par chapitre |
| `bibliotheque/` | PDF publiés, un dossier par matière |
| `cours/` | Cours rédigés en LaTeX |
| `prompts/` | Consignes des agents |
| `revisions/` | Consignes du site de révision (sans rapport avec `prompts/`) |
| `systeme/` | Programmes, programmes officiels, site de la bibliothèque |

## Gérer la bibliothèque


Tout se passe dans le dossier [`bibliotheque/`](bibliotheque/) : **un dossier est une matière, un PDF est un livre** dont le titre est le nom du fichier. Les livres se suivent sur une seule étagère ; au pied de chaque tranche, un ruban de couleur et un emblème indiquent la matière.

| Pour | Sur GitHub |
|---|---|
| Ajouter un cours | Ouvrir le dossier de la matière, puis **Add file → Upload files** |
| Mettre à jour un cours | Déposer le nouveau PDF au même endroit avec **exactement le même nom** |
| Retirer un cours | Ouvrir le PDF, puis **··· → Delete file** |
| Créer une matière | Dans `bibliotheque/`, **Add file → Create new file**, et taper `Topologie/.gitkeep` |
| Supprimer une matière | Ouvrir son dossier, puis **··· → Delete directory** |
| Renommer une matière | Créer la nouvelle, y redéposer les PDF, supprimer l'ancienne |
| Changer le titre ou le nom affiché | Modifier `bibliotheque/titre.txt` (ligne 1 : titre, ligne 2 : nom) |

Le numéro devant le nom du dossier (`2 - Analyse`, `4 - Algèbre`) fixe l'ordre des matières et ne s'affiche pas ; les dossiers sans numéro viennent à la fin. Un cours sans matière choisie dans `systeme/outils/rangement.txt` arrive dans « Nouveaux cours ». Les couleurs et les emblèmes sont dans `systeme/site/js/matieres.js` ; un dossier qui n'y est pas garde un ornement ordinaire. Le navigateur limite chaque fichier déposé à 25 Mo.

Après validation (**Commit changes**) sur la branche `main`, le site se met à jour en quelques minutes (onglet **Actions**).

### Mise en service (une seule fois)

**Settings → Pages → Build and deployment → Source : GitHub Actions**, puis **Actions → Publier la bibliothèque → Run workflow**.

## Crédit

Le site de la bibliothèque est adapté de [Folio](https://proclus381.github.io/folio/), de
[proclus381](https://github.com/proclus381/folio), avec son accord. Les bibliothèques et polices incluses gardent
leurs licences (dans `systeme/site/vendor/` et `systeme/site/fonts/`).
