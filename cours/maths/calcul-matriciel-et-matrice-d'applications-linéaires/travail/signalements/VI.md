# Signalements : partie VI

## Erreurs des sources
ERREUR | R213 | corps/VI.tex | L4 p.1 | « M_F(a(e_1), a(e_2), …, a(e_n)) » | « a(e_p) » au lieu de « a(e_n) » (définition du cours déjà écrite avec u(e_p), version de L5 et L6 : rien à changer dans le .tex) | E est de dimension p
ERREUR | R216 | methodes/VI.tex | L4 p.4-5 | « u ∈ K(E,F) » (a ∈ K(E_p,F_n) dans la source) | « u ∈ L(E,F) » | la méthode 19.3 écrit ensuite L(E_p,F_n)
ERREUR | R225 | exemples/VI.tex | L4 p.6 | Rot_θ(i) écrit deux fois | le second est Rot_θ(j) (exemple rédigé d'après L5, version correcte : rien à changer dans le .tex) | la matrice R_θ et L5 p.4
ERREUR | R242 | exemples/VI.tex | L6 p.16 | « Soit r_θ la matrice de la rotation d'angle θ » | « Soit r_θ la rotation d'angle θ » | la phrase suivante parle de la matrice de r_θ
ERREUR | R247 | exemples/VI.tex | L4 p.7 | « P(X)=aX²+bX+X » | « P(X)=aX²+bX+c » | la ligne suivante écrit u^(-1)(aX²+bX+c)
ERREUR | R247 | exemples/VI.tex | L4 p.7 | produit de A^(-1) par la colonne (a, b, c) | colonne (c, b, a) | la base est (1, X, X²) et P = aX² + bX + c
ERREUR | R247 | exemples/VI.tex | L4 p.7 | u^(-1)(aX²+bX+c) = (a+b-2c)X² + (2a-b+2c)X - (2a-b-c) | ajouter le facteur 1/3 devant l'expression | A^(-1) porte le facteur 1/3 sur la même page
ERREUR | R251 | exemples/VI.tex | L5 p.7 | la famille est une base de K^n, n non nul quelconque | supposer n ≥ 2 | pour n = 1 la famille est réduite au vecteur nul et J - I_1 = 0

## Figures à extraire
FIGURE FAITE (TikZ) | corps/VI.tex | R211 | VI.A.2 | après « … il peut être utile de retenir le schéma suivant. » | L4 p.4 | matrice d'une famille annotée (vecteurs au-dessus des colonnes, base en face des lignes)
FIGURE FAITE (TikZ) | corps/VI.tex | R212 | VI.A.2 | après « … et l'on retrouve les trois points de vue suivants. » | L4 p.4 | triangle équation vectorielle, équation matricielle, système linéaire
FIGURE FAITE (TikZ) | corps/VI.tex | R217 | VI.B.1 | après « … on retiendra le schéma suivant. » | L4 p.6 | matrice d'une application linéaire annotée (images au-dessus des colonnes, base d'arrivée en face des lignes)

## Exemples et exercices sans correction
- R245 (L6 p.17) : le second calcul (BA)^(-1) = A^(-1)B^(-1) est laissé en points de suspension dans la source.
- R250 (L4 p.5) : « on vérifie que rg(A) = 3 » sans détail.
- R251 (L5 p.7) : l'inversibilité de J - I_n renvoie à un exercice (19.12) absent des sources ; renvoi omis.
- R247 (L4 p.7) : calcul de l'inverse renvoyé aux méthodes 12.3 et 12.4 ; remplacé par un renvoi aux parties IV.C.1 et IV.C.2.

## Preuves incomplètes
- R234 : la preuve de L6 (deuxième preuve) ne montre qu'un sens ; précisé dans son intitulé.
- R236 : la preuve de L6 ne traite que la première colonne (« de même pour les autres »).
- R241 : preuve d'une phrase (récurrence).
- R230 : aucune preuve propre.

## Énoncés complétés
- R203, R209 (L4 p.1, L5 p.2-3) : cadre explicite (dimension n, base, coordonnées), d'après le début de section de L5.
- R223 (L5 p.4) : mise en forme « On dit que … lorsque … » avec E, u, A précisés.
- R230 (L6 p.14) : « λ ∈ K » ajouté (scalaire de la proposition).
- R233 (L4 p.1, L5 p.5) : cas de L(E) ajouté à l'énoncé (L5 p.5).
- R252 (L4 p.5) : précision que la matrice est prise dans une base de E, avec dim E = n (contexte de la même page).

## Changements de notation
- Application a, b, f, g → u, v ; Φ → φ ; familles (a_i), (x_i), (f_i), (ε_i) → (v_i) ; vecteurs u_1, u_2 de R204 → v_1, v_2.
- Rot_θ → r_θ ; second angle φ → θ' ; dérivation D (R228) → u.
- Exposants n, p → m (R241, R242, R238) ; matrice M (R247, R250) → A.
- R220 : bases B_0, B'_0 de L6 → B'_E, B'_F (B_0 désigne la base canonique) ; les vecteurs ε_i, φ_i de L6 sont conservés.
- R229 : f_i → u_i (f_i désigne les vecteurs de la base d'arrivée).
- R236 : indices renommés (colonne j, sommation k).
- Annoncé dans le cours : E de dimension n (un seul espace, VI.A) puis E de dimension p et F de dimension n (VI.B et suivantes).

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R229 (L6 p.17-18) : symétries, projections, rotations.
