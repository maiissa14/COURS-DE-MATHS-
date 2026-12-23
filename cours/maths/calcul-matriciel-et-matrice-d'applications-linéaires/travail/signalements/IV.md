# Signalements partie IV

## Contradictions traitées
C6 (R150, R152) : définition de L2/L5 (« de Cramer » = matrice inversible) retenue et donnée comme version du programme ; version de L1 mentionnée en remarque après R152.

## Énoncés complétés
- R133 (L2 p.19, L3 p.9) : A dans M_n(K) inversible, existence et unicité explicitées (définition et preuves).
- R141 (L3 p.9) : A_1,…,A_m dans GL_n(K), m non nul (contexte de la page) ; « de façon analogue » laissé comme simple mention, sans preuve en annexe.
- R145 (L2 p.19, L3 p.10) : simplification à gauche et à droite, C inversible.
- R146 (L3 p.10) : a, b, c, d dans K.
- R147, R148 (L2 p.20) : i différent de j, scalaire de dilatation non nul (L2 p.9-10, L3 p.13, décision C5).
- R149 (L2 p.20) : énoncé en équivalence ; justification : opérations inversibles (R148) et usage « si et seulement si » de l'exemple 29 (L2 p.25).
- R150 (L2 p.21) : inconnue X dans M_(n,1)(K).
- R152 (L2 p.21, L5 p.19) : A dans M_n(K), Y colonne.
- R154 (L3 p.18) : A dans M_n(K), B dans M_(n,1)(K) (théorème 3, L3 p.17).
- R156 (L2 p.22) : n au moins égal à 2.
- R162 (L2 p.25, L3 p.20) : matrice carrée, supérieure ou inférieure.
- R169 (L1 p.8, L2 p.23, L3 p.18) : hypothèse « des opérations de matrices G_1,…,G_s transforment A en I_n » (contexte des trois sources).
- R177 (L1 p.10) : hypothèse a_0 non nul, d non nul, a_k dans K placées dans l'énoncé.

## Preuves et renvois
- R160 : preuves en VII.C.2 (R279, R280), annoncées en toutes lettres sans étiquette.
- R162, troisième preuve : la « proposition 14 » de L5 est remplacée par un renvoi textuel au point VII.C.1.
- R169 et R163 (deuxième preuve) emploient R160 et les endomorphismes canoniquement associés, traités plus loin.
- R141, R142, R155 : sans preuve dans les sources.
- R150 : « proposition 6 » de L2 remplacée par « les colonnes de AB sont les AX_i ».
- Renvois des sources à des pages, exemples ou exercices absents omis (dont exercice 19.12 de R175).

## Exemples et exercices sans correction
R135 (L2 p.19) : inverses donnés sans calcul.

## Changements de notation
- Matrices d'opérations E_i, L_i (L1, L2) et produit E : G_i et G. Matrice échelonnée T (L1) : R. M (L2) : B. Coefficients alpha_k (L2) : lambda_k.
- R137 à R184 : colonne C de l'exemple 25 (L2) renommée X ; V (L3) : B ; indice ell (L3) : k.
- R168 : paramètres alpha, beta renommés lambda, mu. R176 : paramètre alpha renommé lambda ; A(theta) renommée R_theta.
- R150, R151 : second membre B (L3) noté Y ; R163 : E_k (L5) noté F_k.

## Figures
FIGURE FAITE (TikZ) | preuves/IV.tex | R158 | IV.B.3 | preuve de la proposition R157, à la fin de l'étape 3 | L2 p.30 | matrice illustrant l'étape 3 de l'algorithme du pivot

## Erreurs des sources (recopiées telles quelles)
ERREUR | R171 | exemples/IV.tex | L1 p.9 | « L_2 ↔ L_2 » | « L_1 ↔ L_2 » | la matrice suivante a échangé les lignes 1 et 2
ERREUR | R173 | exemples/IV.tex | L2 p.24 | « ce qui facile la suite du processus » | « ce qui facilite la suite du processus » | coquille
ERREUR | R179 | methodes/IV.tex | L1 p.10 | « calculer 'inverse de A » | « calculer l'inverse de A » | coquille
ERREUR | R178 | exemples/IV.tex | L1 p.10 | « A = (matrice A)(matrice A²)(matrice A³) », précédé du produit A×A isolé | écrire séparément A = …, A² = …, A³ = … | la phrase annonce le calcul de A, A², A³ ; les trois matrices juxtaposées se lisent comme un produit
ERREUR | R180 | exemples/IV.tex | L1 p.10 | « En vertu du théorème 12.14, ces opérations préservent l'inversibilité » | renvoyer à l'inversibilité d'un produit de matrices inversibles (ou au corollaire sur les opérations élémentaires) | le théorème 12.14 porte sur l'inversibilité à gauche ou à droite
ERREUR | R163 | preuves/IV.tex | L2 p.31 | « permettant transformer A en I_n » | « permettant de transformer A en I_n » | coquille
ERREUR | R154 | preuves/IV.tex | L3 p.18 | « Alors U à la forme suivante » | « Alors U a la forme suivante » | coquille

## Exercices sans correction écartés
- R144 (L3 p.10) : inverses.
- R168 (L3 p.18) : systèmes, matrices d'opérations, échelonnées.
- R176 (L3 p.12) : inverses numériques, R_θ^{-1}.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R159.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R146, R177, R178.
