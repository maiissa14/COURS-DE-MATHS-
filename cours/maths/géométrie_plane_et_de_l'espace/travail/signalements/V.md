# Signalements : partie V

## Erreurs (recopiées telles quelles dans le cours)

ERREUR | R209 | corps/V.tex | L7 p.1 | On appelle repère cartésien du plan tout quadruplet | On appelle repère cartésien de l'espace tout quadruplet | O est un point de l'espace et la famille a trois vecteurs
ERREUR | R238 | corps/V.tex | L6 p.1 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3)
ERREUR | R242 | corps/V.tex | L7 p.4 | norme de (u + v) = (norme de u)² + (norme de v)² | (norme de (u + v))² = (norme de u)² + (norme de v)² | la source parle de relation de Pythagore ; L1 p.6
ERREUR | R252 | corps/V.tex | L3 p.11 | coordonnées de deux vecteurs i = (a,b) et j = (a',b') | coordonnées de deux vecteurs i' = (a,b) et j' = (a',b') | notations du théorème juste au-dessus

## Contradictions traitées

- C2 (R199, R239) : angle non orienté dans [0, π] (L5, L6) contre « angle orienté » dans l'espace (L3). Les deux sont mentionnés ; programme silencieux.
- C4 (R218, R219) : rayon cylindrique positif ou nul (L5, L6) contre réel quelconque (L7). Les deux définitions sont gardées ; programme silencieux. R220 et R225 (formules inverses) sont rédigés avec r positif ou nul.

## Énoncés complétés

- R198 (L5 p.2, L7 p.1) : « pour tout point A et tout vecteur u » ; unicité de B donnée par L7 p.1.
- R205 (L3 p.10, L5 p.3, L6 p.1, L7 p.2) : quantificateurs explicites ; séparation base (vecteurs) / repère (points).
- R207 (L3 p.10, L5 p.3, L7 p.2) : vecteurs non nuls pour une base orthogonale, deux à deux orthogonaux ; contexte de la définition de base (absent de L5).
- R233 (L3 p.8, L5 p.5, L6 p.1) : vecteurs quelconques, avec la convention que le vecteur nul est orthogonal à tout vecteur (forme générale de L5 et L6 ; L3 se limite aux vecteurs non nuls).
- R240 (L3 p.8, L5 p.6) : « pour tous vecteurs de l'espace ».
- R244 (L3 p.10) : plan et droite précisés comme vectoriels et orthogonaux ; justification : on décompose des vecteurs, et L3 construit la droite orthogonale au plan.
- R247 (L3 p.11) : u non nul pour la formule avec le cosinus (l'angle n'est défini que pour des vecteurs non nuls).

## Exemples sans correction
- R241 (L5 p.6, L3 p.8) : identités énoncées sans démonstration (L5 renvoie à un exercice absent des sources).

## Changements de notation

- r désigne le rayon cylindrique (annoncé dans le cours) ; ρ, φ (L6) renommés r, θ ; vecteur polaire u_φ renommé u_θ.
- e1, e2, e3 (L6) renommés i, j, k ; coordonnées x1, x2, x3 et u_i, v_i renommées x, y, z et x', y', z'.
- (u | v) (L6, L7) abandonné au profit de u·v.
- L'angle θ entre deux vecteurs (L3 p.11, L5 p.5 et p.20) est écrit (u,v).
- R201 : la mesure de l'angle orienté dans le plan, notée θ par L5 p.2, est notée ω.
- R202 : vecteurs de la définition de coplanarité (i, j, k chez L5) notés u, v, w.
- R246 : réels a, b (L3) notés λ, μ.

## Figures à extraire

FIGURE FAITE (TikZ) | corps/V.tex | R206 | V.A.2 Coplanarité, bases et repères | après la remarque sur le parallélépipède (suit R205) | L3 p.9 | décomposition d'un vecteur dans une base de l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R208 | V.A.2 Coplanarité, bases et repères | après la définition des bases orthonormées (R207) | L5 p.3 | règle des trois doigts de la main droite
FIGURE FAITE (TikZ) | corps/V.tex | R211 | V.A.3 Coordonnées d'un point | après la définition des coordonnées cartésiennes (R210) | L7 p.2 | coordonnées cartésiennes d'un point de l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R223 | V.B.1 Repère cylindrique et coordonnées cylindriques | après la remarque sur les autres systèmes (R222) | L5 p.4 | coordonnées cylindriques d'un point
FIGURE FAITE (TikZ) | corps/V.tex | R224 | V.B.1 Repère cylindrique et coordonnées cylindriques | après la figure R223 | L6 p.5 | deux coupes, plans (O,k,OM) et (O,i,j)
FIGURE FAITE (TikZ) | corps/V.tex | R229 | V.B.3 Orientation d'un plan de l'espace | après la définition R228 | L6 p.5 | plan orienté par sa normale
FIGURE FAITE (TikZ) | preuves/V.tex | R236 | V.C.2 Orthogonalité, symétrie et bilinéarité | à la fin de la preuve du lemme R235 (Annexe A) | L5 p.20 | lemme du produit scalaire dans l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R245 | V.D.1 Projection sur un plan ou une droite | après la définition R244 | L3 p.10 | décomposition selon un plan et une droite
FIGURE FAITE (TikZ) | corps/V.tex | R248 | V.D.2 Projection sur un axe et coordonnées | après le théorème R247 | L3 p.11 | projection d'un vecteur sur un axe
FIGURE FAITE (TikZ) | corps/V.tex | R251 | V.D.3 Changement de base orthonormée | après le théorème R250 | L3 p.11 | changement de base orthonormée

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R228, R243, R246, R250, R252.
- Mention réécrite en « (hors programme PTSI et PT) » : R222, R234, R237, R238.
