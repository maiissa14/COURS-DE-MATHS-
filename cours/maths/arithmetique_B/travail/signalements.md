# Signalements : arithmetique_B

## I

ERREUR | R17 | preuves/I.tex | L3 p.19 | valeur absolue de a fois b ≤ - valeur absolue de a ≤ a | - (valeur absolue de a) b ≤ - (valeur absolue de a) ≤ a | la ligne conclut que A contient - (valeur absolue de a)
EVITEE | R17 | - | L4 p.1 | énoncé sans r < b non repris : l'énoncé retenu est celui de L3 p.3, complet
CONTRADICTION | R2 | corps/I.tex | L1 p.2, L3 p.2 | D(a) diviseurs dans N ; D(a) diviseurs dans Z | programme : diviseurs dans N, sans notation
CONTRADICTION | R12 | corps/I.tex | L1 p.2, L3 p.2 | D(0) = N ; D(0) = Z | programme : diviseurs dans N, sans notation
COMPLETE | R9 | corps/I.tex | L3 p.3 | diviseur commun n entier relatif | la preuve écrit a et b comme multiples entiers de n
COMPLETE | R20 | preuves/I.tex | L4 p.2 | existence prouvée seulement pour a ≥ 0, cas a < 0 renvoyé à la première preuve | la source suppose a ≥ 0 « pour simplifier »

## II

ERREUR | R38 | methodes/II.tex | L1 p.4 | return a placé dans la boucle while (corps non indenté sous while) | sortir return a de la boucle : corps « (a,b) = (b,a%b) » indenté sous while, puis return a au niveau du while | L1 p.4 et L3 p.5 : il faut recommencer jusqu'à b nul
ERREUR | R38 | methodes/II.tex | L3 p.5 | return a placé dans la boucle while (corps non indenté sous while) | même correction que pour L1 p.4 | texte de L3 p.5
EVITEE | R41 | - | L4 p.3 | la phrase « le reste est plus petit que le quotient » n'est pas reprise : version correcte de L1 et L3 utilisée
ERREUR | R83 | corps/II.tex | L3 p.9 | a_1 \wedge a_1 \wedge \dots \wedge a_{s+1} | a_1 \wedge a_2 \wedge \dots \wedge a_{s+1} | L3 p.9, principe de démonstration de la proposition 15
ERREUR | R84 | preuves/II.tex | L3 p.21 | s+1 entiers non nuls a_1, a_1, \dots, a_{s+1} | a_1, a_2, \dots, a_{s+1} | même preuve, ligne suivante
ERREUR | R84 | preuves/II.tex | L3 p.21 | l'identité de Bézout (théorème~\ref{e:R68}) fournit d' v_{s+1} + a_{s+1} u_{s+1} = d | renvoyer à l'existence des coefficients de Bézout : théorème~\ref{e:R53} | L3 p.6
EVITEE | R68 | - | L4 p.5 | énoncé repris de L3, la formule mal placée de L4 n'apparaît pas
CONTRADICTION | R34 | corps/II.tex | L1 p.3, L3 p.4, L4 p.2 | PGCD de 0 et 0 non défini, ou égal à 0 par convention | programme : l'un au moins des deux entiers est non nul
COMPLETE | R33 | exemples/II.tex | L4 p.2 | a > 0 (ou a ≥ 0 avec la convention 0 ∧ 0 = 0) | décision du tableau et convention de L3 p.4
COMPLETE | R65 | exemples/II.tex | L4 p.4 | - | original conservé : les deux lignes intermédiaires de la remontée restent en pointillés (« À vous de finir les calculs »)

## III

EVITEE | R90 | - | L4 p.5 | énoncé mal placé non recopié : le cours donne l'énoncé complet de L3 avec sa preuve
EVITEE | R96 | - | L4 p.6 | la version « plus petit entier ≥ 0 » n'est pas un énoncé ; elle figure seulement dans l'encadré « Erreur à éviter »
ERREUR | R113 | exemples/III.tex | L4 p.5 | la ligne 23 = 161 - 3 × 46 apparaît deux fois dans la remontée | 23 = 161 - 3 × 46 = 161 + (368 - 2 × 161) × (-3) = 161 × 7 + 368 × (-3) | résultat repris L4 p.6
CONTRADICTION | R96 | corps/III.tex | L1 p.4, L3 p.10, L4 p.6 | plus petit multiple commun strictement positif / plus petit entier ≥ 0 divisible par a et b (fausse : 0 pour 12 et 9) | silencieux
COMPLETE | R110 | corps/III.tex | L4 p.5 | a et b non tous les deux nuls | le PGCD a ∧ b doit être défini (décision R110)
COMPLETE | R110 | corps/III.tex | L4 p.5 | coefficients b/d et -a/d, et preuve générale du second point | la source dit « fixés » ; preuve calquée sur la troisième étape de l'exemple, cas a = 0 traité à part
COMPLETE | R103 | methodes/III.tex | L3 p.11 | multiple commun « positif » | sans cela, l’opposé du PPCM vérifie aussi l’implication

