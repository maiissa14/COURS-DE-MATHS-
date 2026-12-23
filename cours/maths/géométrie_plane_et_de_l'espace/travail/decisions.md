# Décisions : géométrie du plan et de l'espace (niveau 1, programme PTSI)

## Contradictions entre sources (les deux versions restent dans le cours)

- **C1, coordonnées polaires** (R30, R31). L1 p. 3 : r = OM, donc r strictement positif, et M distinct de O. L2 p. 1 et L4 p. 3 : r réel de signe quelconque, avec (r, θ) et (-r, θ + π) pour le même point ; L4 n'exclut pas O. Conséquence : l'énoncé de non-unicité change. Programme : silencieux (« Coordonnées polaires d'un point du plan supposé muni d'un repère orthonormé »).
- **C2, angle de deux vecteurs dans l'espace** (R199, R239). L5 p. 2 : angle non orienté, dans [0, π], sans relation de Chasles ; L6 p. 1 : angle géométrique. L3 p. 8 et p. 10 : titre « Angle orienté de deux vecteurs » pour des vecteurs de l'espace. Les formules sont les mêmes. Programme : silencieux sur le mot ; il écrit la valeur absolue de sin(u, v) dans la norme du produit vectoriel. Le cours dit « angle » (non orienté) dans l'espace et mentionne la version de L3.
- **C3, rayon d'un cercle** (R161, R162). L1 p. 13 et L4 p. 8 : R strictement positif. L2 p. 4 et L3 p. 18 : R positif ou nul (cercle éventuellement réduit à un point ; L2 p. 8 l'écrit). L3 p. 18 distingue pourtant « un point » et « un cercle » dans la réciproque. Programme : silencieux.
- **C4, coordonnées cylindriques** (R218, R219). L5 p. 4 : r positif ou nul ; L6 p. 5 : r = OH et M hors de l'axe (Oz). L7 p. 3 : tout triplet de réels, r de signe quelconque. Programme : silencieux.
- **C5, rayon d'une sphère** (R393, R394). L5 p. 18 et L7 p. 12 : R strictement positif. L3 p. 19 et L7 p. 13 (proposition 16.24) : R positif ou nul ; L7 n'est donc pas cohérent avec lui-même. Programme : silencieux.

## Différences de forme (pas de contradiction)

- **F1, produit mixte dans l'espace** (R284, R285) : (u ∧ v)·w chez L5 et L6, u·(v ∧ w) chez L3 et L7. Même valeur (remarque de L7 p. 7). Version du programme officiel : (u ∧ v)·w. Les deux écritures sont gardées.
- **F2, médiatrice et plan médiateur** : définis par l'équidistance (L3) ou par la perpendiculaire au milieu (L1, médiatrice). Définitions équivalentes ; garder la définition de L3 et l'autre comme théorème.
- **F3, tangente à un cercle, plan tangent** : intersection réduite à un point (L1, L4, L5, L7) ou perpendiculaire au rayon (L3). Équivalent d'après la preuve de l'intersection ; deux lignes séparées.
- **F4, distance d'un point à une droite ou à un plan** : plus petite longueur, ou longueur jusqu'au projeté orthogonal. Équivalent (preuve par Pythagore).
- **F5, polarisation** : facteur 1/2 (L1, L3, L5) et facteur 1/4 (L2, L4). Deux formules différentes et justes : les garder toutes les deux.
- **F6, produit vectoriel chez L6** : sin sans valeur absolue. Même valeur, car l'angle est dans [0, π]. Forme du programme : valeur absolue.
- **F7, vecteurs « non nuls » ou quelconques** dans les critères d'orthogonalité et de colinéarité : la forme générale (L1, L2, L5) est la plus complète ; le vecteur nul est colinéaire et orthogonal à tout vecteur.
- **F8, équations** : ax + by = c (L2) contre ax + by + c = 0 (les autres) ; attention au signe de c dans la distance.

## Hors programme PTSI et PT (18 lignes marquées `HP PT/PTSI`)

