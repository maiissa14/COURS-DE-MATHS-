# Bibliothèque de mathématiques — CPGE et licence

## [Ouvrir la bibliothèque](https://maiissa14.github.io/CoursMaths/)

Des cours de mathématiques approfondis, rangés sur des étagères en 3D, que l'on feuillette comme de vrais livres.
Rien à installer, et le site est en lecture seule.

[![La bibliothèque en ligne](aper%C3%A7u/bibliotheque.jpg)](https://maiissa14.github.io/CoursMaths/)

![Un cours ouvert dans la bibliothèque](aper%C3%A7u/livre-ouvert.jpg)

## En bref

| | |
|---|---|
| **Objectif** | Pouvoir approfondir chaque notion : définitions, démonstrations, figures, exemples et méthodes au même endroit |
| **En ligne** | 6 cours d'algèbre, environ 650 pages |
| **Sources** | Mes cours, complétés par des recherches en bibliothèque et sur internet |
| **Outils** | LaTeX, TikZ, Python, GitHub, Claude (projets et Claude Code) |
| **Niveau** | Programme PTSI-PT, avec des compléments utiles en L1, L2 et L3 |

![Extraits des cours : figures, volumes et divisibilité des polynômes](aper%C3%A7u/pages.jpg)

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
    A4 --> A5["Contrôle final"]
    A5 --> R["Résumé"]
```

| Étape | Ce qu'elle fait | Modèle et effort demandés |
|---|---|---|
| Conversion | Transforme chaque PDF en texte, formules et figures comprises | Sonnet, moyen |
| Lecture croisée | Compare les sources, fixe le plan et les notations | Opus, moyen |
| Rédaction | Rédige une partie à la fois en LaTeX | Sonnet, moyen ou élevé |
| Correction | Corrige les erreurs signalées, en gardant une trace | Sonnet, moyen |
| Contrôle | Vérifie avec un script qu'aucune notion ne manque | Sonnet, bas |
| Résumé | Rend compte de ce qui a été fait | Haiku, bas |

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
([mode d'emploi](GUIDE_BIBLIOTHEQUE.md)).

## Ce que contient un cours

- les attendus du programme officiel ;
- les définitions, propriétés et théorèmes, avec leurs notations ;
- des remarques sur les points délicats ;
- des démonstrations détaillées, en annexe ;
- des exemples corrigés et des fiches de méthodes ;
- des figures et des renvois entre le cours, les preuves et les exemples.

## Les cours

| Cours sur les étagères | Pages |
|---|---|
| Arithmétique | 60 |
| Polynômes | 97 |
| Systèmes linéaires et calculs matriciels | 111 |
| Déterminants | 110 |
| Réduction des endomorphismes | 156 |
| Compléments d'algèbre linéaire | 113 |

Les prochains chapitres sont suivis dans la [liste d'avancement](suivi%20chapitres%20faits%20et%20manquants).

## Ce que ce projet m'a appris

- **La recherche documentaire** : trouver, comparer et choisir des sources.
- **Le prompt engineering** : écrire des consignes précises, les tester et les améliorer.
- **L'organisation d'agents** : découper un travail long et contrôler chaque étape.
- **La maîtrise des coûts** : choisir le bon outil et le bon modèle pour chaque tâche.
- **La résolution de problèmes** : transformer une limite en un nouveau projet.

## Organisation du dépôt

| Dossier | Contenu |
|---|---|
| `sources_pdf/`, `sources/` | Documents de départ et leur conversion en texte |
| `prompts/` | Consignes des agents et scripts de contrôle |
| `cours/` | Cours rédigés en LaTeX |
| `bibliotheque/` | PDF publiés, un dossier par étagère |
| `site/`, `outils/` | Site de la bibliothèque et sa construction |

## Crédit

Le site de la bibliothèque est adapté de [Folio](https://proclus381.github.io/folio/), de
[proclus381](https://github.com/proclus381/folio), avec son accord. Les bibliothèques et polices incluses gardent
leurs licences (dans `site/vendor/` et `site/fonts/`).
