# Signalements : partie VI

## Contradictions traitées
Aucune contradiction Cn dans les lignes de la partie VI.

## Énoncés complétés
- R329 (L5 p2) : ajout de « homomorphisme » (L3 p36). Justification : même définition dans les deux sources.
- R353 (L5 p5, L3 p42) : définition des deux lois ajoutée dans l'énoncé (L3 p42).
- R356 (L5 p5, L3 p43) : espaces de départ et d'arrivée des applications précisés dans les formules de L3. Justification : contexte de L5.
- R367 : « E de départ, F d'arrivée » précisés (L2 p4).
- R378 et R387 : cadre « Soit u ∈ L(E, F) » (contexte de L5).
- R387 (L5 p18) : cas de l'ensemble vide écrit. Justification : L7 p11 (« l'équation n'admet aucune solution ») et decisions.md.

## Preuves
- R337 : la source (L5 p3) indique seulement « une récurrence immédiate » ; reprise telle quelle en Annexe A.

## Exemples sans correction
- R351 : la linéarité de l'espérance est annoncée sans justification (L5 p5).

## Passages lus d'après le contexte
- R390 : L5 p18, l'extraction a perdu le prime de f'(x) dans la définition de l'application ; rétabli d'après l'équation y' + a(x)y = b(x).
- R352 : L3 p36 et p39, symboles dégradés (racine de 3, transposée) lus selon decisions.md et le contexte.

## Changements de notation
- Applications des sources (f, g, φ, Φ, D, Δ, ϕ_A, s de L5 p4) notées u, v (u_A, u_i, u_d, u_n) ; la symétrie s de l'exercice R362 reste s.
- Second membre y0, a : b ; y_j des systèmes : b_j ; ensemble des solutions F_b : 𝓢_b.
- Sous-espaces F, G supplémentaires (L3 p44) : E_1, E_2 ; troisième espace G : H ; autres applications w : u', v', u'', v''.
- R343 : vecteurs de ℝ^3 notés X, X'. R372 : vecteur engendrant le noyau noté z (au lieu de u).
- R351 : ensemble des suites convergentes noté 𝒞 (au lieu de F), suite notée x.
- R376 : plan noté Π. R383 : polynôme A noté R.
- R390 : intervalle I noté J ; équation générale de L7 écrite α y' + β y = γ (a, b déjà pris par la forme de L5). R391 : second membre g(x).
- R393 : suite (u_n) notée (y_n). R394 : élément du noyau P_0 noté Q.

## Figures à extraire
Aucune pour les lignes de la partie VI.

## Erreurs et incohérences des sources (recopiées telles quelles)
ERREUR | R340 | exemples/VI.tex | L5 p4 | « ∀x ∈ E, u(x) = λx » | « ∀x ∈ K, u(x) = λx » | la ligne précédente écrit ∀x ∈ K, l'application est de K dans K
ERREUR | R344 | exemples/VI.tex | L2 p9 | « (3λx1 + λx2 − λx3) + (3μy1 + μy2 − μy3) » | écrire les deux composantes : (3λx1 + λx2 − λx3, λx1 + λx2 + λx3) + (3μy1 + μy2 − μy3, μy1 + μy2 + μy3) | la ligne précédente et la suivante ont deux composantes
ERREUR | R372 | exemples/VI.tex | L2 p11 | « (E_0) ⟺ système de second membre (y1, y2) » | « (E) ⟺ … » | l'équation f(x) = y est nommée (E), (E_0) est l'équation homogène
ERREUR | R373 | exemples/VI.tex | L3 p40 | « x = −x'/2, y' = y, z = 0 » puis « u(−x'/2, y', 0) » | « x = −x'/2, y = y', z = 0 » | on choisit l'antécédent (x, y, z), y' est donné
ERREUR | R386 | corps/VI.tex | L7 p4 | deuxième ligne du système : « a_{2,1}x1 + a_{1,2}x2 + … + a_{1,p}xp » | « a_{2,1}x1 + a_{2,2}x2 + … + a_{2,p}xp » | première et dernière lignes du système
ERREUR | R386 | corps/VI.tex | L7 p4 | « les y_j connus » (ici b_j), indice j | indice i (b_i) | les seconds membres sont indexés par le numéro de la ligne

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R352 (L3 p.36 et p.39) : linéarité.
- R362 (L3 p.43-44) : noyau, image, symétrie, dérivée seconde.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R394.
