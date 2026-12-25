# Bilan : arithmetique_projet

170 notions, dont 99 hors programme ; 1 figures.

Contrôle réussi.

## Erreurs de maths corrigées : 1

- R17, L3 p.19 : $\lvert a\rvert b \leq -\lvert a\rvert \leq a$ → $-\lvert a\rvert b \leq -\lvert a\rvert \leq a$ (signe moins oublié, faux pour a = 1, b = 1)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 6

- R9 — preuves/I.tex — L3 p.19 — Soit n ∈ N* — Soit n ∈ Z*
- R42 — corps/II.tex — L3 p.4 — $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathbb{Z} = \mathcal{D}(0)$ — $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathbb{N} = \mathcal{D}(0)$
- R79 — preuves/III.tex — L3 p.21 — a_1, a_1, …, a_{k+1} — a_1, a_2, …, a_{k+1}
- R134 — preuves/IV.tex — L3 p.15 — q premier avec p — q premier avec p_i
- R159 — preuves/V.tex — L4 p.11 — x solution ⟺ … ⟺ pgcd(a, n) divise b (x fixé) — l'équation a des solutions ⟺ pgcd(a, n) divise b
- R166 — preuves/V.tex — L4 p.12 — binom(p, 1) + 1 — binom(p, 1) a + 1

## Erreurs des sources absentes du cours : 7

- R32 — L1 p.4, L3 p.5 — programme écrit avec la ligne indentée dans la boucle while
- R33 — L4 p.3 — le cours écrit que le reste est strictement plus petit que le diviseur
- R31 — L4 p.3 — restes et quotients réindexés selon les notations, la dernière division r_{k-1} = q_k r_k + 0 porte alors le bon indice
- R78 — L3 p.9 — la version corrigée a_1 ∧ a_2 ∧ … est écrite dans la propriété
- R85 — L4 p.6 — définition par le plus petit entier positif ou nul écartée (décision C1), signalée en Erreur à éviter
- R146 — L3 p.17 — énoncé écrit avec (a, b, a', b') dans Z^4
- R147 — L4 p.10 — la preuve est écrite avec une égalité b = b' + ℓn et non une congruence

## Contradictions entre sources : 1

- R85 — L4 p.6, L1 p.4, L3 p.10 — L4 : plus petit entier positif ou nul divisible par a et b ; L1 et L3 : plus petit multiple commun strictement positif — version de L1 et L3 (0 est multiple de tout entier, L4 donnerait toujours 0)

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 36

