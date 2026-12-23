# Signalements : calcul-matriciel-et-matrice-d'applications-linéaires

## Partie I

# Signalements : partie I

## Contradictions traitées
- C1 (R2) : corps K. Cadre K = R ou C ; la version « corps quelconque » (L3 p.1) est mentionnée en une phrase.
- C2 (R27) : sens de « matrice élémentaire ». E_{i,j} retenu ; courte mention de l'autre vocabulaire (L3).

## Énoncés complétés ou précisés
- R1, L1 p.1 / L2 p.2-3 : (n,p) dans (N*)^2 ajouté dans la définition (L1 p.1, L2 p.3).
- R13, L2 p.3 ; R16, R17, L1 p.1 et L3 p.2-3 : cadre « Soit A dans M_{n,p}(K) » explicité (texte voisin).
- R22, L3 p.3 : neutre écrit des deux côtés, A+0 = 0+A = A (L2 p.4).
- R24, L2 p.4 : « Soient ℓ dans N*, A_k dans M_{n,p}(K) » (texte de la remarque).
- R45, L2 p.7 : tailles explicites (A, B de taille (n,p), C de taille (p,q), et cas symétrique) au lieu de « sous réserve d'existence », déduites de la preuve L2 p.26.
- R48, L1 p.2 / L3 p.5 : tailles explicites A 0_{p,q} = 0_{n,q} et 0_{q,n} A = 0_{q,p}, déduites de la définition du produit.
- R49, L2 p.7 : tailles (n,p) et (p,q) explicites (preuve L2 p.26).
- R50, L2 p.7 : tailles explicites (preuve L2 p.27).

## Exemples et exercices sans correction
- R56 (L2 p.17) : simple constat (« on retrouve ainsi »), sans développement.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/I.tex | R28 | I.B.3 Combinaisons linéaires et matrices élémentaires | après le vocabulaire sur « matrice élémentaire » (suite de la définition de E_{i,j}) | L2 p.4 | Schéma de la matrice élémentaire E_{i,j}
FIGURE FAITE (TikZ) | corps/I.tex | R32 | I.C.1 Définition du produit | après la phrase « Dans ce calcul interviennent les coefficients de la i-ème ligne de A et ceux de la j-ème colonne de B. » | L1 p.5 (sinon L2 p.5 ou L3 p.4) | Disposition pratique du produit ligne-colonne
FIGURE FAITE (TikZ) | exemples/I.tex | R34 | I.C.1 Définition du produit (Annexe B) | à la fin de l'exemple « Produit de deux matrices, étape par étape » | L3 p.4 | Trois dispositions du même produit

## Notations et rédaction
- α, β (L3) renommés λ, μ (R20, R22, R23) ; dans R23, « nA » (n occurrences) devient « mA » car n désigne le nombre de lignes.
- c_{ij}, x_{ik}, y_{lj} (L3) écrits [C]_{i,j}, [AB]_{i,k}, [BC]_{l,j} (R33, R34, R47).
- R35 : les vecteurs u, v et leurs coefficients (longueur n) deviennent les matrices A, B et la longueur p (u désigne une application linéaire).
- R38 : exposant p noté m.
- R49 (preuve) : indices (a,b) et indice de somme c (L2 p.26) renommés (s,t) et h, pour ne pas confondre avec les coefficients.
- R52 : la colonne Γ à coefficients γ (L1 p.5) est notée X à coefficients μ ; la ligne Λ est conservée (annoncée par « On note »). La notation ^T y est utilisée avant sa définition (I.D) : renvoi ajouté dans le texte.
- R55 : la notation Diag est glosée dans la méthode (définie plus loin, partie III).
- R50 (preuve) : « proposition 4 de la page 669 » remplacé par un renvoi à la proposition R49.
- R33 : renvoi aux exercices de L1 omis (D6).
- attendus.tex : défauts de conversion du programme rétablis (« si n ⩾ 2 », X_0+Y, δ_{i,j}, A^⊤, L(E,F), marques « F » retirées, pieds de page omis).

## Erreurs des sources
ERREUR | R47 | preuves/I.tex | L2 p.26 | « [A(BC)]_{i,j} = … = somme pour ℓ de 1 à q, somme pour k de 1 à q » | la première somme porte sur ℓ de 1 à p | ligne précédente : somme pour ℓ de 1 à p de a_{i,ℓ}[BC]_{ℓ,j}

