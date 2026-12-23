# Décisions — Déterminants

## Contradictions
- **C1 — Sens du mot « mineur »** (R254, R255). L2 p.3 appelle mineur le nombre signe compris, (−1)^(i+j) fois le déterminant extrait ; L1 p.8, L5 p.12, L6 p.10 et L7 p.5 appellent mineur le déterminant extrait seul, et cofacteur le nombre signe compris. Programme silencieux. Les deux versions sont gardées avec une mention ; tout le cours utilise la version majoritaire (L1, L5, L6, L7). Les formules de développement de L2 sont donc réécrites avec les cofacteurs.
- **C2 — Matrice triangulaire par blocs** (R230, R231, R279). L2 p.6 dit que son déterminant est le produit des coefficients diagonaux ; L6 p.8, L7 p.4 et L8 p.4 disent que c'est le produit des déterminants des blocs diagonaux. Programme silencieux. Version de référence : L6, L7, L8. La phrase de L2 est une erreur interne déjà signalée par l'extraction : la recopier telle quelle dans la méthode R279 avec un signalement ERREUR, que l'agent 3b corrigera.

## Choix de fond
- **D1 — Niveau 1/2.** Le contenu « Déterminants » est le même dans les deux programmes. Mentions : « (hors programme PTSI et PT) » seulement si un programme l'exclut noir sur blanc, ou si cela en découle (règle en fin de fichier).
- **D2 — Valeurs de n.** L1 et L8 supposent n ≥ 2, L4 aussi, L5 et L6 prennent n ≥ 1. Forme retenue : n ≥ 1, avec det (a) = a pour n = 1 (L5 p.7). Les énoncés qui demandent n ≥ 2 le disent (R214 à R217).
- **D3 — Caractérisation du déterminant** (R112, R113). L5 p.4 remplace l'antisymétrie par « deux colonnes identiques donnent 0 ». Énoncés équivalents sur ℝ et ℂ, donc pas de contradiction, mais deux lignes. Version du programme officiel : antisymétrie (R112).
- **D4 — Scalaire dans une dilatation** (R152, R208). L3, L5 et L8 supposent λ non nul ; L1, L2, L4, L6 et L7 non. Différence de forme : énoncé pour tout λ de 𝕂. Préciser que l'opération n'est élémentaire (réversible) que si λ est non nul.
- **D5 — Signature** (R375, R376). L7 la définit par la parité, L6 comme unique morphisme valant −1 sur les transpositions. Définitions équivalentes : garder les deux lignes et le dire.
- **D6 — Définitions du déterminant** (R397, R405, R406). L6 et L7 le définissent par la somme sur les permutations. Version du programme officiel : la caractérisation de II.A.2, qui est la définition du cours ; la formule par permutations est en partie V, hors programme.
- **D7 — Orientation** (R418). Hors programme en dimension quelconque. Le programme PT cite l'orientation d'un espace euclidien de dimension 2 ou 3 et le programme PTSI l'admet dans le plan et l'espace.
- **D8 — Corps.** L6 travaille sur un corps quelconque ; le cours prend ℝ ou ℂ (programme). La partie V signale les énoncés valables sur tout corps et l'hypothèse de caractéristique différente de 2 dans la preuve R399.
- **D9 — Ce qui est marqué HP.** Les notions exclues par le programme (formes multilinéaires, groupe symétrique, formules de Cramer, comatrice, changement de base) et ce qui en découle. Le reste n'est pas marqué (blocs, Vandermonde, mineurs d'ordre k, orientation).
- **D10 — Démonstrations.** Le programme place hors programme les démonstrations du produit et de la transposée, et celle de l'existence pour n ≥ 4. Le développement est de démonstration non exigible. L'énoncé reste au programme ; la mention porte sur la preuve seule.
- **D11 — Ordre des parties.** Partie I : plan et espace (produit mixte). Parties II à IV : ordre du programme (a, b, c), avec les calculs regroupés en III. Parties V et VI : l'essentiel du hors programme, pour ne pas couper le cours.
- **D12 — Preuves de L6.** Elles reposent sur les formes alternées de la partie V (R175, R387 à R407). Les rédiger en Annexe A avec un renvoi à la partie V. Même remarque pour la preuve triangulaire R223 et la preuve par blocs R233.
- **D13 — Dépendances.** La preuve R266 (développement) s'appuie sur II.A.4 pour les lignes et sur la transposée pour les colonnes.

