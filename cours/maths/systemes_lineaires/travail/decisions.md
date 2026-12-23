# Décisions du lecteur : Systèmes linéaires

## Contradictions
- **C1. Définition d'un système échelonné** (R38 et R39).
  - L2 p. 2 : pivots sur la diagonale ($a_{1,1},\dots,a_{r,r}$ non nuls), puis des équations auxiliaires $0=b_i$.
  - L3 p. 6 : le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.
  - Nature : les deux notions ne coïncident pas. Le système de l'exemple 7 de L3 (inconnues principales $x_1,x_2,x_4$) est échelonné au sens de L3 et pas au sens de L2, sauf si l'on permute les inconnues.
  - Programme : silencieux. PTSI et PT ne définissent pas « système échelonné » ; seul l'algorithme du pivot y figure.
  - Traitement : les deux définitions sont gardées côte à côte en II.C.1, avec la mention « le programme officiel ne fixe pas de définition ». Le vocabulaire et les énoncés de II.C.2 et II.C.3 (L2) suivent la définition de L2 ; les systèmes réduits et leurs exemples (L3) suivent celle de L3.

## Différences de forme (pas des contradictions)
- Corps de base : L3 écrit « réels », L1 et L2 écrivent $\mathbb{K}$, et L3 p. 5 autorise les complexes. Forme générale retenue : $\mathbb{K}$.
- Système de Cramer (R74) : L2 le définit par « $n$ équations, $n$ inconnues, unique solution » ; le programme PTSI par « $A$ carrée et inversible ». Formulations équivalentes : garder L2. La version du programme peut figurer dans les attendus.
- Choix du pivot : dans la colonne de $x_1$ (L1, L3) ou parmi tous les coefficients (L2, pivot total). Deux méthodes, deux lignes (R56 et R58).
- Structure des solutions : forme matricielle (L1) et p-uplets (L2) pour la même propriété, réunies en R27.

## Hors programme
Le programme PT consolide les acquis de première année sans les répéter : une notion du programme PTSI n'est donc pas marquée « hors programme PT ».
- **HP PTSI et PT** : formules de Cramer (R82, R83, R84, R85), nommément exclues par les deux programmes. La forme échelonnée réduite, absente des deux mais non exclue, n'est pas marquée.
- **Non marqués, bien que le mot soit absent des programmes** : systèmes triangulaires et échelonnés et leur vocabulaire, qui sont les étapes mêmes de l'algorithme du pivot (au programme PTSI) ; méthode de substitution et systèmes à paramètres, qui sont des applications de cet algorithme ; nombre de solutions (R65, R69), lié à la structure et à la dimension de l'espace des solutions (PTSI).

## Plan
- Ordre du programme PTSI pour I (écriture matricielle, système homogène, compatibilité, structure), puis pivot (II) et Cramer (III).
- Les petits systèmes à interprétation géométrique, vus tôt dans le programme, sont réunis en IV : les méthodes de L2 (p. 10-11) y utilisent le rang et l'échelonnement. Tout le contenu géométrique reste ainsi dans une seule partie.

## Éléments des sources non repris
- Liens vidéo et fiche d'exercices (L3 p. 1), liste des auteurs (L3 p. 10), renvois « Mise en œuvre : exercice 5.x » (L2) et « exercice 19.1 » (L1 p. 14), dont les énoncés ne sont pas dans les sources.
- Les mini-exercices de L3 sans correction sont écartés (R37, R48, R52, R64, R67, R68, R86, R89, R93). R26 est gardé (l'énoncé donne le résultat), R32 aussi (corrigé trouvé, L1 p.28).

## Énoncés à compléter (hypothèse déduite du contexte)
- R2, R6 : coefficients dans $\mathbb{K}$, $n\geqslant1$. R18 : mêmes inconnues. R20 : tailles $A\in\mathcal{M}_{n,p}(\mathbb{K})$, $X\in\mathcal{M}_{p,1}(\mathbb{K})$, $B\in\mathcal{M}_{n,1}(\mathbb{K})$.
- R27 : système compatible. R30 : coefficient non nul devant $L_i$. R97 : vecteur directeur non nul. R102 : droites parallèles et distinctes.

## Mise à niveau avec les prompts actuels (23/12/2026)
- Exercices sans correction : corrigé cherché dans tous les manuels du dépôt ; écartés, complétés ou réduits, voir `signalements/` et `recoupement.md`.
- Figure R103 dessinée d'après sa description.

## Règle « hors programme » en vigueur (23/12/2026)
- Elle remplace toute décision antérieure sur ces mentions : mention seulement si l'un des programmes exclut la notion noir sur blanc, ou si elle en découle. Tout le reste : aucune mention, même absent des deux programmes. Aucun contenu retiré.
- Exclusions et notions marquées : formules de Cramer (PTSI, PT) : R82 à R85.
- Mention retirée le 23/12/2026 (dernière révision) : R49, R50, R51, R54, R62, R63.
