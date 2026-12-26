# Bibliothèque de mathématiques — CPGE et licence

## [Ouvrir la bibliothèque](https://maiissa14.github.io/CoursMaths/)

Des cours de mathématiques approfondis, rangés par matière sur une étagère en 3D, que l'on feuillette comme de vrais livres.
Rien à installer, et le site est en lecture seule.

## En bref

| | |
|---|---|
| **Objectif** | Pouvoir approfondir chaque notion : définitions, démonstrations, figures, exemples et méthodes au même endroit |
| **En ligne** | 1 cours d'arithmétique ; les autres chapitres sont en cours de refonte |
| **Sources** | Mes cours, complétés par des recherches en bibliothèque et sur internet |
| **Outils** | LaTeX, TikZ, Python, GitHub, Claude (projets et Claude Code) |
| **Niveau** | Programme PTSI-PT, avec des compléments utiles en L1, L2 et L3 |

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
cherché en bibliothèque et sur internet les meilleurs cours en plus de ceux que j'avais déjà : certains avaient plus
de figures, d'autres des démonstrations en plus ou une présentation plus claire. Ce travail m'a appris à chercher,
à comparer et à trier des sources.

### 2. Organiser le travail de l'IA

Une simple demande ne donne pas un bon cours. J'ai écrit des consignes détaillées ([dossier `prompts/`](prompts/))
et découpé le travail entre plusieurs agents, chacun avec un rôle précis.

```mermaid
flowchart LR
    S["Sources PDF"] --> A1["Conversion en texte"]
    A1 --> A2["Lecture croisée et plan"]
    A2 --> A3["Rédaction par partie"]
    A3 --> A4["Correction des erreurs"]
    A4 --> A5["Contrôle, PDF et bilan (scripts)"]
```

| Étape | Ce qu'elle fait | Modèle et effort demandés |
|---|---|---|
| Conversion | Transforme chaque PDF en texte, formules et figures comprises | Sonnet, moyen |
| Lecture croisée | Compare les sources, fixe le plan et les notations | Opus, moyen |
| Rédaction | Rédige une partie à la fois en LaTeX | Sonnet, moyen ou élevé |
| Correction | Corrige les erreurs signalées, en gardant une trace | Sonnet, moyen |
| Contrôle et bilan | Vérifie que chaque notion, preuve et exemple est bien là, compile et rend compte | Scripts, sans agent |

L'étape la plus décisive, la lecture croisée, reçoit le modèle le plus puissant. Les tâches plus mécaniques
reçoivent des réglages plus légers.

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
- des figures et des renvois entre le cours, les preuves et les exemples.

## Les cours

| Cours en ligne | Pages |
|---|---|
| Arithmétique | 65 |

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
