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

- L3 (arithmétique dans Z ne pas prendre la partie polynômes que arithmétique .pdf), 12 pages relues. Le PDF s'intitule « Arithmétique des polynômes et fractions rationnelles » (C. Bertault, MPSI) et non « Arithmétique dans Z ». Aucune partie sur les entiers : ni définition, ni théorème, ni preuve, ni exemple.
- Repris dans `L3.md` : seulement les phrases de rappel sur Z des p. 2 (irréductibles, analogue des nombres premiers) et 5 (lemme d'Euclide, valuations p-adiques, unicité de la factorisation première ; PGCD et PPCM par factorisation). La p. 1 renvoie au chapitre « Arithmétique des entiers » sans contenu mathématique : non reprise.
- Figures : aucune.
- À confirmer par l'utilisatrice : bon fichier déposé pour L3 ?

## Partie conversion_L4

# Conversion L4 (ch_arithmetique.pdf)

Pages converties : 1 à 13. Relues en image : 2 à 12. Aucune page illisible. Aucune partie sur les polynômes ni les fractions rationnelles.

## Figures
- p. 2 : division euclidienne posée (6789 par 34) et schéma dividende/diviseur/quotient/reste.
- p. 3 : flèches sur les divisions de l'Exemple 4.
- p. 4 : flèche en U de la remontée (Exemple 8).
- p. 4 : flèche en U de la remontée (Exemple 9).
- p. 7 : crible d'Eratosthène, 4 étapes (4 figures).

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | — | — | L4 p.3 | « Comme à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la ligne continue par 0 ≤ r_{i+1} < r_i, r_i étant le diviseur
ERREUR | — | — | L4 p.6 | ppcm : « le plus petit entier ⩾ 0 divisible par a et par b » | « le plus petit entier > 0 » (a, b non nuls) | 0 est divisible par a et b ; l'exemple donne ppcm(12, 9) = 36
ERREUR | — | — | L4 p.11 | « x ∈ Z est un solution » | « une solution » | accord
ERREUR | — | — | L4 p.12 | « mais il sont tous < p » | « ils sont » | accord

## Partie lecteur

# Signalements du lecteur

## Exercices sans correction écartés
L1, L2 et L3 : aucun énoncé d'exercice (seulement des repères « Exo 17.x » dans L2). L4, « Mini-exercices » sans correction :
- L4 p3 : division euclidienne de 111 111 par l'année en cours.
- L4 p3 : diviseurs positifs communs de 10 008 et 10 014.
- L4 p4 : calcul de trois PGCD (560 et 133 ; 12 121 et 789 ; 99 999 et 1110).
- L4 p4 : entiers de 1 à 50 premiers avec 50, puis avec 52.
- L4 p6 : coefficients de Bézout pour 560 et 133, puis 12 121 et 789.
- L4 p6 : a ∧ (a + 1) = 1 par un corollaire de Bézout (le résultat et cette justification sont dans L2 p8 : gardés en R78).
- L4 p6 : résoudre 407x + 129y = 1, 720x + 54y = 6, 216x + 92y = 8.
- L4 p6 : couples (a, b) de PGCD 12 et de PPCM 360.
- L4 p9 : n! + 1 n'est divisible par aucun entier de 2 à n ; est-il toujours premier ?
- L4 p9 : nombres premiers inférieurs ou égaux à 103.
- L4 p9 : décomposition, PGCD et PPCM de 2 340 et 15 288.
- L4 p9 : décomposition et nombre de diviseurs de 48 400.
- L4 p9 : (a ∧ b)(a ∨ b) = ab par la décomposition (la preuve est dans L2 p16 : gardée en R101, deuxième preuve).
- L4 p12 : restes modulo 10, 11 et 12 de 122 + 455, 122 × 455 et 122^455.
- L4 p12 : critère de divisibilité par 3.
- L4 p12 : 3^10 modulo 23.
- L4 p12 : 3^100 modulo 23.
- L4 p13 : résoudre 3x ≡ 4 [7] et 4x ≡ 14 [30].

## Erreurs et incohérences des sources
ERREUR | R16 | preuves/I.tex | L2:p3,19 | énoncé : « n est un entier non nul » ; preuve : « Soit n ∈ ℕ* » | preuve : « Soit n ∈ ℤ non nul » | l'argument (simplifier par n ≠ 0) ne dépend pas du signe
ERREUR | R31 | exemples/II.tex | L4:p2 | « Pour tout a ≥ 0 : pgcd(a, 0) = a » | a > 0, ou a ≥ 0 avec la convention 0 ∧ 0 = 0 (R36) | définition 2 de L4 (p2) : a et b « non tous les deux nuls » ; L1 et L2 écrivent « a non nul »
ERREUR | R32 | exemples/II.tex | L4:p2 | « pgcd(a, ka) = a, pour tout k ∈ ℤ et a ≥ 0 » | a > 0, ou a ≥ 0 avec la convention 0 ∧ 0 = 0 (R36) | même raison
ERREUR | R44 | corps/II.tex | L4:p6 | « le plus petit entier ≥ 0 divisible par a et par b » | « le plus petit entier strictement positif » (a et b non nuls) | 0 est divisible par tout entier ; L4 p6 : ppcm(12, 9) = 36 ; L1 p4 et L2 p10
ERREUR | R61 | corps/II.tex | L4:p3 | « à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la conclusion de la phrase, 0 ≤ r_{i+1} < r_i, compare le reste au diviseur
ERREUR | R91 | corps/III.tex | L2:p9 | a_1 ∧ a_1 ∧ ⋯ ∧ a_{k+1} = (a_1 ∧ ⋯ ∧ a_k) ∧ a_{k+1} | a_1 ∧ a_2 ∧ ⋯ ∧ a_{k+1} | même relation écrite sans répétition dans le principe de la Prop. 15 (p9)
ERREUR | R92 | preuves/III.tex | L2:p21 | « k+1 entiers non nuls a_1, a_1, …, a_{k+1} » | a_1, a_2, …, a_{k+1} (ou a_1, …, a_{k+1}) | preuve de la Prop. 14 (p21) : « a_1, …, a_{k+1} »
ERREUR | R92 | preuves/III.tex | L2:p21 | « l'identité de Bézout (cf. théorème 9) » pour d'v + a_{k+1}u = d | renvoi au théorème 8 (R63) | le théorème 9 (R77) ne traite que le cas d = 1
ERREUR | R100 | preuves/III.tex | L2:p12,22 | énoncé : ∀n ∈ ℤ ; preuve : ∀n ∈ ℕ, k ∈ ℕ | preuve avec n ∈ ℤ et k ∈ ℤ | énoncé p12 ; le lemme de Gauss (R97) est donné pour des entiers relatifs
ERREUR | R122 | exemples/IV.tex | L4:p7 | le dernier état du crible s'arrête à 23 | liste jusqu'à 25 (24 et 25 rayés) | le texte annonce « de 2 à 25 », et les états précédents vont jusqu'à 25
ERREUR | R134 | corps/IV.tex | L2:p15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | premier avec p_i | la phrase démontre v_{p_i}(n) = α_i
ERREUR | R141 | corps/IV.tex | L2:p16 | « les diviseurs d de a » (Ex. 13) | les diviseurs d de n | l'exemple porte sur n, et L1 p6 écrit « les diviseurs de n »
ERREUR | R153 | corps/V.tex | L2:p17 | ∀(a, b, a', b') ∈ ℤ² | ℤ⁴ | quatre entiers
ERREUR | R153 | preuves/V.tex | L4:p10 | « il existe ℓ ∈ ℤ tel que c ≡ d + ℓn » | c = d + ℓn | même phrase pour a : « a = b + kn », et l'égalité est utilisée ensuite
ERREUR | R165 | preuves/V.tex | L4:p11 | « au + bv = c devient ax - kn = b » | « ax + by = c devient ax - kn = b » | l'équation de la section 2.3 (p5) est ax + by = c
ERREUR | R171 | preuves/V.tex | L2:p24 | « D'après la proposition 32, il existe k ∈ ℤ tel que nk ≡ 1 [p] » | proposition 31 (R160) | c'est la Prop. 31 qui donne l'existence d'un inverse

## Preuves incomplètes dans les sources (à transcrire telles quelles)
- R19, deuxième preuve (L4 p2) : existence rédigée pour a ≥ 0 seulement (« pour simplifier ») ; la première preuve (L2 p19) traite tous les cas.
- R102 (L4 p6) : preuve rédigée pour a > 0 et b > 0 (« pour simplifier »).
- R103 (L4 p5) : pas de preuve générale, la source renvoie à l'exemple R105.
- R73 (L4 p4) : deux lignes de la remontée remplacées par « ⋯ », le résultat est donné.
- R170, deuxième preuve (L4 p12) : cas a ≤ 0 laissé au lecteur (« Il n'est pas dur d'en déduire ») ; la première preuve (L2 p24) le traite.

## Énoncés à compléter (hypothèses tirées du contexte)
- R14 (L2 p3) : introduire d ∈ ℤ (non présenté dans l'énoncé ; preuve p19).
- R15 (L4 p1) : a, b, c ∈ ℤ (cadre de la définition 1).
- R34 (L4 p2) : a, b ∈ ℕ* (lemme 1, juste avant).
- R93 (L2 p10) : k ∈ ℕ* et (a_1, …, a_k) non toute nulle (définition 5, p9).
- R103 (L4 p5) : (a, b) ≠ (0, 0), car la définition du PGCD dans L4 (p2) l'exige.
- R124 (L4 p8) : n ≥ 2 et facteur ≥ 2 (la justification écrit n = a × b avec a, b ≥ 2).
- R141 et R142 (L1 p6) : diviseurs dans ℕ, donc « diviseurs positifs » dans le cadre de ℤ (L2 p16).
- R163 (L2 p18) : a inversible modulo n (hypothèse de la proposition 32, juste avant).
- R168 (L4 p12) : p premier (contexte de la section, et L2 p18).

## Figures
FIGURE | exemples/I.tex | R21 | I.B.2 | après l'égalité de l'exemple R20 | L4 p2 | Division posée de 6789 par 34 et schéma dividende, diviseur, quotient, reste
FIGURE | exemples/II.tex | R58 | II.C.1 | après les divisions de l'exemple R57 | L4 p3 | Algorithme d'Euclide pour 600 et 124
FIGURE | exemples/III.tex | R70 | III.A.2 | après la remontée des calculs de l'exemple R69 | L2 p7 | Remontée de l'algorithme d'Euclide pour 19 et 7
FIGURE | exemples/III.tex | R72 | III.A.2 | après les deux colonnes de calculs de l'exemple R71 | L4 p4 | Descente et remontée de l'algorithme d'Euclide pour 600 et 124
FIGURE | exemples/III.tex | R74 | III.A.2 | après les deux colonnes de calculs de l'exemple R73 | L4 p4 | Descente et remontée de l'algorithme d'Euclide pour 9945 et 3003
FIGURE | exemples/IV.tex | R123 | IV.A.4 | une après chaque étape de l'exemple R122 (quatre figures) | L4 p7 | Crible d'Ératosthène de 2 à 25, étapes 1 à 4
(Pastille décorative de L2 p2 et pictogramme de marge de L1 p6 : sans contenu mathématique, ignorés.)

## Passages illisibles
Aucun dans les textes convertis.