- R70 : Inégalité de Cauchy-Schwarz dans le plan, cas d'égalité
- R222 : Autres systèmes de coordonnées (cylindriques, sphériques) utiles en modélisation
- R228 : Orientation d'un plan de l'espace par un vecteur normal
- R243 : Inégalité de Cauchy-Schwarz dans l'espace, cas d'égalité
- R246 : La projection orthogonale (sur un plan ou une droite) est linéaire
- R250 : Formules de changement de base orthonormée dans le plan
- R252 : Matrice dont les colonnes forment une base orthonormée : l'inverse est la transposée
- R282 : Identité de Lagrange
- R283 : Formule du double produit vectoriel
- R357 : Plan médiateur d'un segment
- R358 : Le plan médiateur est le plan perpendiculaire à (AB) passant par le milieu ; vecteur normal AB
- R359 : Plan médiateur : ensemble des M tels que IM·AB = 0
- R386 : Perpendiculaire commune à deux droites non parallèles : existence, unicité, description
- R388 : Déterminer la perpendiculaire commune à deux droites non parallèles
- R389 : Perpendiculaire commune et distance de deux droites données par des équations
- R390 : Déterminer une perpendiculaire commune à deux droites parallèles
- R391 : Perpendiculaire commune à deux droites parallèles passant par le milieu de [AB]
- R392 : Distance entre deux droites parallèles ou non parallèles

Choix faits, à connaître :
- Inégalité de Cauchy-Schwarz : au programme PT, non marquée. Inégalité triangulaire : au programme (module d'un nombre complexe, cas d'égalité), non marquée.
- Rotation vectorielle du plan et sa matrice : au programme comme exemple de matrice d'application linéaire, non marquées. Le reste de la partie X (isométries du plan et de l'espace) est au programme PT, non marqué. Boule : au programme, non marquée.
- Déterminant de deux ou trois vecteurs : le théorème d'indépendance de la base n'est pas marqué. Le mot « déterminant » comme synonyme de produit mixte n'est pas marqué.
- Médiatrice, théorème de Pythagore, cercle circonscrit : acquis du collège, non marqués. Plan médiateur : marqué.
- Symétrie, bilinéarité, trilinéarité et expressions en coordonnées dans l'espace : énoncés au programme, démonstrations hors programme. Les preuves des sources sont gardées, avec cette mention à l'Annexe A.

## Changements de notation