## Exercices sans correction écartés
- R23 (L3 p.3) : sommes et scalaires.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R38 (L3 p.8) : produits et puissances.

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R13, R14, R15.

## Partie II

# Signalements de la partie II

## Contradictions traitées
- C2 (R67) : « matrice élémentaire » réservé à E_(i,j) ; mention du vocabulaire de L3.
- C5 (R64, R67) : énoncé de L2 (scalaire non nul pour la dilatation, i différent de j) ; mention de la version de L1.
- C3 (R73, R74) : deux symboles (~ avec L en indice pour les lignes, ~ pour lignes ou colonnes) ; mention dans le cours.
- C7 (R75) : définition de L3 ; mention de la « réduite de Gauss » de L4.

## Énoncés complétés
- R64 (L2 p.9, L3 p.11, 13) : indices i, j dans [[1,n]] ; justification : L_i désigne les lignes de A de taille (n,p).
- R65 (L2 p.9) : A dans M_(n,p), indices i, j dans [[1,p]] ; justification : C_j désigne les colonnes de A.
- R67 (L1 p.2, L2 p.10) : matrices dans M_n(K), i, j dans [[1,n]] ; justification : L1 et description par I_n.
- R70 (L2 p.10) : tailles de A et ordre n des matrices d'opérations, conditions sur i, j, lambda, mu ; justification : preuve L2 p.27-28.
- R71 (L2 p.10) : ordre p des matrices d'opérations, mêmes conditions ; justification : produit à droite défini.
- R73 (L3 p.14) : A, B dans M_(n,p)(K), suite finie d'opérations ; justification : R74 (L1 p.11).
- R74 (L1 p.11, L4 p.9) : A, B dans M_(n,p)(K) ; justification : mêmes dimensions conservées par les opérations.
- R75, R77 (L3 p.14, L6 p.2) : cadre A dans M_(n,p)(K) ; justification : théorème 2 de L3.
- R79 (L3 p.15) : U dans M_(n,p)(K) ; justification : opérations sur les lignes.
- R82 (L1 p.2, L3 p.12) : n équations, p inconnues, tailles de A, X, B, équivalence écrite sur (x_1,...,x_p) ; justification : L3 p.12.
- R83 (L1 p.2) : tailles de A et B ; justification : R82.
- R84 (L3 p.12) : coefficients dans K ; justification : cadre de L3 p.12.

## Ajouts et remarques
- R67 : la phrase de L3 p.14 sur la réversibilité des opérations élémentaires et l'inversibilité des matrices associées est gardée en remarque (vérifier l'absence de doublon avec la partie IV).
- R71 : mise en garde ajoutée (A T_(i,j)(lambda) agit sur C_j), d'après la colonne « décision ».
- R79 : unicité admise dans la source.
- R79 (preuve, étape B.1) : le scalaire nommé alpha dans L3 est renommé lambda (notations).
- R84 : sans preuve dans la source.
- R70, R71, R79 : la mention de l'équivalence de matrices dans les preuves utilise le symbole des lignes seules.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/II.tex | R68 | II.A.2 Matrices d'opérations élémentaires | après la remarque qui suit la définition des matrices d'opérations élémentaires (R67) | L2 p.10 | forme des matrices de transvection, de dilatation et de permutation

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R73, R74, R75, R76, R77, R78, R79, R80, R81.

## Partie III

# Signalements de la partie III

