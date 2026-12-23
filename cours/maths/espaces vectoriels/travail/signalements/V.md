# Signalements : partie V (R238 à R328)

## Erreurs et incohérences des sources
ERREUR | R263 | methodes/V.tex | L7 p8 | dim(E1∩E2)=dim(E1)+dim(E2)−dim(E1∩E2) (recopié avec F, G) | dim(F∩G)=dim F+dim G−dim(F+G) | formule de Grassmann, L7 p2 (18.8)
ERREUR | R315 | exemples/V.tex | L7 p9 | « F=(u1,u2) est une famille génératrice de F […] base de F » (recopié avec F) | « de H » dans la source, soit « de G » avec les notations du cours | l'énoncé de l'exemple définit H=Vect(u1,u2)
ERREUR | R246 | non recopié (version L3 retenue) | L4 p12 | « on peut trouver une base B de E telle que L ⊂ B ⊂ G » | B ⊂ L ∪ G et L ⊂ B | la phrase précédente complète L par des vecteurs de G, L n'est pas supposée incluse dans G

## Énoncés complétés
- R246, R247, R248 (L3 p54, L6 p3) : cadre « Soit E un K-espace vectoriel […] » écrit ; en R245, « famille génératrice finie » (la preuve L6 p15 majore par card G).
- R249 (L6 p3) : « {0_E} admet pour base la famille vide » ajouté d'après la convention de L4 p12.
- R256 (L4 p12-13) : cadre « Soit E un K-espace vectoriel ».
- R283, R288 (L6 p7, L4 p13) : cadre « famille de p vecteurs d'un K-espace vectoriel E ».
- R284 (L6 p8) : « E de dimension finie » (contexte de la puce « Supposons E de dimension finie ») ; min(p, dim E) repris de L4 p13.
- R285 (L4 p13) : « E de dimension finie » ajouté (contexte de L4).
- R292 (L4 p14, L6 p7) : « F sous-espace vectoriel de E » (inclusion F ⊂ E).
- R294 (L6 p7) : « E de dimension finie » (contexte de la section).
- R302 (L3 p61) : n ≥ 2 (texte de L3).
- R306 (L4 p12) : p ∈ ⟦1, n⟧ (noté k dans la source) recopié tel quel ; pour p = n la seconde famille est vide (convention Vect(∅) = {0}), à vérifier.
- R307 (L6 p8, L4 p12) : « E de dimension finie ».
- R308 (L4 p15) : « F, G sous-espaces de E de dimension finie, B_F, B_G bases » écrit.
- R310 (L6 p9) : définition mise sous la forme « On dit que… lorsque… » avec « E de dimension finie, F sous-espace ».
- R327 (L4 p15) : somme directe de plusieurs sous-espaces jamais définie dans les sources : définition non ajoutée. « E de dimension finie » ajouté.
- R328 (L7 p2) : hypothèses de la proposition 18.10 reprises.

## Preuves et justifications
- R255 : la preuve renvoie à la récurrence de L3 p59-60 (deuxième preuve du lemme R253), comme dans L3.
- R258 (deuxième preuve, L3 p58) : utilise la proposition R272, énoncée plus loin (V.B.4) ; vérifier l'absence de cercle : la deuxième preuve de R272 passe par R255, non par R258, mais sa première preuve utilise le cardinal commun des bases.
- R270, R271 : justification d'une ligne dans la source.
- R304 : méthode seulement nommée dans L4 (p4), aucune rédaction dans la source.
- R314 : utilise la notion de noyau (partie VI).

## Exemples sans correction ou sans justification
- R244 (L3 p57) : aucune justification.
- R278, R299 (L6 p6, L3 p61) : affirmés sans justification.
- R268, R280, R290 : vecteurs colonnes confirmés en image.

## Lignes sans ligne propre dans le tableau
- Exemples de L7 p7 (système dans R^4) et p8 (suites de Fibonacci) : placés en Annexe B sous la balise R263.

## Changements de notation
- Familles {v_i} ou (v_i) des sources : (x_i) ; familles libres L : 𝓕 ; familles ajoutées : 𝓗 ; générateurs g_i des preuves R253, R254 et vecteurs ajoutés de R246 : y_i.
- Preuve R245 (L6 p15) : Ω, A, Γ renommés 𝒯, 𝓕', ensemble des cardinaux.
- Preuve R254 (L3 p59) : α_i^j renommés μ_{i,j}, w_j renommés z_j.
- Preuve R291 (L3 p61) : ensemble K renommé N.
- Preuve R318 (L3 p62-63) : (u_i, v_j, w_k) renommés (e_i, f_j, g_k), dimension de F∩G notée r.
- Exemples : E sous-espace (L3 p55, L7 p7) → F ; H1, H2 (L6 p10) → F, G ; H, D (L7 p9) → G, S ; suites et application f (L7 p8) → (w_n), u ; intervalle I → J ; paramètres s, t (R268) → λ, μ.

## Figures
Aucune.

## Exercices sans correction écartés
- R252 (L3 p.56) : extraire, compléter, bases.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R281 (L3 p.60) : vrai ou faux en dimension n.
- R323 (L3 p.63) : Vect, dimensions, supplémentaires.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R263, R302, R303, R304, R327, R328.
- Mention réécrite en « (hors programme PTSI et PT) » : R275.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R254.
