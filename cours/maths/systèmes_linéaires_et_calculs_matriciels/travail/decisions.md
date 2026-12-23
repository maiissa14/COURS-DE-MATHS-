# Décisions : Systèmes linéaires et Calculs Matriciels

## Exclusions relevées dans les deux programmes
- PTSI (`programme_1.md`, l. 1643-1646) : « Le vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme. » Même phrase en PT (`programme_2.md`, l. 326-327).
- PTSI (l. 1002-1004) : « Matrice inversible, inverse. Groupe linéaire. Notation GLn(K). On vérifie les propriétés lui conférant une structure de groupe, mais la définition axiomatique des groupes est hors programme. » Même exclusion l. 1517-1519 et en PT, l. 541-544 (groupe orthogonal).
- PTSI (l. 1673) et PT (l. 353) : « Déterminant d'un produit de matrices carrées. La démonstration est hors programme. »
- PTSI (l. 1679) et PT (l. 359) : « La notion de comatrice est hors programme. » (aucune source du chapitre n'en parle).
- « Toute technicité est exclue » (PTSI, systèmes linéaires et calcul de l'inverse) : ce n'est pas une exclusion de notion, aucune mention.

## Mentions `HP PT/PTSI` retenues
- Formules de Cramer (exclues noir sur blanc) : R311, R312, R313.
- Découlent de la définition axiomatique des groupes (groupe, anneau, sous-anneau, sous-groupe) : R27, R180, R181, R226, R247, R319.
- Démonstration seule : R308 (det(MN) = det(M)det(N) en taille 2) ; l'énoncé R307 n'a aucune mention.
- Aucune mention pour : groupe linéaire GL_n (au programme PTSI), système de Cramer (au programme), déterminant et inverse en taille 2 (au programme), trace (au programme PT), produit par blocs, sous-espace affine, forme échelonnée réduite, indice de nilpotence (absents ou non exclus).

## Contradictions
- **C1** (R1) : corps de base. L2:p1 : $\mathbb K$ est un corps quelconque ($\mathbb Q$, $\mathbb R$, $\mathbb C$). L1:p1, L3:p1, L4:p2, L5:p2, L6:p1 : $\mathbb K=\mathbb R$ ou $\mathbb C$. Programme officiel : $\mathbb R$ ou $\mathbb C$.
- **C2** (R88) : sens du symbole $\sim$. L2:p14 : opérations sur les lignes seulement. L1:p11 et L3:p13 : lignes ou colonnes, L3 ajoutant $\underset{L}{\sim}$ et $\underset{C}{\sim}$. Programme silencieux. Décision : notations de L3 partout ; les $\sim$ de L2 et ceux des calculs sur les lignes de L1 s'écrivent $\underset{L}{\sim}$.
- **C3** (R89) : matrice de dilatation. L1:p2 : $\lambda\in\mathbb K$ quelconque, donc 0 permis. L2:p13, L3:p13, L4:p10, L5:p10 : facteur non nul. Programme officiel : facteur non nul dans l'opération $L_i\leftarrow\lambda L_i$ (`programme_1.md`, l. 430). Avec un facteur nul la matrice n'est pas inversible.
- **C4** (R135, conséquence pour R143) : système échelonné. L6:p2 : les pivots sont $a_{1,1},\dots,a_{r,r}$ (diagonale). L7:p6 : le nombre de coefficients nuls en début de ligne croît strictement (pivots pas forcément sur la diagonale ; même idée pour les matrices, L2:p14). Programme silencieux. L'algorithme de L6 permet d'échanger des inconnues pour obtenir sa forme, celui de L7 n'en a pas besoin.
- **C5** (R154, R155) : substitution. L7:p2 la présente comme première méthode, L6:p4 la réserve aux systèmes très simples (n et p au plus égaux à 2), L3:p8 l'interdit. Programme officiel : algorithme du pivot.
- **C6** (R193) : indice de nilpotence. L1:p6 affirme que l'ordre est toujours au moins 2. L3:p3, L4:p16, L5:p16 : plus petit entier k non nul tel que $A^k=0$, ce qui donne 1 pour la matrice nulle. Programme silencieux (seulement « exemples d'éléments nilpotents »).

## Différences de forme (pas de contradiction)
- Système de Cramer : défini par « matrice inversible » (L3, L4, L5, programme) ou par « unique solution » (L6) ; les deux sont équivalents (R277). Garder R275 comme définition et R276 comme formulation équivalente.
- L4 et L5 sont deux éditions du même chapitre ; L4 utilise le vocabulaire des groupes et des anneaux, L5 non. Énoncé principal : version L5, remarques de L4 gardées avec leur mention.
- Factorisation de $A^k-B^k$ : L1 au rang k+1, les autres au rang k.

## Plan
- Ordre du programme PTSI : matrices, opérations élémentaires, systèmes linéaires, matrices carrées ; l'inversibilité forme une partie à part (partie V).
- La matrice identité est définie en I.C.2 (nécessaire au produit et aux matrices d'opérations élémentaires).
- L'inversibilité des matrices d'opérations élémentaires est en V.B.1, après la définition de l'inverse.
- Attention à l'ordre : la preuve de R315 utilise R269 ou R272, placés avant.

## Énoncés à compléter (à signaler par le rédacteur)
R28, R29, R52, R53, R65, R66, R73, R164, R269, R279 : la précision à ajouter est écrite dans la colonne « décision » du tableau.

## Résultats laissés à démontrer, gardés sans preuve
R28, R29, R119, R234.

## Notations (changements locaux à annoncer)
- Exposants : toujours k ; p et n restent des tailles. Dans la formule du binôme, l'indice de sommation est ℓ.
- Systèmes : le rang d'un système échelonné est noté ρ (r en L6), car r est aussi une taille ; à annoncer dans R137. Il remplace r dans R135, R138, R139, R157.
- Suites de matrices : rang noté m, taille de la matrice p (R206 à R208, R209) ; à annoncer.
- Exemple de R160 : m est le paramètre du système (partie III), sans rapport avec le rang des suites (partie IV).
- Produit de plusieurs matrices inversibles (R260) : m est le nombre de facteurs ; à annoncer.
- Taille 2 (partie V.E) : disposition a b / c d et second membre (e,f) ; les énoncés et preuves de L3 sont à transcrire avec ces lettres.
- Décomposition symétrique + antisymétrique (R235) : $S_M$ et $A_M$, pour ne pas confondre avec le système (S) et la matrice A.
- R203 : la matrice nilpotente notée D dans la source devient N.
- Exemples de géométrie : le second point nommé A dans L6 (R176) est noté autrement que celui de R174.
- Produit matriciel : préciser le symbole $\times$ seulement si nécessaire.
