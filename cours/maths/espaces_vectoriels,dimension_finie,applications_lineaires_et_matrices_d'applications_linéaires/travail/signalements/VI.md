# Signalements de la partie VI

## Contradictions
Aucune dans cette partie.

## Énoncés complétés
- R616, R617 (L4:p11, L15:p8) : ajout du cadre « u ∈ L(E, F) » et de la conclusion « u de rang fini » (L11:p10).
- R623 (L4:p12) : hypothèse « u et v de rang fini » reprise de la source.
- R626 (L11:p12, L4:p12) : « supplémentaire de Ker u » posé en hypothèse (L11).
- R630 : ajout de « u de rang fini » (L4:p12).
- R642 (L11:p15) : ajout de « n = dim E, n ≥ 1 » (décision du lecteur ; n figure dans l'énoncé source sans être défini).
- R646 (L11:p16) : ajout de « n ≥ 1 » (le point (ii) utilise l'indice de Fitting, défini pour n ≥ 1).
- R637 (L11:p12) : précision « F_1 sous-espace de E de dimension finie ».
- R641 (L15:p10) : ajout de « n ≥ 1 » (décision du lecteur).
- R663 (L5:p14) : hypothèse « x_i distincts, n ∈ ℕ* » reprise de L5 (absente de L4).
- R675 (L11:p10) : e_i^* f_j explicité comme l'application x ↦ e_i^*(x) f_j (preuve de la même page).
- R698, R699 (L5:p18) : rien ajouté ; lettres renommées.

## Preuves hors des lignes du tableau
- R617 : justification de L4:p11 et L5:p13 placée en deuxième preuve.
- R618 : démonstration de L15:p7-8 (Im u engendrée par l'image d'une base) placée en Annexe A.
- R651 : preuve de L15:p11 placée en deuxième preuve (pr:R651b) ; R652 devient la troisième.
- R673 : démonstration par les matrices de L13:p5 et L14:p5 placée en deuxième preuve (pr:R674b) ; elle s'appuie sur la partie VIII.
- R625 : la preuve de L11 suppose les espaces de dimension finie (phrase ajoutée).

## Changements de notation
- f, g, φ, ψ, Φ, Δ, D (applications) renommées u, v, w ; supplémentaire I ou S renommé F_1 ; sous-espace A ou F renommé F_1.
- VI.B.3 : indice p renommé q.
- VI.C.3 : on annonce n = dim E et p = dim F (les sources font l'inverse) ; L(E, F) isomorphe à M_{p,n}(K).
- VI.D : nombre d'hyperplans ou de formes p renommé m ; coefficients a_i, b_i renommés λ_i, μ_i ; facteur de proportionnalité ν ; vecteurs u, v de R682 renommés e'_1, e'_2 ; sous-espace A du dual renommé F_1 ; forme f_x renommée ψ_x.
- R632 : vecteurs ε_i renommés e'_i, dimension du noyau notée k.
- R653, R654 : suites notées y = (y_k), coefficients λ, μ (la source réutilise (a, b) pour deux rôles).

## Figures
FIGURE | corps/VI.tex | R619 | VI.A.1 | après la phrase « L'application u est injective si et seulement si rg u = dim E, et surjective si et seulement si rg u = dim F. » | L11 p.10 | schémas cas général, cas injectif, cas surjectif
Note : la figure de L11 p.21 (hyperplan et droite supplémentaire) n'a pas de ligne dans la partie VI (à vérifier en V.E.3).

## Passages illisibles, exercices sans correction
Aucun.

## Erreurs repérées
ERREUR | R625 | preuves/VI.tex | L11 p.13 | rg(ψ_{Im f}) (écrit rg(v_{Im u})) | rg(v_{|Im u}) : barre de restriction manquante | même ligne : « Im ψ_{|Im f} »
ERREUR | R636 | exemples/VI.tex | L11 p.12 | L_3 ← L_3 − L_1 | L_3 ← L_1 − L_3 | la ligne obtenue est (0, 1, −2)
ERREUR | R638 | exemples/VI.tex | L11 p.12 | Im (f^i)|Ker f^{i+j} ⊂ Im f^j | ⊂ Ker f^j | la phrase précédente montre y ∈ Ker f^j (recopié tel quel)
ERREUR | R662 | exemples/VI.tex | L6 p.11 | « Spot (P, Q) ∈ E² » | « Soit (P, Q) ∈ E² » | coquille
ERREUR | R675 | preuves/VI.tex | L11 p.10 | base de F^n écrite avec (f_1, 0, …), …, (f_n, 0, …) dans chaque bloc (notations du cours) | f_1, …, f_p avec p = dim F | la base de F est (f_1, …, f_p)
ERREUR | R675 | preuves/VI.tex | L11 p.10 | envoie les e_k (k ≠ i) sur 0_E | sur 0_F | l'application est à valeurs dans F
ERREUR | R683 | exemples/VI.tex | L11 p.21 | base canonique de R^n, (x_1, …, x_n) ∈ R^n | K^n | φ est une forme linéaire de K^n
ERREUR | R709 | exemples/VI.tex | L11 p.23 | pour tous λ_1, …, λ_n | λ_0, …, λ_n | la combinaison commence à λ_0
ERREUR | R709 | exemples/VI.tex | L11 p.23 | pour tous i, j ∈ [[1, n]] | [[0, n]] | les familles sont indexées de 0 à n