## Changements locaux de notation à annoncer
- Partie II.C.2 : matrice élémentaire notée Q, car E désigne l'espace vectoriel.
- Partie III.A.2 : deux blocs notés A₁ et A₂.
- Partie III.C : déterminant d'ordre n noté D_n.
- Partie VI.B : second membre Y et matrice A^(j).
- Partie VI.C : matrice rectangulaire M.
- Partie VI.D : X est l'indéterminée, un vecteur propre est la colonne V.

## Erreurs de source repérées à la lecture, absentes des extraits
Format : `ERREUR | Rn | fichier .tex | source+page | texte actuel | correction proposée | indice dans la source`. Les fils de rédaction les reprennent dans leurs signalements, avec celles listées en fin de chaque extrait.

ERREUR | R58 | corps/I.tex | L4 p.5 | « l'aire orientée du parallélépipède » | « le volume orienté du parallélépipède » | notation du volume et phrase suivante (« le parallélépipède est alors aplati »)
ERREUR | R70 | corps/I.tex | L4 p.5 | base de ℝ³ si et seulement si det(u, v) ≠ 0 | det(u, v, w) ≠ 0 | première phrase du même théorème
ERREUR | R354 | corps/IV.tex | L4 p.11 | « f ∈ GL(E) est un automorphisme si et seulement si… » | « f ∈ L(E) » | GL(E) est déjà l'ensemble des automorphismes
ERREUR | R446 | corps/VI.tex | L5 p.19 | « pour 1 ⩽ j ⩽ n » | « pour 1 ⩽ j ⩽ p » | les vecteurs sont v₁, …, v_p

## Énoncés imprécis à compléter
Lignes marquées « énoncé à compléter » dans le tableau : écrire le cadre et les hypothèses déduits de la source, puis signaler l'ajout. Le théorème de caractérisation de L2 (R180, R181, R315, R354, R355) emploie A sans l'introduire.

## Chemins
Les fichiers `recoupement.md`, `notations.md`, `corps/`, `preuves/`, etc. placés directement dans `cours/maths/determinants/` sont ceux de l'ancienne version : ne pas les lire. La version à jour est dans `travail/` et `latex/`.

## Mise à niveau avec les prompts actuels (23/12/2026)
- Exercices sans correction : corrigé cherché dans tous les manuels du dépôt ; écartés, complétés ou réduits, voir `signalements/` et `recoupement.md`.
- Figures dessinées d'après leur description, les PDF n'étant pas dans le dépôt. Portraits de Vandermonde (R2) et de Cardan (R4) : non faits, impossibles en TikZ.

## Règle « hors programme » en vigueur (23/12/2026)
- Elle remplace toute décision antérieure sur ces mentions : mention seulement si l'un des programmes exclut la notion noir sur blanc, ou si elle en découle. Tout le reste : aucune mention, même absent des deux programmes. Aucun contenu retiré.
- Exclusions et notions marquées : formes multilinéaires alternées et groupe symétrique (R99, R108, R114, R133, R171, R172, R175, R223, R233, R369 à R402, R404 à R412 sauf R407 et R411) ; démonstrations de l'existence pour n ≥ 4, du produit et de la transposée (R122, R124, R173, R174, R200, R201) ; définition axiomatique des groupes (R189, R359) ; changement de base d'un déterminant (R413 à R416, R419) ; comatrice (R421 à R431) ; formules de Cramer (R432 à R436).
- Mention retirée le 23/12/2026 (dernière révision) : R230, R231, R232, R234, R235, R236, R237, R239, R279, R301, R302, R303, R411, R417, R418, R420, R438, R440, R442, R443, R444, R446, R447.
