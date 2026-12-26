# Révisions d'un cours

> Ce fichier ne sert qu'au **site de révision**. Il n'a rien à voir avec `prompts/`, qui sert à écrire les cours en LaTeX : n'ouvre pas ce dossier.

**À choisir avant de lancer (par l'utilisatrice) :** conversation neuve pour chaque cours, **Sonnet 5.6, effort moyen**. Pour `geometrie` (112 figures à redessiner) : **Opus 5.6, effort moyen**. Effort élevé inutile : la page, le format et les contrôles sont déjà faits.

Le cours existe déjà en LaTeX. Énoncés, remarques, preuves, exemples, méthodes, renvois, page, flashcards, transitions et clavier sont fabriqués tout seuls. **Tu n'écris que les explications, les indices, les questions et les figures**, un fichier par partie : `systeme/outils/revisions/cours/<cours>/1.js`, `2.js`…

`<cours>` : `arithmetique`, `systemes_lineaires`, `espaces_vectoriels`, `applications_lineaires`, `dimension_finie`, `matrices_applications_lineaires`, `determinants`, `geometrie` (fait : `polynomes`). Nouveau cours : crée `cours/<nom>/cours.json` sur le modèle des autres (`livre` = le titre dans la bibliothèque, `source` = le dossier dans `cours/`).

## Règles d'économie
- Fais **tout le cours d'une traite**, sans demander d'accord entre les parties et sans message d'avancement.
- Travaille seul, sans lancer d'agent.
- **Chaque fichier se lit une seule fois**, et seulement ceux-ci : ce guide, puis le texte d'une partie juste avant de l'écrire (action 1), puis les images des figures de cette partie. S'il est trop long pour une lecture, lis-le par morceaux qui se suivent, sans recouvrement.
- **N'ouvre jamais un PDF.** Le texte du cours vient seulement de la commande `construire.py lire`, qui le prend dans `cours/<source>/latex/`.
- N'ouvre rien d'autre : ni le LaTeX, ni `modele.html`, ni `outils.js`, ni les fichiers de Polynômes, ni `prompts/`, ni le README. Pas d'exploration du dépôt.
- Ne relis pas ce que tu viens d'écrire : corrige avec un remplacement ciblé.
- **Ne vérifie jamais le cours** : ni les énoncés, ni les preuves, ni les calculs, ni les exemples. Tout a déjà été vérifié quand les cours ont été écrits. Prends le texte comme juste et explique-le. Les contrôles de `verifier.sh` portent seulement sur l'affichage de la page.
- Pas de capture d'écran avant la fin. N'améliore ni la page ni les outils, sauf si le contrôle échoue à cause d'eux.

## Marche à suivre
Pour chaque partie P (I, II…), trois actions :
1. `python3 systeme/outils/revisions/construire.py lire <cours> P > <fichier temporaire>`, puis lis ce fichier en entier. Chaque élément a son identifiant : `[R12]` énoncé, `[R12e]` remarque.
2. Écris `N.js` en **une seule fois**.
3. `systeme/outils/revisions/verifier.sh <cours> P` : corrige les formules en erreur et complète ce qui manque (« sans animation » compris), jusqu'à « P complet ».

À la fin : `verifier.sh <cours> tout`, mets `"publie": true` dans `cours.json`, relance `construire.py <cours>`, commit, push sur ta branche, puis **mets en ligne sans demander** : `git fetch origin main && git merge --no-edit origin/main && git push origin HEAD:main` (jamais de force). Si un contrôle échoue, corrige avant. Vérifie que la publication a réussi (si elle échoue avec « Deployment failed », n'insiste pas sur la même : lance-en une neuve avec `gh api -X POST repos/maiissa14/coursmaths/actions/workflows/pages.yml/dispatches -f ref=main`), puis termine par un message court : le lien, ce qui est fait, ce qui manque. Au besoin, 2 ou 3 captures. Après une coupure, `ls` du dossier du cours dit où reprendre.

## Format
```js
// ---- Partie II ----
COURS({
R61:{h:R`Indice de la carte.`, p:R`Indice de la preuve.`, t:R`Une phrase : ce que dit la propriété.`,
 v:[["X^2-1=(X-1)(X+1)",R`Un cas : $X-1$ divise $X^2-1$.`],
    [["\\deg=1","\\deg=2"],R`On compare les degrés : $1\leqslant2$.`],
    ["\\deg(B)\\leqslant\\deg(A)",R`C'est toujours le cas. Le piège : si $A=0$, la règle ne s'applique pas.`]],
 g:[[R`A=BQ\quad\text{avec }Q\neq0`,R`$B$ divise $A$, donc un tel $Q$ existe.`],
    [R`\deg(A)=\deg(B)+\z{\deg(Q)}`,R`Degré d'un produit (théorème~\ref{e:R37}).`]]},
R58:{h:R`…`, l:[[R`B\mid A`,R`On lit « $B$ divise $A$ »…`]]},
R70e:{t:R`Une remarque : quelques phrases.`}
});
EXEMPLES({R60:{q:R`La question, sans la réponse.`, h:R`Indice.`, g:[…]}});
METHODES({R71:{ex:["R72","R73"], h:R`Indice.`, t:R`Quand la choisir, le piège, un cas court.`}});
```
| Clé | Rôle |
|---|---|
| `t` | texte ; nouveau paragraphe : `<p>` ; gras : `**mot**` |
| `l` | énoncé lu morceau par morceau `[formule, explication]` |
| `g` | preuve ou calcul, ligne par ligne `[formule, explication]` ; `\z{…}` met en couleur ce qui change |
| `v` | animation : liste de `[dessin, texte]`, une étape chacune |
| `h` / `p` | indice de la carte / de la preuve |
| `q` / `ex` | question d'un exemple / exemples d'une méthode |

Dessins pour `v` :
- `"formule"` ou `["f1","f2","f3"]` : formules côte à côte, la dernière en fort (dans `"…"`, double les `\\`) ;
- `[["$P$","$1$"],["$Q$",["$2$","on new"]]]` : tableau ;
- `cb([[x=>x*x]],[[1,1,"nom"]],{x:[-3,3],y:[-4,4]})` : courbes et points ; `plan([[re,im,"z",1]],{cercle:1})` : plan complexe ;
- `droite(0,20,{pts:[[12,"12"]],sauts:[[0,5,"5"]]})` : droite graduée ; `cadran(7,[3,5])` : classes modulo 7 ;
- `v:divi([…],[…])` : division posée (coefficients croissants, diviseur unitaire) ; `v:horner([…],a)` ;
- tout autre dessin : un SVG à la main, couleurs `var(--ink)`, `var(--mut)`, `var(--red)`.

Classes de case : `on` (fort), `was` (déjà vu), `no` (barré), `h` (discret), `new` (apparaît).

- Tout texte commence par `` R` `` (jamais `"…"` avec des `\`). Formules entre `$…$` ou `\[…\]` ; dans `g` et `l`, la formule est **sans** `$`.
- Cite un énoncé avec `théorème~\ref{e:R37}`, jamais un numéro à la main.
- Ne change jamais un identifiant : la progression de l'utilisatrice en dépend.

## Quoi écrire
**Ne confonds jamais** expliquer une propriété et expliquer sa preuve. Dans `t`, `l` et `v`, on ne démontre rien : pas de « on suppose », pas de « récurrence ». Le raisonnement va dans `g`.

Tous les éléments ont une explication, mais son contenu dépend de ce qui aide **vraiment** :

| Élément | Contenu |
|---|---|
| Énoncé avec preuve | **Deux explications animées et séparées.** Dans le cours : `t` (une phrase) + `v`. Avec la preuve : `g`, la démonstration détaillée avec les lettres |
| Définition, énoncé sans preuve | `t` (une phrase) + `v`, ou `l` si l'énoncé a beaucoup de symboles |
| Remarque, vocabulaire | `t` : 2 à 4 phrases |
| Exemple calculé | `g` ou `v` ; `t` si une phrase suffit |

- **Tout énoncé du cours a une animation** (`v` ou `l`), jamais un simple bloc de texte : l'utilisatrice y tient. Seules les remarques et le vocabulaire peuvent se contenter de texte.
- Une bonne animation d'énoncé, en 3 à 5 étapes : un cas concret ; ce qui se passe, une chose à la fois ; la règle générale avec les lettres ; le piège ou le cas où elle est fausse. Choisis le dessin qui **montre** l'idée (tableau, droite, courbe, cadran, figure) plutôt qu'une suite de formules. Le texte de `t` ne répète pas l'animation.
- Une ligne de `g` = **un seul** geste, et l'explication dit d'où il vient et pourquoi on a le droit. Ne saute aucune étape. 4 à 9 lignes en général.
- Un exemple avec des nombres ne remplace jamais le raisonnement général. N'en ajoute un que s'il montre quelque chose de nouveau, ou un petit cas (n = 3 ou 4) avant un cas général difficile.
- Explique où sert chaque hypothèse, et le piège classique quand il y en a un.
- Phrases courtes, mots simples, tutoiement. Commence directement : pas de « Avec des mots simples », « Pourquoi ? », « En résumé ».
- L'indice aide à démarrer sans donner la réponse. Une phrase.
- N'invente ni énoncé, ni exercice, ni méthode. Rien dans une catégorie : dis-le.

**Figures.** La page montre l'originale tant qu'elle n'est pas refaite. Redessine-les toutes (`FG["nom-du-fichier-sans-extension"]=()=>…`, dans le fichier de la partie) : ouvre l'image, garde les mêmes courbes, points et légendes, avec `graph`, `cb` ou un SVG. Anime dans `v` quand le mouvement aide. Image ambiguë : laisse l'originale et signale-la.

## Ce que l'utilisatrice a déjà refusé
Ne le réintroduis pas : flashcards dans le cours ; explications voyantes, jaunes ou encadrées ; doré ; bandeau « En construction » ; « Pourquoi ? » à chaque ligne ; explication réduite à un exemple chiffré ; explication de la preuve à la place de celle de la propriété ; explication d'un énoncé en bloc de texte, sans animation ; interactif sans intérêt ; question au recto d'une carte de cours (seulement le numéro et le nom) ; boutons en bas du lecteur autres que Bon, Bof, Mauvais ; changements sans transition ; vérification du cours à sa place.

La page commune contient déjà tout ça pour chaque cours, sans rien faire : lecteur, clavier, Exporter, Importer et « Réinitialiser la progression » (le cours ou une partie). Ne le recode pas.

Ce qu'elle demande : revenir en un coup à l'endroit où elle était, beaucoup de détail dans les calculs, des animations utiles, tout utilisable au doigt et au clavier, clair et sombre selon l'appareil.

## Ses exercices
Photo, PDF ou LaTeX : range l'original dans `cours/<source>/mes-exercices/`. La rubrique « Mes exercices » est encore vide dans la page : au premier envoi, ajoute-la avec énoncé, indice, solution détaillée et partie, ainsi que le paquet de cartes « Exercices ». Écris si la solution vient de toi.