## Contradictions traitées
- C4 (R97, R98) : définition de L2 (existence de m dans N* avec N^m = 0) ; versions de L1 (nilpotente d'ordre k_0) et de L3 (m dans N) mentionnées en remarque ; le programme ne fixe pas la définition.

## Énoncés complétés
- R87 (L1:p3, L2:p15, L3:p6) : ajout du cadre « pour tous A, B dans M_n(K), λ, μ dans K » et « il existe A, B telles que AB différent de BA » ; justification : sens de « stable » et « non commutatif », contre-exemple de L2 p.15.
- R93 (L2:p15, L3:p7) : cadre « A, B dans M_n(K) », repris des formules voisines.

## Preuves par simple renvoi (D9)
- R94, R95 : les sources renvoient au cas réel (L2:p15, L3:p7) ; renvoi reproduit sans les numéros de pages de L2.
- R115, R117 : preuves des sources réduites à une indication (« immédiat », « par récurrence »).

## Figures à extraire
- Aucune dans cette partie.

## Changements de notation et de rédaction
- Exposants p, k renommés m (second exposant : m') ; indice de nilpotence k_0 ; degré de la relation polynomiale d.
- R103 : la matrice de coefficients tous égaux à 1 est notée J.
- R105 : la matrice nilpotente D de L1 est notée N ; « nilpotente d'ordre 3 » devient « d'indice 3 ».
- R107 : suites α_p, β_p notées u_m, v_m ; « on part de A² = α_2 A + β_2 I_3 » reformulé en existence des deux suites.
- R108 : suite U_n notée U_m, taille n×1 (au lieu de p×1).
- R116 : α_i, β_i notés λ_i, μ_i.
- R121 : indices de la preuve renommés (k = indice de sommation).
- R127 : M = S + A' (D8).
- R131 : α noté λ ; coefficients c_ij, d_ij notés [AB]_{i,j}, [BA]_{i,j}.
- R92 : le renvoi « dernière pastille de la remarque précédente » devient un renvoi à la remarque sur les matrices scalaires, placée plus loin (III.B.1).
- R120 : la mention « chapitre 21 » est omise (D6).

## Erreurs des sources
ERREUR | R92 | exemples/III.tex | L2 p.17 | « la matrice CL appartient à M_1(K) » | « la matrice LC appartient à M_1(K) », puis A² = λ(CL) | C est une colonne et L une ligne ; la ligne précédente isole LC
ERREUR | R98 | corps/III.tex | L1 p.6 | « Il est clair que k_0 est un entier au moins égal à 2 (car N^0=I_n par convention) » | k_0 au moins égal à 1, et au moins égal à 2 si la matrice est non nulle | la matrice nulle vérifie N^1 = 0 et N^0 = I_n (voir C4)
ERREUR | R102 | methodes/III.tex | L1 p.6 | « A^m=(D+N)^m Σ_{k=0}^{m} binom(m,k) N^k D^{m-k} » | « A^m=(D+N)^m = Σ_{k=0}^{m} … » | signe = manquant avant la somme
ERREUR | R105 | exemples/III.tex | L1 p.6 | « (en supposant n ⩾ 2) : A^m = Σ_{k=0}^{n} binom(m,k) I_3^{m-k} N^k » | « (en supposant m ⩾ 2) » et borne supérieure m | la somme suivante va jusqu'à m ; n désigne ici l'exposant dans la source
ERREUR | R114 | corps/III.tex | L2 p.16 | « (λI_n)M=λM=M(λI_n) » | « (λI_n)A=λA=A(λI_n) » | la phrase introduit A et non M

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R128 (L3 p.23) : triangulaires, transposées, symétriques, trace.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R129, R130, R131.
- Mention réécrite en « (hors programme PTSI et PT) » : R98.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R95, R102, R107, R108, R109, R110.

## Partie IV

# Signalements partie IV

## Contradictions traitées
C6 (R150, R152) : définition de L2/L5 (« de Cramer » = matrice inversible) retenue et donnée comme version du programme ; version de L1 mentionnée en remarque après R152.

## Énoncés complétés
- R133 (L2 p.19, L3 p.9) : A dans M_n(K) inversible, existence et unicité explicitées (définition et preuves).
- R141 (L3 p.9) : A_1,…,A_m dans GL_n(K), m non nul (contexte de la page) ; « de façon analogue » laissé comme simple mention, sans preuve en annexe.
- R145 (L2 p.19, L3 p.10) : simplification à gauche et à droite, C inversible.
- R146 (L3 p.10) : a, b, c, d dans K.
- R147, R148 (L2 p.20) : i différent de j, scalaire de dilatation non nul (L2 p.9-10, L3 p.13, décision C5).
- R149 (L2 p.20) : énoncé en équivalence ; justification : opérations inversibles (R148) et usage « si et seulement si » de l'exemple 29 (L2 p.25).
- R150 (L2 p.21) : inconnue X dans M_(n,1)(K).
- R152 (L2 p.21, L5 p.19) : A dans M_n(K), Y colonne.
- R154 (L3 p.18) : A dans M_n(K), B dans M_(n,1)(K) (théorème 3, L3 p.17).
- R156 (L2 p.22) : n au moins égal à 2.
- R162 (L2 p.25, L3 p.20) : matrice carrée, supérieure ou inférieure.
- R169 (L1 p.8, L2 p.23, L3 p.18) : hypothèse « des opérations de matrices G_1,…,G_s transforment A en I_n » (contexte des trois sources).
- R177 (L1 p.10) : hypothèse a_0 non nul, d non nul, a_k dans K placées dans l'énoncé.

## Preuves et renvois
- R160 : preuves en VII.C.2 (R279, R280), annoncées en toutes lettres sans étiquette.
- R162, troisième preuve : la « proposition 14 » de L5 est remplacée par un renvoi textuel au point VII.C.1.
- R169 et R163 (deuxième preuve) emploient R160 et les endomorphismes canoniquement associés, traités plus loin.
- R141, R142, R155 : sans preuve dans les sources.
- R150 : « proposition 6 » de L2 remplacée par « les colonnes de AB sont les AX_i ».
- Renvois des sources à des pages, exemples ou exercices absents omis (dont exercice 19.12 de R175).

## Exemples et exercices sans correction
R135 (L2 p.19) : inverses donnés sans calcul.

## Changements de notation
- Matrices d'opérations E_i, L_i (L1, L2) et produit E : G_i et G. Matrice échelonnée T (L1) : R. M (L2) : B. Coefficients alpha_k (L2) : lambda_k.
- R137 à R184 : colonne C de l'exemple 25 (L2) renommée X ; V (L3) : B ; indice ell (L3) : k.
- R168 : paramètres alpha, beta renommés lambda, mu. R176 : paramètre alpha renommé lambda ; A(theta) renommée R_theta.
- R150, R151 : second membre B (L3) noté Y ; R163 : E_k (L5) noté F_k.

## Figures
FIGURE FAITE (TikZ) | preuves/IV.tex | R158 | IV.B.3 | preuve de la proposition R157, à la fin de l'étape 3 | L2 p.30 | matrice illustrant l'étape 3 de l'algorithme du pivot

## Erreurs des sources (recopiées telles quelles)
ERREUR | R171 | exemples/IV.tex | L1 p.9 | « L_2 ↔ L_2 » | « L_1 ↔ L_2 » | la matrice suivante a échangé les lignes 1 et 2
ERREUR | R173 | exemples/IV.tex | L2 p.24 | « ce qui facile la suite du processus » | « ce qui facilite la suite du processus » | coquille
ERREUR | R179 | methodes/IV.tex | L1 p.10 | « calculer 'inverse de A » | « calculer l'inverse de A » | coquille
ERREUR | R178 | exemples/IV.tex | L1 p.10 | « A = (matrice A)(matrice A²)(matrice A³) », précédé du produit A×A isolé | écrire séparément A = …, A² = …, A³ = … | la phrase annonce le calcul de A, A², A³ ; les trois matrices juxtaposées se lisent comme un produit
ERREUR | R180 | exemples/IV.tex | L1 p.10 | « En vertu du théorème 12.14, ces opérations préservent l'inversibilité » | renvoyer à l'inversibilité d'un produit de matrices inversibles (ou au corollaire sur les opérations élémentaires) | le théorème 12.14 porte sur l'inversibilité à gauche ou à droite
ERREUR | R163 | preuves/IV.tex | L2 p.31 | « permettant transformer A en I_n » | « permettant de transformer A en I_n » | coquille
ERREUR | R154 | preuves/IV.tex | L3 p.18 | « Alors U à la forme suivante » | « Alors U a la forme suivante » | coquille

## Exercices sans correction écartés
- R144 (L3 p.10) : inverses.
- R168 (L3 p.18) : systèmes, matrices d'opérations, échelonnées.
- R176 (L3 p.12) : inverses numériques, R_θ^{-1}.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R159.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R146, R177, R178.

## Partie V

# Signalements : partie V

## Erreurs des sources
ERREUR | R185 | corps/V.tex | L4 p.8 | Rg(A) = dim Vect(a_1,…,a_n) pour une famille A=(a_1,…,a_p) | dim Vect(a_1,…,a_p) | la famille est annoncée avec p vecteurs ; version L4 non reproduite dans le cours (L6 retenue)
ERREUR | R189 | preuves/V.tex | L6 p.7 | « (λx+μy) = f(Σ(λx_i+μy_i)e_i) » | « f(λx+μy) = … » (u(λx+μy) avec la notation du cours) | la ligne aboutit à λf(x)+μf(y)
ERREUR | R189 | preuves/V.tex | L6 p.7 | « Si (x_1,…,x_n) (resp. y = (y_1,…,y_n)) » | « Si x = (x_1,…,x_n) (resp. y = …) » | parallèle avec y

## Énoncés complétés
- R185 (L6 p.1) : définition écrite « On appelle rang … » ; famille notée (v_1,…,v_p) au lieu de {v_1,…,v_p} (notations du cours).
- R187 (L6 p.2) : ajout du cadre « Soit (v_1,…,v_p) une famille de vecteurs d'un K-espace vectoriel E » (déduit de la définition 1, p.1).
- R191 (L6 p.7) : ajout de « Soient E, F deux K-espaces vectoriels et u : E → F linéaire » (déduit du paragraphe précédant la proposition).
- R192 (L4 p.8, L6 p.7, mixte) : cadre « E de dimension finie, u dans L(E,F) » et « (e_1,…,e_n) base de E » (déduits de la proposition 5 de L6).
- R195 (L6 p.8) : cadre et forme de définition « On appelle noyau / image » (déduits des puces de la même page).

## Changements de notation
- Application linéaire f (L6) notée u partout dans la partie V.
- Preuve du théorème du rang (R196) : dimension du noyau p renommée r (p désigne un nombre de colonnes), annoncée par « on note » ; base (ε_i) renommée (e'_i) ; scalaires α_i renommés μ_i.

## Divers
- R196 (L6 p.10) : la preuve dit « nous avons vu que » (u(e_1),…,u(e_n)) est libre lorsque u est injective ; ce résultat n'est pas dans les passages de la partie V. Recopié tel quel.
- Aucune figure et aucune méthode dans la partie V.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R202 (L6 p.12) : noyau, image, rang.

## Partie VI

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

## Partie VII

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

## Partie VIII

# Signalements — partie VIII

## Erreurs des sources (recopiées sans correction)
ERREUR | R328 | exemples/VIII.tex | L5 p.18 | « sont supplémentaires dans E » | « sont supplémentaires dans K^n » | le projecteur est un endomorphisme de K^n et la décomposition écrite ensuite est celle de K^n

## Contradictions
Aucune dans cette partie.

## Énoncés complétés
- R318 (L5 p.16, L6 p.22) : ajout « de dimensions finies respectives p et n » ; justification : la preuve de L5 pose p = dim E, et les notations du cours attribuent n à l'espace d'arrivée.
- R324 (L5 p.17) : remarque réécrite en énoncé avec les deux bases B et B' et u dans L(E) ; justification : texte de la justification de la même remarque.
- R325 (L5 p.18) : ajout « E de dimension finie n » ; justification : A et B sont dans M_n(K) et A est la matrice de u.
- R327 (L5 p.17-18) : cadre explicite A, B dans M_n(K), P dans GL_n(K), A = PBP^(-1), m dans N ; justification : remarque p.17 et Ex. 20 p.18.

## Preuves
- R323 (L6 p.23) : aucune preuve dans la source (« c'est un bon exercice de montrer… ») ; ni principe ni renvoi.
- R312, R316, R318 (preuves) : les renvois des sources à des propositions numérotées (matrice d'une composée, matrice d'un isomorphisme, image d'un vecteur, inversibilité à gauche) sont remplacés par leur énoncé en mots.
- R314 (L5 p.16) : la courte justification reste dans la remarque du corps (décision du lecteur).

## Changements de notation
- u pour l'application linéaire (f dans L6) ; A' pour la matrice dans les nouvelles bases (B dans L6, théorème 6, corollaire 3 et Ex. 20).
- R310 : la base (u_1,u_2) de L5 est notée B' = (e'_1,e'_2) ; R311 : (ε_1,ε_2) notés (e'_1,e'_2).
- R315, R320 : base canonique B de L6 notée B_0 ; B_1, B_2 notées B, B'.
- R321 : f(x,y), f(x,y,z) notées u(x_1,x_2), u(x_1,x_2,x_3) ; vecteur v noté x ; B_1 notée B'.
- R327 : exposant m (k dans L5) ; base B de l'Ex. 20 notée B'.
- R328 : projecteur noté π (p dans L5) ; R329 : dimension notée r (p dans L5).

## Figures à extraire
Aucune.

## Exercices sans correction écartés
- R321 (L6 p.23-24) : changement de base.

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R313, R315, R323.

## Partie conversion

# Signalements de conversion

## Figures
- L1 p.5 : disposition pratique du produit ligne-colonne (A, B, C).
- L2 p.4 : schéma de la matrice élémentaire E_{i,j}.
- L2 p.5 : schéma du produit matriciel.
- L2 p.10 : formes des matrices de transvection, de dilatation et de permutation.
- L2 p.30 : matrice illustrant l'étape 3 de l'algorithme.
- L3 p.4 : disposition du produit de deux matrices.
- L3 p.4 : trois dispositions successives d'un même produit (exemple).
- L4 p.4 : triangle « équation vectorielle / équation matricielle / système linéaire ».
- L4 p.4 : matrice représentative d'une famille, annotée.
- L4 p.6 : matrice représentative d'une application linéaire, annotée.
- L5 : aucune figure.
- L6 : aucune figure.

## Passages écartés (L2, systèmes linéaires, à la demande)
- L2 p.11, 12 et 13 : en entier.
- L2 p.14 : début de page (fin de la partie II).
- L2 p.28 : démonstration de la proposition 12.

## Pages illisibles
- Aucune. (L3 p.24 est une page blanche.)

## Erreurs ou incohérences relevées dans les sources (transcrites telles quelles)
ERREUR | R1 | — | L1 p.6 | A^p=(D+N)^p Σ_{k=0}^{p} C(p,k) N^k D^{p-k} | ajouter « = » avant la somme | le binôme de Newton cité juste avant
ERREUR | R2 | — | L1 p.6 | Σ_{k=0}^{n} ; « en supposant n≥2 » | Σ_{k=0}^{p} ; p≥2 | l'exposant calculé est p
ERREUR | R3 | — | L1 p.9 | L_2 ↔ L_2 | L_1 ↔ L_2 | les matrices avant et après échangent les lignes 1 et 2
ERREUR | R4 | — | L1 p.10 | « calculer 'inverse » | « calculer l'inverse » | coquille
ERREUR | R5 | — | L2 p.16 | (λI_n)M=λM=M(λI_n) avec A ∈ M_n(K) | (λI_n)A=λA=A(λI_n) | la phrase introduit A, pas M
ERREUR | R6 | — | L2 p.24 | « ce qui facile la suite » | « ce qui facilite la suite » | coquille
ERREUR | R7 | — | L2 p.26 | [A(BC)]_{i,j} = Σ_{ℓ=1}^{q} Σ_{k=1}^{q} | Σ_{ℓ=1}^{p} Σ_{k=1}^{q} | la somme de la même ligne va de ℓ=1 à p
ERREUR | R8 | — | L4 p.1 | M_F(a(e_1),…,a(e_n)) | M_F(a(e_1),…,a(e_p)) | la base de E_p est (e_1,…,e_p)
ERREUR | R9 | — | L4 p.3 | Im A engendrée par a_1,…,a_n | a_1,…,a_p | A ∈ M_{n,p}, p colonnes
ERREUR | R10 | — | L4 p.5 | a ∈ K(E_p,F_n) | a ∈ L(E_p,F_n) | notation de la ligne suivante
ERREUR | R11 | — | L4 p.6 | Rot_θ(i) écrit deux fois | la seconde est Rot_θ(j) | formule de la rotation
ERREUR | R12 | — | L4 p.7 | P(X)=aX²+bX+X | P(X)=aX²+bX+c | le vecteur colonne (a,b,c)
ERREUR | R13 | — | L4 p.8 | Rg(A)=dim Vect(a_1,…,a_n) | a_1,…,a_p | famille de p vecteurs
ERREUR | R14 | — | L4 p.9 | une base E de E_p (rang d'une famille) | une base de E_n | les vecteurs sont dans E_n
ERREUR | R15 | — | L5 p.18 | supplémentaires dans E | dans K^n | les sous-espaces sont ceux de K^n
ERREUR | R16 | — | L5 p.22 | dim Vect(u(e_1),…,u(e_j)) | u(e_p) | on compare avec C_1,…,C_p
ERREUR | R17 | — | L5 p.22 | isomorphisme ψ puis Ψ | une seule notation | même application
ERREUR | R18 | — | L6 p.7 | (λx+µy)=f(…) | f(λx+µy)=f(…) | démonstration de linéarité

Coquilles sans effet sur le sens : « matricce » (L1 p.3 et p.4), « où » pour « ou » (L3 p.2), « d'un matrice » (L3 p.14), « pour tout matrice » (L3 p.17), « U à la forme » (L3 p.18), « des matrice » (L2 p.16), « et valent » (L2 p.28), « la base … tel que » (L5 p.18).

