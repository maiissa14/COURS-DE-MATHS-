# Signalements : partie IV (Cercles du plan)

## Contradictions
- C3 (R161, R162) : rayon R > 0 (L1 p.13, L4 p.8) ou R ≥ 0 (L2 p.4, L3 p.18). Les deux définitions sont gardées, avec mention que le programme ne tranche pas. R167 et R166 sont énoncés avec R ≥ 0 ; R169 mentionne le cas du rayon nul.

## Énoncés complétés
- R176 (L1 p.15, L3 p.18, L4 p.8) : ajouté « A et B distincts » (hypothèse de L1, absente de L3 et L4).
- R180 (L2 p.4) : ajouté « non alignés » pour les trois points (hypothèse de L1 p.14 ; par trois points alignés distincts il ne passe aucun cercle).
- R195 (L2 p.9) : ajouté « non concentriques » (le cas Ω1 = Ω2 et R1 = R2 n'entre pas correctement dans les cinq cas ; les cercles concentriques sont traités par R192).

## Changements de notation et de forme
- Centres : (a,b) (L1) et A(x_A,y_A) (L2) réécrits Ω(x_Ω,y_Ω) ; (α,β), γ de L2 p.8 : centre (x_Ω,y_Ω), γ conservé ; centre I de L2 p.8 écrit Ω.
- Équation développée x² + y² + ax + by + c = 0 : la discussion de L1 p.14 (-2a x - 2b y + c) et le système de L1 p.16 sont réécrits, ainsi que x² + y² - 2ax - 2by = c (L2 p.8, R173).
- R174 : t (L4) écrit θ. R191 : M_0 écrit A. R183 : la distance notée d (L1 p.18) est écrite d(Ω,D). R187 : det écrit [ , ].
- R173 : « en BOND » (L2 p.8) rendu par « dans un repère orthonormé » (sens probable : base orthonormée directe) ; coquille « corrodonnées » non reproduite.

## Erreurs repérées (recopiées telles quelles)
ERREUR | R171 | methodes/IV.tex | L3 p.18 | x² + ax = (x + a/2) avec un exposant « 2 2 » moins a²/4 | x² + ax = (x + a/2)² - a²/4 | faute de frappe évidente ; même formule dans L2 p.8
ERREUR | R187 | exemples/IV.tex | L4 p.16 | (x-1)² + y = 1 | (x-1)² + y² = 1 | équation de départ et rayon 1
ERREUR | R187 | exemples/IV.tex | L4 p.16 | d(M,D3) = ... | d(Ω,D3) = ... | le calcul utilise le vecteur AΩ
ERREUR | R190 | corps/IV.tex | L3 p.21 | M appartient à C si et seulement si AM·AΩ = 0 | M appartient à la tangente à C en A si et seulement si AM·AΩ = 0 | titre « Tangente à un cercle », définition juste au-dessus et L1 p.15

## Figures à extraire
FIGURE FAITE (TikZ) | corps/IV.tex | R164 | IV.A.1 | après la définition « Diamètre d'un cercle » | L1 p.13 | cercle C(Ω,R), diamètre [AB] et rayon R
FIGURE FAITE (TikZ) | corps/IV.tex | R175 | IV.A.3 | après le renvoi à la preuve de la représentation paramétrique | L2 p.4 | cercle de centre Ω, rayon R, point M repéré par l'angle θ
FIGURE FAITE (TikZ) | corps/IV.tex | R178 | IV.A.4 | après le rappel du collège | L1 p.15 | cercle de diamètre [AB], centre Ω, triangle AMB rectangle en M
FIGURE FAITE (TikZ) | exemples/IV.tex | R182 | IV.A.5 | après l'exemple « Cercle circonscrit à un triangle » | L1 p.14 | triangle ABC, cercle circonscrit de centre Ω et médiatrices
FIGURE FAITE (TikZ) | corps/IV.tex | R184 | IV.B.1 | après le renvoi à la preuve de l'intersection droite et cercle | L1 p.15 | trois positions relatives d'une droite et d'un cercle
FIGURE FAITE (TikZ) | preuves/IV.tex | R185 | IV.B.1 | après la preuve de l'intersection droite et cercle | L1 p.18 | cercle, droite D, point M, projeté H, distance, rayon
FIGURE FAITE (TikZ) | corps/IV.tex | R194 | IV.B.3 | après le renvoi à la preuve de l'intersection de deux cercles | L1 p.16 | deux cercles sécants en A et B, droite D
FIGURE FAITE (TikZ) | exemples/IV.tex | R197 | IV.B.3 | après l'exemple « Intersection de deux cercles » | L1 p.16 | cercles C1 et C2, droite D, points M1 et M2
