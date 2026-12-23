# Signalements, partie VII

## Contradictions traitées
- C7 (R292) : méthode du rang gardée sous la forme de L4 (pivots diagonaux), avec courte mention de la différence avec la forme échelonnée de la partie II.
- D3 (R256, R257, R267) : définition de L5 retenue, définition de L6 donnée comme équivalente.

## Énoncés complétés ou précisés
- R253 (L4:p2, L5:p7) : énoncé mixte (matrice dans les bases canoniques et relation Y = AX).
- R259 (L4:p3, L5:p8) : « X appartient à K^p » (L4) retenu ; L5 p.8 écrit R^p.
- R269 (L6:p2) : cadre ajouté (E de dimension n, base B, A = matrice de la famille), tiré du paragraphe voisin.
- R281, R282 (L5:p12, 22) : tailles et hypothèse d'inversibilité de B explicitées, tirées des preuves.
- R283 (L5:p12) : A dans M_(n,p)(K) précisé.
- R286 (L6:p3) : somme sur les j de [1,p] différents de i (la source écrit « i ≠ j ») ; conservation de l'espace engendré rattachée aux opérations sur les colonnes (texte et preuve voisins).
- R290 (L6:p2-3) : définition de « échelonnée par colonnes » rappelée dans l'énoncé (hors programme PTSI et PT).
- R302 à R305 (L5:p19) : notations (S), (S_0), S_0 annoncées ; R305 sous l'hypothèse « X_1 solution ».

## Preuves et renvois
- R279, R280 : les deux preuves sont sous la preuve R279 (étiquettes pr:R279 et pr:R280). Le corps renvoie à l'énoncé e:R160 (partie IV).
- R280 (L6:p11) : « par le théorème 4 » remplacé par son contenu (endomorphisme injectif en dimension finie donc surjectif), le numéro de ligne du tableau n'étant pas connu ici.
- R283, R288, R304, R273 : la justification d'une phrase donnée par la source est placée en Annexe A.
- R287 : admis (preuve absente des sources, annoncée hors programme).
- R271, R277 : renvois à des pages absentes (L5) omis.

## Changements de notation
- R255 : matrice J de la source notée N, exposant n noté m.
- R258, R289 : w_i notés L_i ; familles écrites entre parenthèses.
- R261 à R266 : f notée u ; vecteurs de la base canonique E_j dans la preuve de R262 ; vecteurs u, v, w de L4 p.8 notés v_1, w_1, w_2.
- R268 : psi et Psi (L5:p22) notés phi (notations.md) ; l'incohérence psi/Psi de la source disparaît avec ce renommage.
- R280 : f notée u, matrice N notée M'.
- R284 : matrice A' de L6 notée B.
- R292 : réduite de Gauss E notée R.

## Figures à extraire
- Aucune.

## Erreurs des sources
ERREUR | R262 | preuves/VII.tex | L5 p.9 | « Notons u l'endomorphisme canoniquement associé à A » | « Notons u l'application linéaire canoniquement associée à A » | A est de taille (n,p)
ERREUR | R268 | preuves/VII.tex | L5 p.22 | « dim Vect(u(e_1),…,u(e_j)) » | « dim Vect(u(e_1),…,u(e_p)) » | le second membre porte sur C_1,…,C_p
ERREUR | R293 | methodes/VII.tex | L4 p.9 | « dans une base B de E_p » | « dans une base B de E » | la famille est formée de vecteurs de l'espace E de dimension n

Note : L4 p.3 écrit a_1,…,a_n pour les p colonnes (R262) ; la version de L5 étant retenue, ce texte n'apparaît pas dans le cours.

## Exercices sans correction écartés
- R301 (L6 p.6) : rang.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R290.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R291, R297.