## IV

EVITEE | R134 | - | L4 p.7 | listes du crible abîmées par la conversion ; chaque étape a été refaite dans exemples/IV.tex, les nombres barrés n'étant pas repris
ERREUR | R149 | preuves/IV.tex | L3 p.15 | w = produit des p_j^{α_j} pour j ≠ i, premier avec p | premier avec p_i | lemme 26, L3 p.15
EVITEE | R157 | - | L3 p.16 | « les diviseurs d de a » non repris : l'énoncé vient de L1 et porte sur les diviseurs positifs de n
ILLISIBLE | R155 | preuves/IV.tex | L3 p.23 | fin de la justification de la finitude des produits d et m : seule l'inclusion {min > 0} dans {max > 0} est lisible ; la suite (sans doute {max > 0} incluse dans la réunion de {v_p(a) > 0} et {v_p(b) > 0}) manque, et l'inclusion lisible ne prouve pas à elle seule que ces ensembles sont finis
COMPLETE | R135 | corps/IV.tex | L4 p.8 | n ≥ 2 | la preuve écrit n = ab avec a, b ≥ 2 ; l'énoncé est faux ou vide pour n < 2
NOTATION | R157 | corps/IV.tex | - | diviseur de n noté e, d'exposants δ_i (annoncé par « Dans la suite, on note »)

## V

ERREUR | R172 | preuves/V.tex | L4 p.10 | il existe ℓ tel que c ≡ d + ℓn | c = d + ℓn | même ligne : a = b + kn
ERREUR | R186 | preuves/V.tex | L4 p.11 | x est solution ⟺ ∃y ax = c + yn ⟺ ∃y ax - yn = c ⟺ (a ∧ n) divise c | la dernière équivalence porte sur l'existence d'une solution : il existe x solution ⟺ ∃(x, y) ax - yn = c ⟺ (a ∧ n) divise c | à x fixé, (a ∧ n) divise c n'entraîne pas que x soit solution
ERREUR | R189 | preuves/V.tex | L3 p.24 | accolade « k - 1 facteurs » sur la fraction p(p-1)(p-2)⋯ / (k (k-1)!) | isoler p/k et faire porter « k - 1 facteurs » sur (p-1)(p-2)⋯ / (k-1)! | le numérateur écrit garde ses k facteurs
ERREUR | R193 | preuves/V.tex | L4 p.12 | avant-dernier terme du développement de (a+1)^p : binom(p,1), écrit deux fois | binom(p,1) a | formule du binôme
EVITEE | R194 | - | L3 p.24 | renvoi fait directement à l'énoncé d'existence d'un inverse (R181)
COMPLETE | R167 | preuves/V.tex | L4 p.9 | vérification de la réflexivité, de la symétrie et de la transitivité | la source écrit seulement « utiliser la définition »
COMPLETE | R184 | corps/V.tex | L3 p.18 | a ∧ n = 1 | la remarque suit la proposition où a est inversible
COMPLETE | R193 | preuves/V.tex | L4 p.12 | cas a ≤ 0 rédigé | a est congru modulo p à un entier naturel (L3 p.24)
CONTRADICTION | R164 | corps/V.tex | L3 p.17, L4 p.9 | module dans Z puis N ; module n ≥ 2 (deux conventions) | programme silencieux
NOTATION | R186 | preuves/V.tex | - | équation écrite ax ≡ c [n], inconnue auxiliaire y
NOTATION | R192 | preuves/V.tex | - | propriété de récurrence notée H_a, car n est le module

## lecteur