- R7 — preuves/I.tex — L1 p.2 — preuve absente des sources — b = ka et c = k'b donnent c = (k'k)a, donc a divise c
- R15 — preuves/I.tex — L3 p.3 — justification sur N et contre-exemple dans Z (exemples cités hors des sources) — réflexivité, antisymétrie par R12 (cas a = 0 à part), transitivité par R7 ; dans Z, 1 et -1 se divisent mutuellement
- R28 — corps/II.tex — L4 p.2 — hypothèse a non nul oubliée pour pgcd(a, ka) = a — ajout de l'hypothèse a non nul (pgcd de 0 et 0 non défini à ce stade)
- R47 — preuves/II.tex — L3 p.6 — preuve absente (« on conserve de façon évidente ») — preuve par passage aux valeurs absolues, équivalence des deux formulations, unicité
- R48 — preuves/III.tex — L3 p.20 — passage des entiers naturels aux entiers relatifs non détaillé — égalité des PGCD des valeurs absolues et changement de signe de u ou v
- R49 — corps/III.tex — L3 p.6 — hypothèse (a, b) différent de (0, 0) pour obtenir un couple différent — hypothèse écrite
- R50 — methodes/III.tex — L3 p.7 — hypothèse b non nul et cas où le premier reste est nul — hypothèse écrite et couple (0, 1)
- R54 — exemples/III.tex — L4 p.4 — lignes intermédiaires de la remontée laissées au lecteur — trois lignes de substitution
- R57 — preuves/III.tex — L3 p.8 — preuve absente (immédiat) — le PGCD des deux diviseurs divise a et b, donc vaut 1
- R63 — preuves/III.tex — L3 p.8 — preuve réduite à un renvoi — PGCD de ka' et kb'
- R64 — preuves/III.tex — L3 p.21 — produit des deux identités non calculé — valeurs explicites de U et V
- R66 — preuves/III.tex — L3 p.8 — preuve absente — cas m ou n nul, puis deux applications du corollaire R65
- R70 — corps/III.tex — L4 p.5 — hypothèse (a, b) différent de (0, 0) — hypothèse écrite
- R70 — preuves/III.tex — L4 p.5 — premier point seulement annoncé comme conséquence de Bézout — preuve des deux sens
- R71 — corps/III.tex — L4 p.5 — hypothèse sur (a, b) et valeurs de alpha et bêta — alpha = b/d et bêta = -a/d
- R71 — preuves/III.tex — L4 p.5 — preuve faite sur un seul exemple — preuve générale avec cas a' nul, réciproque et infinité de solutions
- R73 — exemples/III.tex — L4 p.6 — réciproque non vérifiée — calcul de vérification
- R87 — preuves/III.tex — L3 p.22 — unicité renvoyée au cas du PGCD — divisibilité mutuelle de m et m'
- R92 — preuves/III.tex — L3 p.22 — cas n dans Z non traité — application à la valeur absolue de n
- R94 — preuves/III.tex — L4 p.6 — entiers relatifs non traités (on suppose a et b positifs) — cas non nuls puis cas nul
- R105 — preuves/IV.tex — L4 p.8 — raisonnement par l'absurde laissé au lecteur (un des deux facteurs est au plus la racine de n) — si a et b dépassent la racine de n, alors ab > n, absurde
- R105 — preuves/IV.tex — L4 p.8 — passage d'un petit facteur à un petit facteur premier non démontré — un diviseur premier p de a divise n et vérifie p au plus égal à a
- R118 — preuves/IV.tex — L4 p.8 — cas p1 > q1 traité par « un même raisonnement » — q1 divise n mais ne divise aucun p_i, absurde
- R118 — preuves/IV.tex — L4 p.8 — cas d'un exposant de p1 nul dans n' non traité — les exposants α1 - 1 et β1 - 1 sont nuls en même temps, sinon contradiction par le lemme d'Euclide
- R137 — preuves/IV.tex — L2 p.5 — seule l'idée est donnée pour les entiers — calcul de v_p(n) par additivité, les premiers et les exposants ne dépendent que de n
- R125 — preuves/IV.tex — L3 p.16 — preuve absente, à faire par la description des diviseurs — les deux sens par R123 et l'unicité de la décomposition
- R126 — preuves/IV.tex — L1 p.9 — cas du PPCM donné « de même » — μ est un multiple commun et divise tout multiple commun strictement positif
- R139 — preuves/IV.tex — L3 p.23 — finitude des ensembles, fin de la suite d'inclusions — inclusion dans la réunion des premiers de valuation non nulle pour a ou pour b
- R139 — preuves/IV.tex — L3 p.23 — cas du PPCM donné « de la même façon » — m est un multiple commun et divise tout multiple commun strictement positif
- R142 — preuves/V.tex — L4 p.10 — preuve « utiliser la définition » de l'équivalence — réflexivité, symétrie et transitivité démontrées
- R143 — preuves/V.tex — L3 p.17 — détail du passage par la division euclidienne — existence, unicité du représentant, puis décompte des n classes
- R151 — preuves/V.tex — L4 p.12 — critère par 3 posé en exercice sans preuve — preuve sur le modèle du critère par 9
- R153 — exemples/V.tex — L4 p.10 — puissances successives arrêtées à 2^9 (points de suspension) — calcul de 2^10 à 2^21, reste 29
- R157 — preuves/V.tex — L3 p.18 — sens réciproque « de même » — multiplication par a puis ab ≡ 1
- R160 — preuves/V.tex — L4 p.11 — classes distinctes en nombre pgcd(a, n) affirmées sans preuve — découpage de ℓ par division euclidienne par d et preuve que les d classes sont distinctes
- R166 — preuves/V.tex — L4 p.12 — cas a ≤ 0 « pas dur d'en déduire » — cas a < 0 par un représentant naturel modulo p

## Passages illisibles ou incomplets : 1

- R139 — L3 p.23 — fin de la suite d'inclusions montrant la finitude des ensembles

## Exercices sans correction écartés : 5

- L2 — source entière sur les polynômes et fractions rationnelles, sauf la phrase sur les entiers (l277) reprise en R137
- L4.29,L4.30,L4.31,L4.32 — mini-exercices sans corrigé (PGCD)
- L4.58,L4.60,L4.61 — mini-exercices sans corrigé (Bézout, équations, PPCM)
- L4.80,L4.81,L4.82,L4.83 — mini-exercices sans corrigé (nombres premiers)
- L4.112,L4.114,L4.115,L4.116 — mini-exercices sans corrigé (congruences)

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 12

- arithmetique-dans-N-1-p6-2.jpg : pictogramme de livre avec un numéro de page
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p1-1.jpg : carré de couleur
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p1-2.jpg : bord de cadre
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p3-1.jpg : bord de cadre
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p5-1.jpg : bord de cadre
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-1.jpg : carré de couleur
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-2.jpg : carré de couleur
- arithmetique-dans-Z-ne-pas-prendre-la-partie-polynomes-que-a-p6-3.jpg : carré de couleur
- ch_arithmetique-p3-1.jpg : zigzag de marge des mini-exercices
- ch_arithmetique-p4-1.jpg : zigzag de marge des mini-exercices
- ch_arithmetique-p9-1.jpg : zigzag de marge
- ch_arithmetique-p13-1.jpg : zigzag de marge des mini-exercices

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/Essais/Arithmetique_projet.pdf
