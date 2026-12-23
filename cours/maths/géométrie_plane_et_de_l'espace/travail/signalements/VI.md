# Signalements : partie VI (produit vectoriel et produit mixte dans l'espace)

## Différences de forme traitées (aucune contradiction propre à la partie VI)

- F1, produit mixte (R284, R285) : les deux écritures sont gardées en deux définitions, avec la mention que la version du programme est (u ∧ v)·w.
- F6, produit vectoriel (R255) : l'écriture de L6 (sinus sans valeur absolue) est donnée comme « autre écriture », avec la précision que l'angle est dans [0, π].
- C2 (angle dans l'espace, traité en partie V) : le cours dit « angle », sans « orienté ».

## Énoncés complétés ou reformulés

- R276 (L6 p.6) : « base orthonormée » complété en « base orthonormée directe ». Justification : la formule en coordonnées n'est donnée par les sources que dans une base orthonormée directe (L5 p.8, L6 p.2), signe opposé sinon (L3 p.14).
- R298 (L3 p.15-16) : « base orthonormée directe » rappelée dans la méthode. Justification : théorème de L3 p.15 auquel la méthode se rattache.
- R299 (L3 p.16, L5 p.10, L6 p.7) : « base orthonormée » complété en « base orthonormée directe ». Justification : L5 Prop. 9, L3 p.15.
- R253 (L5 p.6) : définition de Vect(u,v) et quantificateur (λ, μ) ∈ R² repris du texte voisin.
- R262 (L3 p.13, L5 p.7, L6 p.1, L7 p.5) : énoncé mixte pour deux vecteurs quelconques (le vecteur nul est colinéaire à tout vecteur).
- R265 (L3 p.13-14, L5 p.7, L7 p.5) : énoncé mixte.
- R289 (L3 p.17, L5 p.9, L7 p.7) : énoncé mixte (points A, B, C, D et vecteurs non nuls).

## Changements de notation

- L5 p.7, p.20-21 et L6 : l'angle θ est écrit « l'angle (u,v) ».
- L5, L6 : coordonnées (u1,u2,u3), (v1,v2,v3), (w1,w2,w3) écrites (x,y,z), (x',y',z'), (x'',y'',z'').
- L5 p.9 (trilinéarité) : vecteurs x, y remplacés par u et u'.
- L3 p.15, p.14 : réel a de la multiplication externe écrit λ.
- L3 p.24 : « Det(u;v;w) » écrit [u,v,w] ; L7 « det » écrit [u,v,w] (le mot « déterminant » est conservé).
- L5 p.8 : rappel du déterminant 2×2 écrit avec x, x', y, y' (au lieu de a, b, c, d).
- Renvois aux pages et exercices des livres remplacés par les numéros du cours ou supprimés.

## Exemples sans correction, résultats sans preuve
- R267 (L5 p.7, L7 p.5) : exemple sans correction dans la source (résultats seulement énoncés).
- R283 (L3 p.14) : formule du double produit vectoriel donnée comme exercice, sans preuve.
- R304, R306, R307, R262 : aucune preuve dans les sources.

## Erreurs repérées (recopiées telles quelles dans le cours)

ERREUR | R270 | preuves/VI.tex | L5 p.21 | norme de (norme de v × sin(u,v) × w), avec w = xi + yj | norme de w, avec w = xi + yj déjà de norme (norme de v) sin(u,v) | définition de w juste au-dessus : norme de w = (norme de v) sin(u,v)
ERREUR | R270 | preuves/VI.tex | L5 p.21 | w et n se déduisent respectivement de (norme de v) sin(u,v) i et de (norme de v) sin(u,v) j par une même rotation | n se déduit de (norme de u)(norme de v) sin(u,v) j | n = (norme de u)(-yi + xj) défini juste au-dessus
ERREUR | R272 | preuves/VI.tex | L5 p.21 | λ(‖u‖(x j − y i) + μ‖u‖(x' j − y' i) (parenthèse non fermée) | λ‖u‖(x j − y i) + μ‖u‖(x' j − y' i) | ligne précédente et ligne suivante du même calcul
ERREUR | R272 | preuves/VI.tex | L7 p.6 | l'antisymétrie et la linéarité par rapport à la première variable | l'antisymétrie et la linéarité par rapport à la seconde variable | le calcul (ii) porte sur u ∧ (λv + μw)
ERREUR | R273 | corps/VI.tex | L6 p.2 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3) dans la source
ERREUR | R284 | corps/VI.tex | L6 p.2 | [u,v,w] = (u ∧ v · w), parenthèse mal placée | [u,v,w] = (u ∧ v)·w | L5 p.8 et programme
ERREUR | R290 | methodes/VI.tex | L6 p.6 | |[u,v,w)]| (parenthèse au lieu d'un crochet) | |[u,v,w]| | notation du produit mixte dans le reste de la source
ERREUR | R290 | methodes/VI.tex | L6 p.6 | Ce volume est strictement positif si et seulement si (u,v,w) est une base directe | Le produit mixte [u,v,w] est strictement positif si et seulement si (u,v,w) est une base directe | L7 p.7, proposition 16.10 ; la valeur absolue est positive aussi pour une base indirecte
ERREUR | R292 | corps/VI.tex | L6 p.2 | Le produit vectoriel est trilinéaire et alternée | Le produit mixte est trilinéaire et alterné | titre « Propriétés du produit mixte »

## Figures à extraire

FIGURE FAITE (TikZ) | corps/VI.tex | R254 | VI.A.1 Définition géométrique | après la proposition « Droite et plan orthogonaux » | L5 p.6 | plan Vect(u,v) et droite Vect(n) orthogonale
FIGURE FAITE (TikZ) | corps/VI.tex | R258 | VI.A.1 Définition géométrique | après le renvoi à la méthode « interpréter un produit vectoriel » | L6 p.6 | parallélogramme engendré par u et v, vecteur u ∧ v orthogonal au plan
FIGURE FAITE (TikZ) | corps/VI.tex | R259 | VI.A.1 Définition géométrique | après la figure R258 | L3 p.13 | main droite : u, v, u ∧ v
FIGURE FAITE (TikZ) | corps/VI.tex | R266 | VI.A.3 Bases orthonormées directes | après la propriété « Construction d'une base orthonormée directe » | L5 p.7 | base orthonormée directe (i, j, i ∧ j)
FIGURE FAITE (TikZ) | preuves/VI.tex | R271 | VI.A.4 Antisymétrie et bilinéarité | preuve du lemme, après le calcul de la norme de n | L5 p.21 | repère (O,x,y,z) avec u, v, n, w et les angles
FIGURE FAITE (TikZ) | preuves/VI.tex | R271 | VI.A.4 Antisymétrie et bilinéarité | preuve du lemme, après « ce qui conclut » | L5 p.21 | rotation dans le plan (i,j) envoyant sur w et n
FIGURE FAITE (TikZ) | corps/VI.tex | R280 | VI.A.6 Calculs d'aires | après le principe et le renvoi du théorème « Aire d'un parallélogramme » | L5 p.7 | parallélogramme ABDC, angle et hauteur
FIGURE FAITE (TikZ) | corps/VI.tex | R281 | VI.A.6 Calculs d'aires | après la remarque sur l'aire dans le plan | L3 p.17 | triangle du plan plongé dans l'espace
FIGURE FAITE (TikZ) | corps/VI.tex | R291 | VI.B.2 Interprétation en volume | après le renvoi à la méthode « interpréter un produit mixte » | L5 p.9 | parallélépipède construit sur A, B, C, D avec la normale n
FIGURE FAITE (TikZ) | corps/VI.tex | R294 | VI.B.3 Trilinéarité et antisymétrie | après la proposition « Antisymétrie du produit mixte » et son renvoi | L5 p.10 | flèches repérant les vecteurs échangés
FIGURE FAITE (TikZ) | corps/VI.tex | R296 | VI.B.3 Trilinéarité et antisymétrie | à la fin de l'encadré « Rappel » (permutation circulaire) | L3 p.16 | flèches circulaires illustrant la permutation
FIGURE FAITE (TikZ) | methodes/VI.tex | R300 | VI.B.4 Expression dans une base orthonormée directe | à la fin de la méthode « développement selon la première colonne » | L3 p.16 | déterminant développé en trois déterminants annotés
FIGURE FAITE (TikZ) | methodes/VI.tex | R301 | VI.B.4 Expression dans une base orthonormée directe | méthode « règle de Sarrus », après la deuxième présentation | L3 p.16 | règle de Sarrus, deux présentations

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R269, R272, R273, R282, R283, R292, R293, R297.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R307.
