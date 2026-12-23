# Signalements : arithmétique

## Partie conversion_L1

# Signalements de conversion, L1 (arithmétique dans N 1.pdf)

- Pages relues en image : 2 à 9 (formules abîmées à l'extraction). Aucune page illisible.
- Figure : [FIGURE p.6 : pictogramme de marge (livre) surmonté du nombre 908, à côté de la remarque sur le nombre de diviseurs] (renvoi décoratif, sans contenu mathématique).
- Encadré de code Python (algorithme d'Euclide, p.4) : transcrit en texte.
- Sommaire (p.1) : annonce des exercices page 660, absents des 9 pages du PDF.
- ERREUR | - | - | L1 p.8 | « tel que $H_k$ soit vérifiée » (démonstration de la proposition 4) | $\mathcal{H}_k$ | la propriété est notée $\mathcal{H}_n$, $\mathcal{H}_2$ sur la même page

## Partie conversion_L2

# Signalements de conversion — L2 (arithmétique Z 2.pdf)

Pages illisibles : aucune.

## Figures
- [FIGURE p.2] pastille décorative avec le numéro de chapitre « 17 ».
- [FIGURE p.7] schéma de remontée de l'algorithme d'Euclide (19 et 7), restes entourés reliés par des traits, deux flèches.

## Erreurs et incohérences internes (recopiées telles quelles)
ERREUR | - | - | L2 p.9 | a_1 ∧ a_1 ∧ ··· ∧ a_{k+1} | a_1 ∧ a_2 ∧ ··· ∧ a_{k+1} | membre de droite (a_1∧···∧a_k)∧a_{k+1}
ERREUR | - | - | L2 p.15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | premier avec p_i | la factorisation est n = p_i^{α_i} q
ERREUR | - | - | L2 p.16 | « les diviseurs d de a » | les diviseurs d de n | l'exemple 13 porte sur n
ERREUR | - | - | L2 p.17 | ∀(a,b,a',b') ∈ Z^2 | ∈ Z^4 | quadruplet
ERREUR | - | - | L2 p.21 | entiers non nuls a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | k+1 entiers distingués par leur indice
ERREUR | - | - | L2 p.21 | cf. théorème 9 de la page 648 | théorème 8 de la page 646 | d n'est pas forcément égal à 1
ERREUR | - | - | L2 p.24 | d'après la proposition 32 de la page 658, il existe k avec nk ≡ 1 [p] | proposition 31 (page 657) | l'existence d'un inverse est la proposition 31

## Partie conversion_L3

# Conversion L3

- L3 (arithmétique dans Z ne pas prendre la partie polynômes que arithmétique .pdf), pages 1-12 : aucune page convertie, pas de `sources/maths/arithmétique/L3.md`. Le PDF s'intitule « Arithmétique des polynômes et fractions rationnelles » (C. Bertault, MPSI) et non « Arithmétique dans Z » ; toutes ses pages traitent des polynômes et des fractions rationnelles, que la consigne demande de ne pas prendre. L'arithmétique dans Z n'y est qu'évoquée en comparaison (p. 1, 2, 5), sans contenu à reprendre.
- À confirmer par l'utilisatrice : bon fichier déposé pour L3 ? (ou un PDF contenant une partie sur l'arithmétique dans Z est-il attendu ?)

## Partie lecteur

# Signalements du lecteur

## Exercices sans correction écartés
Aucun : les sources ne contiennent que des repères « Exo 17.x », sans énoncé d'exercice.

## Erreurs et incohérences des sources
ERREUR | R14 | preuves/I.tex | L2:p3,19 | énoncé : « n est un entier non nul » ; preuve : « Soit n ∈ ℕ* » | preuve : « Soit n ∈ ℤ non nul » | l'argument (simplifier par n ≠ 0) ne dépend pas du signe
ERREUR | R67 | corps/III.tex | L2:p9 | a_1 ∧ a_1 ∧ ⋯ ∧ a_{k+1} = (a_1 ∧ ⋯ ∧ a_k) ∧ a_{k+1} | a_1 ∧ a_2 ∧ ⋯ ∧ a_{k+1} | même relation écrite sans répétition dans le principe de la Prop. 15 (p9)
ERREUR | R68 | preuves/III.tex | L2:p21 | « k+1 entiers non nuls a_1, a_1, …, a_{k+1} » | a_1, a_2, …, a_{k+1} (ou a_1, …, a_{k+1}) | preuve de la Prop. 14 (p21) : « a_1, …, a_{k+1} »
ERREUR | R68 | preuves/III.tex | L2:p21 | « l'identité de Bézout (cf. théorème 9) » pour d'v + a_{k+1}u = d | renvoi au théorème 8 (R48) | le théorème 9 (R55) ne traite que le cas d = 1
ERREUR | R75 | preuves/III.tex | L2:p12,22 | énoncé : ∀n ∈ ℤ ; preuve : ∀n ∈ ℕ, k ∈ ℕ | preuve avec n ∈ ℤ et k ∈ ℤ | énoncé p12 ; le lemme de Gauss (R73) est donné pour des entiers relatifs
ERREUR | R95 | corps/IV.tex | L2:p15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | premier avec p_i | la phrase démontre v_{p_i}(n) = α_i
ERREUR | R101 | corps/IV.tex | L2:p16 | « les diviseurs d de a » (Ex. 13) | les diviseurs d de n | l'exemple porte sur n, et L1 p6 écrit « les diviseurs de n »
ERREUR | R108 | corps/V.tex | L2:p17 | ∀(a, b, a', b') ∈ ℤ² | ℤ⁴ | quatre entiers
ERREUR | R119 | preuves/V.tex | L2:p24 | « D'après la proposition 32, il existe k ∈ ℤ tel que nk ≡ 1 [p] » | proposition 31 (R111) | c'est la Prop. 31 qui donne l'existence d'un inverse

## Énoncés à compléter (hypothèses tirées du contexte)
- R13 (L2 p3) : introduire d ∈ ℤ (non présenté dans l'énoncé ; preuve p19).
- R69 (L2 p10) : k ∈ ℕ* et (a_1, …, a_k) non toute nulle (définition 5, p9).
- R101 et R102 (L1 p6) : diviseurs dans ℕ, donc « diviseurs positifs » dans le cadre de ℤ (L2 p16).
- R114 (L2 p18) : a inversible modulo n (hypothèse de la proposition 32, juste avant).

## Figures
FIGURE | exemples/III.tex | R52 | III.A.2 | après la remontée des calculs de l'exemple R51 | L2 p7 | Remontée de l'algorithme d'Euclide pour 19 et 7
(Pastille décorative de L2 p2 et pictogramme de marge de L1 p6 : sans contenu mathématique, ignorés.)

## Passages illisibles
Aucun dans les textes convertis.