ERREUR | R38 | - | L1 p.4 | return a placé dans la boucle while | sortir return a de la boucle : corps « (a,b) = (b,a%b) » indenté sous while, puis return a au niveau du while | L1 p.4 et L3 p.5 : il faut recommencer jusqu'à b nul
ERREUR | R38 | - | L3 p.5 | return a placé dans la boucle while | même correction que pour L1 p.4 | texte de L3 p.5
ERREUR | R41 | - | L4 p.3 | à chaque étape le reste est plus petit que le quotient | le reste est plus petit que le diviseur | théorème de la division euclidienne, L4 p.1
ERREUR | R17 | - | L4 p.1 | a = bq + r et 0 ≤ r | a = bq + r et 0 ≤ r < b | L3 p.3 et preuve de L4 p.2
ERREUR | R17 | - | L3 p.19 | valeur absolue de a fois b ≤ - valeur absolue de a ≤ a | - (valeur absolue de a) b ≤ - (valeur absolue de a) ≤ a | la ligne conclut que A contient - (valeur absolue de a)
ERREUR | R83 | - | L3 p.9 | a_1 ∧ a_1 ∧ … ∧ a_{k+1} | a_1 ∧ a_2 ∧ … ∧ a_{k+1} | L3 p.9, principe de démonstration de la proposition 15
ERREUR | R84 | - | L3 p.21 | k + 1 entiers non nuls a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | même preuve, ligne suivante
ERREUR | R84 | - | L3 p.21 | l'identité de Bézout (théorème 9) donne d'v + a_{k+1}u = d | c'est le théorème 8 (coefficients de Bézout pour un PGCD quelconque) | L3 p.6
ERREUR | R68 | - | L4 p.5 | formule au + bv = 1 séparée de l'énoncé du corollaire 2 | la replacer après « il existe u, v tels que » | preuve du corollaire 2, L4 p.5
ERREUR | R90 | - | L4 p.5 | énoncé du lemme de Gauss placé avant la preuve du corollaire 1 | le replacer sous le titre du corollaire 3, avec a, b, c entiers relatifs | L3 p.12
ERREUR | R96 | - | L4 p.6 | plus petit entier ≥ 0 divisible par a et par b | plus petit entier > 0 divisible par a et par b, a et b non nuls | L1 p.4, L3 p.10, décision C3
ERREUR | R113 | - | L4 p.5 | tableau de la remontée : la ligne 23 = 161 - 3 × 46 apparaît deux fois | 23 = 161 - 3 × 46 = 161 + (368 - 2 × 161) × (-3) = 161 × 7 + 368 × (-3) | résultat repris L4 p.6
ERREUR | R134 | - | L4 p.7 | listes du crible collées, symboles entourés mal lus, 2 non entouré et 24, 25 absents de la dernière liste | nombres de 2 à 25 ; restent 2, 3, 5, 7, 11, 13, 17, 19, 23 | texte de L4 p.7
ERREUR | R149 | - | L3 p.15 | q produit des p_j^{α_j} pour j ≠ i, premier avec p | premier avec p_i | lemme 26, L3 p.15
ERREUR | R157 | - | L3 p.16 | les diviseurs d de a s'écrivent | les diviseurs positifs de n s'écrivent | L1 p.6
ERREUR | R172 | - | L4 p.10 | il existe ℓ tel que c ≡ d + ℓn | c = d + ℓn | même ligne : a = b + kn
ERREUR | R194 | - | L3 p.24 | d'après la proposition 32, il existe k tel que nk ≡ 1 [p] | c'est la proposition 31 (existence d'un inverse) | L3 p.17
ILLISIBLE | L3 p.23 | proposition 28 : fin de la chaîne d'inclusions qui montre que l'ensemble des p tels que max(v_p(a), v_p(b)) > 0 est fini ; il est contenu dans la réunion des ensembles finis où v_p(a) > 0 et où v_p(b) > 0
ECARTE | L4 p.3 | division euclidienne de 111 111 par l'année en cours
ECARTE | L4 p.3 | diviseurs positifs communs à 10 008 et 10 014
ECARTE | L4 p.4 | calcul de trois PGCD
ECARTE | L4 p.4 | entiers entre 1 et 50 premiers avec 50, puis avec 52
ECARTE | L4 p.6 | coefficients de Bézout pour (560, 133) et (12121, 789)
ECARTE | L4 p.6 | a et a + 1 premiers entre eux par Bézout (déjà prouvé dans L3 p.8)
ECARTE | L4 p.6 | trois équations ax + by = c
ECARTE | L4 p.6 | couples de PGCD 12 et de PPCM 360
ECARTE | L4 p.9 | n! + 1 n'est divisible par aucun entier de 2 à n
ECARTE | L4 p.9 | nombres premiers jusqu'à 103
ECARTE | L4 p.9 | décomposition, PGCD et PPCM de 2340 et 15288
ECARTE | L4 p.9 | décomposition et nombre de diviseurs de 48400
ECARTE | L4 p.9 | produit du PGCD et du PPCM par les facteurs premiers (déjà prouvé dans L3 p.16)
ECARTE | L4 p.12 | restes modulo 10, 11 et 12 de 122 + 455, 122 × 455 et 122^455
ECARTE | L4 p.12 | 3^10 modulo 23
ECARTE | L4 p.12 | 3^100 modulo 23
ECARTE | L4 p.13 | équations 3x ≡ 4 modulo 7 et 4x ≡ 14 modulo 30
QUESTION | L2 | Ce fichier ne contient que des polynômes et des fractions rationnelles, rien sur les entiers : il est entièrement écarté. Manque-t-il un fichier « arithmétique des entiers » du même auteur, auquel L2 renvoie ?
QUESTION | L3 | Le programme PTSI exclut « toute étude systématique de l'arithmétique » sans nommer Bézout, Gauss, les valuations ni les congruences : ces notions sont gardées sans mention hors programme. Faut-il les marquer HP PT/PTSI ?