- Repère du plan (O, i, j), de l'espace (O, i, j, k) : les vecteurs e1, e2, e3 de L2 et L6 sont renommés.
- Coordonnées de vecteurs : (x, y, z), (x', y', z'), (x'', y'', z''), au lieu de (u1, u2, u3), (v1, v2, v3), (w1, w2, w3).
- Vecteur directeur : (α, β, γ), au lieu de (a, b, c) chez L1 et L5, pour réserver (a, b, c) au vecteur normal.
- Centre : (x_Ω, y_Ω, z_Ω), au lieu de (a, b, c) chez L1 et L5. L'équation développée s'écrit x² + y² + ax + by + c = 0 ; la discussion de L1 et L5 (coefficients -2a, -2b) est à réécrire avec x_Ω et y_Ω, sans changer le sens.
- Paramètre d'une droite : t (λ chez L1 et L5, k chez L3) ; paramètres d'un plan : (s, t) (λ, μ chez L5 et L6 ; k, k' chez L3).
- Valeur d'une ligne de niveau : k (λ chez L1, c chez L2).
- Distance des centres de deux sphères : δ (d chez L5), car d est un coefficient de l'équation d'un plan.
- La même écriture (u, v) sert à l'angle et à la famille de vecteurs, comme dans le programme : écrire toujours « l'angle (u, v) » ou « la base (u, v) ».
- Changements locaux à annoncer (« Dans la suite, on note… ») : r désigne le rayon polaire ou cylindrique en I et V, puis la rotation en X ; K est un point en II et VIII, un vecteur en X.

## Énoncés à compléter (25)

Le rédacteur signale chaque ajout avec sa justification.

- R2 (L1:p1,L4:p1), Point B = A + u : existence et unicité : pour tout point A et tout vecteur u.
- R6 (L3:p11), Norme de k u, sens de deux vecteurs colinéaires selon le signe de k, vecteur normé associé à un vecteur non nul : u et v non nuls pour « même sens » et « sens contraires ».
- R18 (L1:p2-3,L3:p9,L4:p2), Base orthogonale, base orthonormée, base orthonormée directe du plan : vecteurs non nuls pour une base orthogonale, angles modulo 2π.
- R36 (L1:p3,L4:p10), Formules de passage entre coordonnées cartésiennes et polaires : M distinct de O pour cos θ et sin θ.
- R47 (L2:p1,L3:p9,L4:p3), Produit scalaire par le projeté orthogonal : définir la mesure algébrique sur la droite orientée.
- R52 (L3:p8), Vecteurs orthogonaux : par convention le vecteur nul est orthogonal à tout vecteur, usage de L1 et L2.
- R90 (L1:p8,L4:p4), Produit scalaire et affixes : partie réelle : repère orthonormé direct.
- R91 (L1:p8,L4:p7), Produit mixte et affixes : partie imaginaire : repère orthonormé direct.
- R108 (L1:p9,L2:p3,L3:p20,L4:p7), Représentation paramétrique d'une droite du plan : vecteur directeur non nul.
- R113 (L1:p9,18,L2:p4,L3:p20-21,L4:p7), L'ensemble d'équation ax + by + c = 0 est une droite dirigée par (-b,a), normale à (a,b) : vecteur directeur en repère quelconque, vecteur normal en repère orthonormé (L3).
- R176 (L1:p15,18,L3:p18,L4:p8), Cercle de diamètre [AB] : MA·MB = 0 : A et B distincts.
- R180 (L2:p4), Un cercle est déterminé par centre et rayon, par un diamètre ou par trois points : trois points non alignés (hypothèse de L1 p.14).
- R195 (L2:p9), Positions relatives de deux cercles : cinq cas selon la distance des centres : cercles non concentriques (cas Ω1 = Ω2 et R1 = R2 non traité par L2).
- R207 (L3:p10,13,L5:p3,L7:p2-3), Base orthogonale, orthonormée, orthonormée directe de l'espace ; règle des trois doigts : vecteurs non nuls pour une base orthogonale, « deux à deux » orthogonaux (absent de L5).
- R276 (L6:p6), Calculer un produit vectoriel par trois déterminants 2×2 : base orthonormée directe (L6 dit seulement orthonormée).
- R299 (L3:p16,L5:p10,L6:p7), Calculer un produit mixte : règle de Sarrus : base orthonormée directe.
- R317 (L3:p22,L5:p11-12,L6:p3,L7:p9), Représentation paramétrique d'un plan : vecteurs non colinéaires.
- R318 (L3:p23), Réciproque : un système paramétrique à deux paramètres définit un plan : (α,β,γ) et (α',β',γ') non colinéaires (hypothèse de la page 22).
- R333 (L3:p25,L5:p13-14,L6:p4,L7:p10), Caractérisations d'une droite de l'espace : point et vecteur, deux points, intersection de deux plans : vecteur u non nul.
- R357 (L3:p24), Plan médiateur d'un segment : A et B distincts.
- R404 (L3:p19,L6:p4,L7:p13), Sphère de diamètre [AB] : MA·MB = 0 : A et B distincts.
- R417 (L4:p8), Rotation vectorielle du plan : l'image du vecteur nul est le vecteur nul.
- R419 (L4:p8), Matrice de rotation du plan : base orthonormée directe.
- R422 (L4:p9), Symétrie vectorielle du plan d'axe D : l'image du vecteur nul est le vecteur nul.
- R433 (L7:p14), Matrice d'une réflexion de l'espace : K unitaire (la base (I,J,K) est orthonormée).

## Erreurs repérées dans les sources (51)

Recopiées telles quelles et signalées par le rédacteur ; l'agent 3b les corrige.

- E1 : ERREUR | R62 | preuves/II.tex | L4 p.4 | u·v = (xi + yj)·(xi + yj) = xx'(i·i) + ... | u·v = (xi + yj)·(x'i + y'j) = xx'(i·i) + ... | la suite du calcul et l'énoncé donnent xx' + yy'
- E2 : ERREUR | R63 | corps/II.tex | L3 p.11 | Soit u un vecteur de l'espace (théorème « base orthonormale du plan ») | Soit u un vecteur du plan | le titre et la base (i,j) sont ceux du plan
- E3 : ERREUR | R70 | preuves/II.tex | L4 p.5 | valeur absolue de u·v inférieure ou égale à (norme de u)² × (norme de v) | valeur absolue de u·v inférieure ou égale à (norme de u) × (norme de v) | la ligne précédente porte sur les carrés et l'énoncé (i) p.4
- E4 : ERREUR | R71 | preuves/II.tex | L4 p.5 | ... = (norme de u + norme de u)² | ... = (norme de u + norme de v)² | développement de la même ligne et énoncé (ii) p.4
- E5 : ERREUR | R79 | corps/II.tex | L4 p.6 | Soient u et v, w deux vecteurs du plan vectoriel | Soient u et v deux vecteurs du plan vectoriel | l'énoncé ne fait intervenir que u et v
- E6 : ERREUR | R79 | preuves/II.tex | L4 p.6 | u,v) = 0 [π] (parenthèse ouvrante absente) | (u,v) = 0 [π] | même écriture dans le sens direct
- E7 : ERREUR | R86 | preuves/II.tex | L4 p.7 | det(u,v) = det(xi + yj, xi + yj) | det(u,v) = det(xi + yj, x'i + y'j) | développement de la ligne suivante
- E8 : ERREUR | R93 | exemples/II.tex | L1 p.8 | la moitié de l'aire du parallélogramme ABCD | la moitié de l'aire du parallélogramme ABDC | D est défini par ABDC parallélogramme
- E9 : ERREUR | R124 | methodes/III.tex | L4 p.14 | une EC de D est de la forme det(AM,u) | une EC de D est de la forme det(AM,u) = 0 | méthode 2 p.11 et exemple 15.8 p.15
- E10 : ERREUR | R130 | methodes/III.tex | L2 p.9 | second équation du système : a'x + b'y = c | a'x + b'y = c' | équation (E') de la droite D' en tête de page
- E11 : ERREUR | R134 | preuves/III.tex | L1 p.11 | D_λ est une droite de vecteur normal n(-b,a) | D'_λ est une droite de vecteur normal n(-b,a) | l'énoncé de la proposition 11 porte sur D'_λ
- E12 : ERREUR | R137 | methodes/III.tex | L2 p.7 | il suffit d'expliciter la relation u·OM = c | il suffit d'expliciter la relation [u,OM] = c | définition de L_c et calcul de la même méthode
- E13 : ERREUR | R144 | corps/III.tex | L1 p.12 | Soit D une droite et A un point de l'espace | Soit D une droite et A un point du plan | chapitre de géométrie du plan
- E14 : ERREUR | R147 | corps/III.tex | L3 p.26 | Si n est unitaire, MH = n·MA (vecteur égal à un réel) | MH = (n·MA) n | formule générale juste au-dessus et remarque analogue p.27
- E15 : ERREUR | R147 | corps/III.tex | L3 p.26 | Si u est unitaire, AH = u·AM (vecteur égal à un réel) | AH = (u·AM) u | formule générale juste au-dessus et remarque analogue p.27
- E16 : ERREUR | R151 | exemples/III.tex | L2 p.7 | y_H = (2a + 2b - 2)/5 | y_H = (2a + b - 2)/5 | y_H = b - 2t avec t = (-a + 2b + 1)/5
- E17 : ERREUR | R155 | corps/III.tex | L1 p.13 | d(A,D) = valeur absolue de [u,AM] / norme de u (deux fois) | d(M,D) = ... | la phrase annonce « la distance de M à D »
- E18 : ERREUR | R171 | methodes/IV.tex | L3 p.18 | x² + ax = (x + a/2) avec un exposant « 2 2 » moins a²/4 | (x + a/2)² - a²/4 | faute de frappe évidente ; même formule dans L2 p.8
- E19 : ERREUR | R187 | exemples/IV.tex | L4 p.16 | (x-1)² + y = 1 | (x-1)² + y² = 1 | équation de départ et rayon 1
- E20 : ERREUR | R187 | exemples/IV.tex | L4 p.16 | d(M,D3) = ... | d(Ω,D3) = ... | le calcul utilise le vecteur AΩ
- E21 : ERREUR | R190 | corps/IV.tex | L3 p.21 | M appartient à C si et seulement si AM·AΩ = 0 | M appartient à la tangente à C en A si et seulement si AM·AΩ = 0 | titre « Tangente à un cercle », définition juste au-dessus et L1 p.15
- E22 : ERREUR | R209 | corps/V.tex | L7 p.1 | On appelle repère cartésien du plan tout quadruplet | On appelle repère cartésien de l'espace tout quadruplet | O est un point de l'espace et la famille a trois vecteurs
- E23 : ERREUR | R238 | corps/V.tex | L6 p.1 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3)
- E24 : ERREUR | R242 | corps/V.tex | L7 p.4 | norme de (u + v) = (norme de u)² + (norme de v)² | (norme de (u + v))² = (norme de u)² + (norme de v)² | la source parle de relation de Pythagore ; L1 p.6
- E25 : ERREUR | R252 | corps/V.tex | L3 p.11 | coordonnées de deux vecteurs i = (a,b) et j = (a',b') | coordonnées de deux vecteurs i' = (a,b) et j' = (a',b') | notations du théorème juste au-dessus
- E26 : ERREUR | R270 | preuves/VI.tex | L5 p.21 | norme de (norme de v × sin θ × w), avec w = xi + yj | norme de w, avec w = xi + yj déjà de norme (norme de v) sin θ | définition de w juste au-dessus : norme de w = (norme de v) sin θ
- E27 : ERREUR | R272 | preuves/VI.tex | L7 p.6 | l'antisymétrie et la linéarité par rapport à la première variable | l'antisymétrie et la linéarité par rapport à la seconde variable | le calcul (ii) porte sur u ∧ (λv + μw)
- E28 : ERREUR | R273 | corps/VI.tex | L6 p.2 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3)
- E29 : ERREUR | R284 | corps/VI.tex | L6 p.2 | [u,v,w] = (u ∧ v · w), parenthèse mal placée | [u,v,w] = (u ∧ v)·w | L5 p.8 et programme
- E30 : ERREUR | R290 | methodes/VI.tex | L6 p.6 | Ce volume est strictement positif si et seulement si (u,v,w) est une base directe | Le produit mixte [u,v,w] est strictement positif si et seulement si (u,v,w) est une base directe | L7 p.7, proposition 16.10 ; la valeur absolue est positive aussi pour une base indirecte
- E31 : ERREUR | R292 | corps/VI.tex | L6 p.2 | Le produit vectoriel est trilinéaire et alternée | Le produit mixte est trilinéaire et alterné | titre « Propriétés du produit mixte »
- E32 : ERREUR | R308 | corps/VII.tex | L3 p.22 | Soit u et v deux vecteurs non nuls, non coplanaires | Soit u et v deux vecteurs non nuls, non colinéaires | deux vecteurs sont toujours coplanaires ; L5 p.6
- E33 : ERREUR | R315 | corps/VII.tex | L6 p.2 | AM, u et v sont colinéaires si et seulement si [AM,u,v] = 0 | AM, u et v sont coplanaires si et seulement si [AM,u,v] = 0 | proposition 15.5 p.2
- E34 : ERREUR | R315 | corps/VII.tex | L7 p.8 | les points AM, AB et AC sont coplanaires | les vecteurs AM, AB et AC sont coplanaires | AM, AB et AC sont des vecteurs
- E35 : ERREUR | R317 | corps/VII.tex | L3 p.22 | Théorème : Équations paramétriques d'une droite | Théorème : Équations paramétriques d'un plan | l'énoncé porte sur « tout plan »
- E36 : ERREUR | R321 | corps/VII.tex | L3 p.23 | avec (a;b;0) différent de (0;0;0) | avec (a;b;c) différent de (0;0;0) | hypothèse du théorème réciproque juste au-dessus
- E37 : ERREUR | R333 | corps/VII.tex | L7 p.10 | la donnée de deux points non alignés A et B | la donnée de deux points distincts A et B | deux points sont toujours alignés ; L5 p.13
- E38 : ERREUR | R346 | exemples/VII.tex | L5 p.14 | u ∧ AM = 0 (réel) | u ∧ AM = vecteur nul | un produit vectoriel est un vecteur
- E39 : ERREUR | R352 | methodes/VII.tex | L7 p.21 | D parallèle à D', D orthogonale à D', D et D' coplanaires | D1 et D2 à la place de D et D' | la méthode définit D1 = A + Vect(u) et D2 = B + Vect(v)
- E40 : ERREUR | R370 | exemples/VIII.tex | L7 p.22 | H appartient à D ; en reportant les coordonnées de H (projeté sur D) | K appartient à D ; en reportant les coordonnées de K | la source note K le projeté sur D
- E41 : ERREUR | R377 | exemples/VIII.tex | L7 p.24 | x = t dans le système de la méthode 2 | x = t0 | les deux autres lignes utilisent t0
- E42 : ERREUR | R379 | preuves/VIII.tex | L5 p.22 | a(x_A + λa) + b(y_A + λb) + c(z + λc) + d = 0 | a(x_A + λa) + b(y_A + λb) + c(z_A + λc) + d = 0 | coordonnées de H données à la ligne précédente
- E43 : ERREUR | R379 | corps/VIII.tex | L6 p.3 | d(M,P) = ... | d(M0,P) = ... | l'énoncé définit M0(x0,y0,z0)
- E44 : ERREUR | R379 | preuves/VIII.tex | L7 p.10 | valeur absolue de AM·n = ... | valeur absolue de AM0·n = ... | tout le reste de la preuve porte sur M0
- E45 : ERREUR | R380 | corps/VIII.tex | L5 p.17 | d(A,P) = valeur absolue de [u,v,AM] / norme de (u ∧ v) | d(M,P) = ... | la phrase annonce « la distance de M à P »
- E46 : ERREUR | R382 | preuves/VIII.tex | L5 p.17 | d(A,P) = HM | d(M,P) = HM | H est le projeté orthogonal de M sur P
- E47 : ERREUR | R383 | methodes/VIII.tex | L7 p.22 | d(M0,D) = norme de M0H | d(M0,P) = norme de M0H | H est le projeté de M0 sur le plan P
- E48 : ERREUR | R385 | exemples/VIII.tex | L7 p.23 | normal au plan (ABC) | normal au plan (BCD) | l'énoncé définit P par B, C et D
- E49 : ERREUR | R388 | methodes/VIII.tex | L6 p.8 | plan P'(A',u,u ∧ u') | plan P'(A',u',u ∧ u') | exemple p.9 et L7 p.12
- E50 : ERREUR | R389 | exemples/VIII.tex | L6 p.9 | les coordonnées (x_H',y_H',z_H') du point B | les coordonnées (x_H',y_H',z_H') du point H' | indices H' et définition de H'
- E51 : ERREUR | R393 | corps/IX.tex | L7 p.12 | Soient Ω un point du plan... l'ensemble des points M du plan | Soient Ω un point de l'espace... l'ensemble des points M de l'espace | titre « Sphère » et proposition 16.24

## Autres points à signaler

- Exemple incomplet : R122 (L2 p. 5), le système paramétrique annoncé n'est pas écrit.
- Exemple sans calcul numérique : R415 (L6 p. 7-8), démarche seule.
- Résultat sans preuve dans les sources : R283 (L3 p. 14), donné comme exercice.
- Renvois « Exo 16.x », « Exo 17.x » (L1, L5) et « Mise en œuvre : exercice… » (L2, L6) : exercices absents des sources, à ne pas recopier.
- Renvois à des pages ou à des numéros de propositions des livres (L1, L5, L2, L6) : à remplacer par les numéros du cours.
- Passages illisibles : aucune marque d'illisibilité dans les sept textes convertis ; les remarques de conversion sont dans `signalements/conversion.md`. Les figures n'y sont que décrites : elles sont faites en TikZ (`latex/figures/`).
- Pages sans notion propre : L3 p. 1, 2 et 28 (couverture, titre, page vide), L5 p. 1 (sommaire).

## Mise à niveau avec les prompts actuels (23/12/2026)
- Règle appliquée : la mention « (hors programme PTSI et PT) » est portée seulement si la notion est absente des deux programmes.
- Mention retirée : .
- Mention ajoutée : .
- Mention réécrite (y compris démonstrations) : .
- Titres raccourcis, car la mention faisait déborder le cartouche : R358, R386, R388, R390.
- Mains des figures R208 et R259 remplacées par des trièdres.

## Règle « hors programme » précisée (23/12/2026)
- Sans mention : ce qui est écrit dans un programme, ce qui en découle directement, et les cas douteux. Avec mention : ce qu'un programme exclut noir sur blanc, et ce qui a son propre nom ou théorème sans figurer dans aucun programme.
- Mention retirée : R89, R307.
- Doute entre « découle du programme » et « hors programme », donc sans mention : R89, R307 (aucun programme n'en parle ; un manuel les dit hors programme).
- Démonstrations exclues noir sur blanc par le programme, mention sur la démonstration seulement : R234, R237, R238, R269, R272, R273, R292, R293, R297.
