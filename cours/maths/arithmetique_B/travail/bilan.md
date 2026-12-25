# Bilan : arithmetique_B

196 notions, dont 3 hors programme ; 1 figures.

## Questions pour toi

- L2 — Ce fichier ne contient que des polynômes et des fractions rationnelles, rien sur les entiers : il est entièrement écarté. Manque-t-il un fichier « arithmétique des entiers » du même auteur, auquel L2 renvoie ?
- L3 — Le programme PTSI exclut « toute étude systématique de l'arithmétique » sans nommer Bézout, Gauss, les valuations ni les congruences : ces notions sont gardées sans mention hors programme. Faut-il les marquer HP PT/PTSI ?

Contrôle réussi.

## Erreurs de maths corrigées : 11

- R17, L3 p.19 : \lvert a\rvert b ≤ −\lvert a\rvert ≤ a → −\lvert a\rvert b ≤ −\lvert a\rvert ≤ a (la ligne conclut que A contient −\lvert a\rvert)
- R38, L1 p.4, L3 p.5 : corps de la boucle while non indenté → corps indenté sous while, return a au niveau du while (il faut recommencer jusqu'à b nul)
- R83, L3 p.9 : a_1 ∧ a_1 ∧ … ∧ a_{s+1} → a_1 ∧ a_2 ∧ … ∧ a_{s+1} (principe de démonstration de la proposition 15)
- R84, L3 p.21 : a_1, a_1, …, a_{s+1} → a_1, a_2, …, a_{s+1} (même preuve, ligne suivante)
- R84, L3 p.21 : identité de Bézout (théorème R68) → existence des coefficients de Bézout (théorème R53) (d n'est pas supposé égal à 1)
- R113, L4 p.5 : ligne 23 = 161 − 3 × 46 écrite deux fois → ligne écrite une fois (doublon dans la remontée)
- R149, L3 p.15 : w premier avec p → w premier avec p_i (lemme 26)
- R172, L4 p.10 : c ≡ d + \ell n → c = d + \ell n (même ligne : a = b + kn)
- R186, L4 p.11 : x solution équivaut à (a ∧ n) divise c → il existe une solution si et seulement si (a ∧ n) divise c (à x fixé, l'équivalence est fausse)
- R189, L3 p.24 : accolade k − 1 facteurs sur un numérateur de k facteurs → p/k isolé, accolade sur (p−1)(p−2)⋯ (le numérateur écrit garde ses k facteurs)
- R193, L4 p.12 : \binom{p}{1} (deux fois) → \binom{p}{1} a (formule du binôme)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 0

## Erreurs des sources absentes du cours : 8

- R17 — L4 p.1 — énoncé sans r < b non repris : l'énoncé retenu est celui de L3 p.3, complet
- R41 — L4 p.3 — la phrase « le reste est plus petit que le quotient » n'est pas reprise : version correcte de L1 et L3 utilisée
- R68 — L4 p.5 — énoncé repris de L3, la formule mal placée de L4 n'apparaît pas
- R90 — L4 p.5 — énoncé mal placé non recopié : le cours donne l'énoncé complet de L3 avec sa preuve
- R96 — L4 p.6 — la version « plus petit entier ≥ 0 » n'est pas un énoncé ; elle figure seulement dans l'encadré « Erreur à éviter »
- R134 — L4 p.7 — listes du crible abîmées par la conversion ; chaque étape a été refaite dans exemples/IV.tex, les nombres barrés n'étant pas repris
- R157 — L3 p.16 — « les diviseurs d de a » non repris : l'énoncé vient de L1 et porte sur les diviseurs positifs de n
- R194 — L3 p.24 — renvoi fait directement à l'énoncé d'existence d'un inverse (R181)

## Contradictions entre sources : 5

- R2 — corps/I.tex — L1 p.2, L3 p.2 — D(a) diviseurs dans N ; D(a) diviseurs dans Z — programme : diviseurs dans N, sans notation
- R12 — corps/I.tex — L1 p.2, L3 p.2 — D(0) = N ; D(0) = Z — programme : diviseurs dans N, sans notation
- R34 — corps/II.tex — L1 p.3, L3 p.4, L4 p.2 — PGCD de 0 et 0 non défini, ou égal à 0 par convention — programme : l'un au moins des deux entiers est non nul
- R96 — corps/III.tex — L1 p.4, L3 p.10, L4 p.6 — plus petit multiple commun strictement positif / plus petit entier ≥ 0 divisible par a et b (fausse : 0 pour 12 et 9) — silencieux
- R164 — corps/V.tex — L3 p.17, L4 p.9 — module dans Z puis N ; module n ≥ 2 (deux conventions) — programme silencieux

## Énoncés complétés : 11

- R9 — corps/I.tex — L3 p.3 — diviseur commun n entier relatif — la preuve écrit a et b comme multiples entiers de n
- R20 — preuves/I.tex — L4 p.2 — existence prouvée seulement pour a ≥ 0, cas a < 0 renvoyé à la première preuve — la source suppose a ≥ 0 « pour simplifier »
- R33 — exemples/II.tex — L4 p.2 — a > 0 (ou a ≥ 0 avec la convention 0 ∧ 0 = 0) — décision du tableau et convention de L3 p.4
- R65 — exemples/II.tex — L4 p.4 — original conservé : les deux lignes intermédiaires de la remontée restent en pointillés (« À vous de finir les calculs »)
- R110 — corps/III.tex — L4 p.5 — a et b non tous les deux nuls — le PGCD a ∧ b doit être défini (décision R110)
- R110 — corps/III.tex — L4 p.5 — coefficients b/d et -a/d, et preuve générale du second point — la source dit « fixés » ; preuve calquée sur la troisième étape de l'exemple, cas a = 0 traité à part
- R103 — methodes/III.tex — L3 p.11 — multiple commun « positif » — sans cela, l’opposé du PPCM vérifie aussi l’implication
- R135 — corps/IV.tex — L4 p.8 — n ≥ 2 — la preuve écrit n = ab avec a, b ≥ 2 ; l'énoncé est faux ou vide pour n < 2
- R167 — preuves/V.tex — L4 p.9 — vérification de la réflexivité, de la symétrie et de la transitivité — la source écrit seulement « utiliser la définition »
- R184 — corps/V.tex — L3 p.18 — a ∧ n = 1 — la remarque suit la proposition où a est inversible
- R193 — preuves/V.tex — L4 p.12 — cas a ≤ 0 rédigé — a est congru modulo p à un entier naturel (L3 p.24)

## Passages illisibles ou incomplets : 2

- R155 — preuves/IV.tex — L3 p.23 — fin de la justification de la finitude des produits d et m : seule l'inclusion {min > 0} dans {max > 0} est lisible ; la suite (sans doute {max > 0} incluse dans la réunion de {v_p(a) > 0} et {v_p(b) > 0}) manque, et l'inclusion lisible ne prouve pas à elle seule que ces ensembles sont finis
- L3 p.23 — proposition 28 : fin de la chaîne d'inclusions qui montre que l'ensemble des p tels que max(v_p(a), v_p(b)) > 0 est fini ; il est contenu dans la réunion des ensembles finis où v_p(a) > 0 et où v_p(b) > 0

## Exercices sans correction écartés : 17

- L4 p.3 — division euclidienne de 111 111 par l'année en cours
- L4 p.3 — diviseurs positifs communs à 10 008 et 10 014
- L4 p.4 — calcul de trois PGCD
- L4 p.4 — entiers entre 1 et 50 premiers avec 50, puis avec 52
- L4 p.6 — coefficients de Bézout pour (560, 133) et (12121, 789)
- L4 p.6 — a et a + 1 premiers entre eux par Bézout (déjà prouvé dans L3 p.8)
- L4 p.6 — trois équations ax + by = c
- L4 p.6 — couples de PGCD 12 et de PPCM 360
- L4 p.9 — n! + 1 n'est divisible par aucun entier de 2 à n
- L4 p.9 — nombres premiers jusqu'à 103
- L4 p.9 — décomposition, PGCD et PPCM de 2340 et 15288
- L4 p.9 — décomposition et nombre de diviseurs de 48400
- L4 p.9 — produit du PGCD et du PPCM par les facteurs premiers (déjà prouvé dans L3 p.16)
- L4 p.12 — restes modulo 10, 11 et 12 de 122 + 455, 122 × 455 et 122^455
- L4 p.12 — 3^10 modulo 23
- L4 p.12 — 3^100 modulo 23
- L4 p.13 — équations 3x ≡ 4 modulo 7 et 4x ≡ 14 modulo 30

## Figures sans image : 0

## Changements de notation : 3

- R157 — corps/IV.tex — diviseur de n noté e, d'exposants δ_i (annoncé par « Dans la suite, on note »)
- R186 — preuves/V.tex — équation écrite ax ≡ c [n], inconnue auxiliaire y
- R192 — preuves/V.tex — propriété de récurrence notée H_a, car n est le module

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 12

- arithmetique-dans-N-1-p6-2.jpg : pictogramme de livre avec un numéro de page (908)
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p1-1.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p1-2.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p3-1.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p5-1.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-1.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-2.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-3.jpg : hors chapitre : pastille de couleur, dans la partie sur les polynômes
- ch_arithmetique-p3-1.jpg : zigzag gris en marge des mini-exercices
- ch_arithmetique-p4-1.jpg : zigzag gris en marge des mini-exercices
- ch_arithmetique-p9-1.jpg : zigzag gris en marge des mini-exercices
- ch_arithmetique-p13-1.jpg : zigzag gris en marge des mini-exercices

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/Essais/Arithmetique_B_sous_agents.pdf
