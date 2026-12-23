# Signalements : espaces vectoriels

## Partie I

# Signalements : partie I

## À vérifier en priorité
- ATTENDUS INCOMPLETS : `latex/attendus.tex` est recopié du seul extrait de programme présent dans les passages (L4 p2 : espaces vectoriels, sous-espaces, somme). Le fichier du programme officiel n'était pas dans les entrées : manquent familles libres/génératrices/bases, dimension finie, applications linéaires, équations linéaires. À compléter d'après le programme PTSI.

## Contradictions
- Aucune dans la partie I.

## Énoncés complétés ou reformulés
- R1 (L1 p2, L2 p1, L3 p15-16) : cadre K = R ou C (décision du lecteur ; L3 prend un corps quelconque).
- R9 (L1 p3, L3 p19) : remarque L1 / proposition L3 écrite « Soit E un K-espace vectoriel ; pour tout x, il existe un unique x' » (existence donnée par les axiomes).
- R13 (L3 p21) : ajout « pour tout (x,y) de E^2 et (λ,μ) de K^2 » (cadre de la proposition 2 de L3 et du mini-exercice p22). Sans preuve dans la source.
- R25 (L1 p4) : n, p dans N* ajouté (dimensions de matrices) ; neutre et opposé repris de L3 p20.
- R29 (L2 p1) : les lois de E × F ne sont pas précisées dans la source ; rien n'a été inventé. Sans preuve. Lettre F employée pour un second espace (annoncé dans l'énoncé).
- R35 (L2 p2) : « Soit A une partie de E » explicité.
- R44, R46, R51 (L3 p1-3) : « Soit n dans N* » / « soient x, y dans R^n » (contexte de la page).
- R52 (L3 p3-4) : indices a_{i,j} avec virgule, taille n × q explicite.

## Changements de notation
- Vecteurs u, v, w des sources → x, y, z (ou x_1, x_2) ; suites (u_n), (v_n), (w_n) → (x_n), (y_n), (z_n) ; F(X,F), F(R,R), F(I,K) → E^Ω, R^R, K^J ; intervalle I → J ; somme de n vecteurs → p vecteurs ; lignes de A θ_i → L_i, colonnes c_j → C_j ; ⟨u|v⟩ → ⟨x,y⟩ ; transposée notée x^T.
- R4 : droite « ∝ » de L3 notée D ; R20 : le plan (symbole dégradé) noté P_0 pour ne pas le confondre avec l'ensemble P des fonctions paires.

## Passages dégradés, vérifiés en image
- R14 (L3 p22), questions (d) et (i) : lectures confirmées.
- R12 (L4 p4, p7) : symboles rétablis, conformes à l'énoncé pris dans L1 et L3.

## Exemples sans correction
- R38, R39 (L1 p5) : affirmations données sans justification.

## Figures à extraire
FIGURE | exemples/I.tex | R17 | I.B.1 | après l'exemple R16 (couples de réels) | L3 p16 | somme et multiple de vecteurs dans R^2 ; convertie en niveaux de gris ; lettres u, v conservées, À VÉRIFIER (x, y sont déjà les coordonnées dans l'exemple) | insérée
FIGURE | exemples/I.tex | R20 | I.B.1 | dans l'exemple R20, après « a, b, c sont des réels non tous nuls » | L3 p17 | plan passant par l'origine (balise [FIGURE] ajoutée dans la source à la relecture) ; convertie en niveaux de gris | insérée
FIGURE | corps/I.tex | R45 | I.D.1 | après l'encadré « Petites dimensions » | L3 p1 | point et vecteur de l'espace ; convertie en niveaux de gris | insérée
FIGURE | corps/I.tex | R48 | I.D.1 | après la définition des opérations sur R^n | L3 p2 | somme, multiple, opposé dans R^2 ; convertie en niveaux de gris ; u, v → x, y (x+y, λ·x, −x) | insérée
FIGURE | corps/I.tex | R49 | I.D.1 | après la figure R48 | L3 p3 | somme de deux vecteurs (parallélogramme) ; convertie en niveaux de gris ; u, v → x, y (x+y) | insérée

## Erreurs repérées
- Aucune.

## Exercices sans correction écartés
- R53 (L3 p.4) : dessins, propriétés du produit scalaire.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R4 (L3 p.18) : axiomes, droite, contre-exemples, récurrence.
- R14 (L3 p.21-22) : espaces vectoriels ou non ; soustraction.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R29, R51, R52.
- Mention réécrite en « (hors programme PTSI et PT) » : R2.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R35.

## Partie II

# Signalements : partie II

## Erreurs
ERREUR | R59 | corps/II.tex | L4:p7 | « (λ ; µ) ∈ F² » (symbole ∈ perdu à l'extraction) | (λ ; µ) ∈ K² : déjà écrit ainsi dans le cours, selon la colonne « décision » | le théorème « Méthode 1 » de la même page écrit K²
ERREUR | R114 | corps/II.tex | L4:p8 | Vect(u) « est une droite vectorielle » et Vect(u ; v) « est un plan vectoriel », sans hypothèse (recopié tel quel) | ajouter « si x ≠ 0 » pour la droite ; « si x_1 et x_2 ne sont pas colinéaires » pour le plan | définitions L4 p8 (vecteur non nul ; vecteurs n'appartenant pas à la même droite) et L3 p33

## Contradictions
- C1 (R93, R94) : L4 p8 (« aucun théorème sur la réunion ») contre L1 p8 (F ∪ G sev ssi F ⊂ G ou G ⊂ F). Les deux sont mentionnées ; programme silencieux.

## Énoncés complétés ou mis en forme
- R54 (L1:p5, L3:p22) : cadre « E K-espace vectoriel, F partie de E » réuni.
- R59 (L4:p7) : « Soit F un ensemble » précisé en « F partie d'un K-espace vectoriel E » (les combinaisons λx + µy n'ont de sens que dans E).
- R60 (L1:p5, L2:p1, L3:p26, L4:p7) : « F partie de E » écrit.
- R61 (L1:p5, L2:p6) : précisé « pour une partie F contenant 0_E » (contexte : la variante ne remplace que la stabilité).
- R88 (L1:p7) : indiqué que I est ici quelconque (ailleurs I désigne un ensemble fini d'indices).
- R70 : énoncé laissé sur ℝ (L3), alors que L2 p1 l'évoque sur K.

## Exemples et exercices sans correction
- R76, R78 (partiellement), R82, R83 (sauf matrices symétriques) : affirmations sans démonstration complète dans la source.
- R77 (L1:p6) : renvoi de la source à son « chapitre 8 », remplacé par « un chapitre antérieur ».
- R79 : suites convergentes affirmées sans preuve.
- R94 (L1:p8) : sans preuve (renvoi à un exercice absent des sources).

## Passages dégradés, vérifiés en image (lectures confirmées)
- R99 (L3:p28) : vecteurs.
- R86 (L3:p25) : inégalités « ≥ » des ensembles 4 et 5.
- R65 (L4:p7) : « ∈ / ∉ ».

## Changements de notation
- Vecteurs u, v, w des sources renommés x, y, z, x_1, x_2 ; nombre de vecteurs noté p (R100 à R103) ; droite D au lieu de la lettre ronde de L3 (R91) ; intervalle noté J ; paramètres de R108 notés λ, µ.
- Les figures de L3 p33 gardent les lettres u, v (R116), alors que le texte écrit x, x_1, x_2.
- R83 : notations T_n^+ et T_n^- de L1, absentes de notations.md.

## Figures à extraire
FIGURE | exemples/II.tex | R74 | II.A.4 | après l'exemple « Droite d'équation x + y = 0 » (R73) | L3:p23 | droite F passant par l'origine ; convertie en niveaux de gris | insérée
FIGURE | exemples/II.tex | R81 | II.A.4 | après l'exemple « Parties qui ne sont pas des sous-espaces vectoriels » (R80) | L3:p23 | trois sous-ensembles F1, F2, F3 de R² ; convertie en niveaux de gris | insérée
FIGURE | exemples/II.tex | R92 | II.B.1 | après l'exemple « Droite de R³, intersection de deux plans » (R91) | L3:p27 | intersection des plans F et G suivant la droite D ; convertie en niveaux de gris ; droite 𝒟 → D | insérée
FIGURE | exemples/II.tex | R97 | II.B.2 | après l'exemple « Réunion des deux axes de R² » (R96) | L3:p28 | réunion de deux axes : (0,1) + (1,0) = (1,1) ; convertie en niveaux de gris | insérée
FIGURE | exemples/II.tex | R116 | II.C.3 | après l'exemple « Droite et plan engendrés » (R115) | L3:p33 | droite Vect(x) et plan Vect(x_1, x_2) ; convertie en niveaux de gris ; u → x ; u, v → x_1, x_2 ; « 𝕂 = Vect(x) » laissé tel quel, À VÉRIFIER (𝕂x attendu ?) | insérée

## Exercices sans correction écartés
- R99 (L3 p.28) : colinéarité et combinaisons avec paramètre.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R86 (L3 p.25) : reconnaître des sous-espaces.

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R94, R111.

## Partie III

# Signalements : partie III (familles finies de vecteurs)

## Contradictions
- C2 (R153) : définition symétrique de L1 p17 retenue ; la version non symétrique de L3 p25 est mentionnée dans un encadré « Autre version », avec la mention que le programme ne la définit pas.

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | R162 | corps/III.tex | L1 p17 | « Pour une famille de plus de trois vecteurs » | « d'au moins trois vecteurs » | l'exemple qui suit (R164) a exactement trois vecteurs
ERREUR | R155 | corps/III.tex | L4 p11 | « (a, b) ∈ ℝ² » (transcrit (λ, μ) ∈ ℝ²) | (λ, μ) ∈ 𝕂² | E est un 𝕂-espace vectoriel (L4 p10)
ERREUR | R192 | exemples/III.tex (non recopiée : version L1 retenue) | L4 p11 | « La base canonique de K[X] est (1 ; X ; .. ; X^n) » | « de K_n[X] » | L1 p19, L7 p7

## Énoncés complétés
- R117 (L1 p13) : « p ∈ ℕ » ; l'écriture avec quantificateurs est donnée pour p ∈ ℕ* comme dans la source.
- R131 (L4 p9) : énoncé limité aux opérations (i) à (iii) ; la (iv) est la proposition R130.
- R152, R154, R165, R166, R167 : cadre « x, y ∈ E » / « de E » ajouté (contexte des pages).
- R171 (L3 p48) : « p > n » écrit avec la famille (x_1, …, x_p) (même sens).
- R174 (L1 p18, L4 p10) : hypothèse « non nuls » absente de L4, prise dans L1.
- R180 (L7 p1) : forme « assertions équivalentes » ; p renommé n.
- R186 (L7 p6) : « E de dimension finie muni d'une base, x, y ∈ E » (texte voisin).

## Preuves et exemples
- R131, R178, R181 : aucune preuve dans les sources. R180 : réciproque sans preuve.
- R129 : la deuxième preuve (L3 p50) se réduit à « conséquence immédiate de la définition ».
- R174 : la preuve dit « une considération élémentaire de degré », non détaillée.
- R128 : la preuve cite la proposition 14 de L1 (partie II) en toutes lettres, sans référence numérotée.
- R198 (L3 p53), R200 (L3 p54) : sans correction.
- R135 (L3 p51), R151 (L3 p49) : mini-exercices sans correction.
- R123 : « ℝ[X] n'a pas de famille génératrice finie » affirmé sans justification.

## Passages illisibles
- Aucun : les familles de R135 (L3 p51) et R151 (L3 p49) ont été relues en image et recopiées.

## Figures à extraire
FIGURE | corps/III.tex | R157 | III.B.2 | après l'encadré « Interprétation géométrique » | L3 p48 | dépendance linéaire : vecteurs colinéaires et vecteurs coplanaires ; convertie en niveaux de gris ; v_1, v_2, v_3 → x_1, x_2, x_3 | insérée
FIGURE | corps/III.tex | R158 | III.B.2 | après la figure R157 | L4 p11 | deux vecteurs dans un plan : famille libre ; déjà en niveaux de gris ; u, v → x, y | insérée
FIGURE | corps/III.tex | R159 | III.B.2 | après la figure R158 | L4 p11 | deux vecteurs colinéaires sur une droite : famille liée ; déjà en niveaux de gris ; u, v → x, y | insérée
FIGURE | corps/III.tex | R160 | III.B.2 | après la figure R159 | L4 p11 | deux vecteurs dans un plan et un troisième hors du plan : famille libre ; déjà en niveaux de gris ; u, v, w → x, y, z | insérée
FIGURE | corps/III.tex | R161 | III.B.2 | après la figure R160 | L4 p11 | trois vecteurs coplanaires : famille liée ; déjà en niveaux de gris ; u, v, w → x, y, z | insérée
FIGURE | corps/III.tex | R183 | III.C.1 | après la remarque sur le repère (R182) | L3 p51 | décomposition d'un vecteur dans le plan ; convertie en niveaux de gris ; v → x ; v_1, v_2 → e_1, e_2 | insérée
FIGURE | corps/III.tex | R191 | III.C.3 | après le renvoi à la base canonique de K^n (R190) | L3 p52 | coordonnées dans une base de ℝ² et base canonique de ℝ³ ; convertie en niveaux de gris ; v → x ; v_1, v_2 → x_1, x_2 ; x e_1, y e_2 → μ_1 e_1, μ_2 e_2 (À VÉRIFIER) | insérée

## Changements de notation
- Nombre de vecteurs noté p ; vecteurs x_i ; coefficients et coordonnées λ_i, μ_i ; bases (e_i).
- R171 : composantes notées a_{ij}, inconnues λ_j. R201 : l'espace E de L7 est noté F, sa base (f_1, f_2). R149 : P_1, P_2, P_3 notés P, Q, R.
- R174 : polynômes indexés de 1 à p (au lieu de 0 à n).
- R135, R151 : applications linéaires notées u, espace d'arrivée F (annoncé dans l'exemple).

## Divers
- Hors programme PTSI et PT : R194 ; le vocabulaire « libre maximale / génératrice minimale » dans la méthode R187.
- L3 p51, remarque 3 (l'application 𝕂^n → E définie par une base est un isomorphisme) : aucune ligne dans le tableau de la partie III, non reprise.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R135 (L3 p.51) : familles génératrices.
- R151 (L3 p.49) : familles libres.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R187, R194.

## Partie IV

# Signalements : partie IV

## Contradictions
- C3 (R214, R221) : L3 p30 définit la somme directe avec en plus F + G = E ; L1 p9 et L4 p9 sans. Version du programme (L1, L4) en définition R214 ; L3 en mise en garde.

## Énoncés complétés
- R202, R205, R206, R214, R216, R221, R223 (L1 p8-10, L3 p29-30, L4 p9) : cadre « Soient E un K-espace vectoriel et F, G deux sous-espaces » explicité (contexte des sources ; L3 écrit « $ » = K).
- R208 (L4 p9) : E, les vecteurs et les familles repris tels quels ; aucune hypothèse ajoutée ; pas de preuve dans la source.

## Exemples sans correction ou incomplets
- R228 (L1 p11) : l'existence et l'unicité de la décomposition sont affirmées avec un renvoi à un autre chapitre (exemple 21 p. 680), non démontrées dans la source.

## Changements de notation
- F1, F2 (L1) notés F, G ; u, v, w (L3, L4) notés x, y, z ; G1, G2 (L1 ex. 25) notés G, G'.
- R206 : troisième sous-espace noté H, annoncé dans le cours (H de L3 ; lettre non fixée dans notations.md pour les parties I à V).
- R208 : familles (u_1..u_n), (v_1..v_p) (L4) notées (x_1..x_p), (y_1..y_q).
- R234 : matrices A, B, C, D (L3) notées E_{1,1}, E_{2,2}, E_{2,1}, E_{1,2} ; vecteurs u, v notés x_1, x_2. Lecture des matrices confirmée en image.
- R209, R230, R232 : vecteurs de R^2, R^3 écrits comme n-uplets, sans lettre propre.
- R227 : ensembles P, I en lettres rondes ; E = R^R.

## Figures à extraire
FIGURE | corps/IV.tex | R204 | IV.A.1 | après la remarque « caractérisation des vecteurs de F+G » | L3 p28 | Somme F + G de deux droites (plan) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IV.tex | R211 | IV.A.2 | exemple « Somme de deux axes », après la définition de F et G | L3 p29 | Somme F + G de deux droites de R^3 ; convertie en niveaux de gris | insérée
FIGURE | exemples/IV.tex | R213 | IV.A.2 | exemple « Somme de deux plans », après la définition de F et G | L3 p30 | Deux plans F et G de R^3 ; convertie en niveaux de gris | insérée
FIGURE | corps/IV.tex | R222 | IV.C.1 | après la définition des sous-espaces supplémentaires | L2 p2 | Décomposition d'un vecteur x en x_F et x_G ; convertie en niveaux de gris | insérée
FIGURE | exemples/IV.tex | R231 | IV.C.2 | exemple « Droites du plan », après le point 1 | L3 p31 | Droites supplémentaires F, G et G' de R^2 ; convertie en niveaux de gris | insérée
FIGURE | exemples/IV.tex | R233 | IV.C.2 | exemple « Un plan et une droite de l'espace », après la question | L3 p31 | Plan F et droite G supplémentaires dans R^3 ; convertie en niveaux de gris | insérée

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R232 (L3 p.31-32) : plan et droite supplémentaires. Corrigé trouvé : L3 p.31-32.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R234 (L3 p.34) : sommes et supplémentaires.

## Partie IX

# Signalements : partie IX

## Contradictions
- C4 (R515, R516) : les deux définitions de « matrice échelonnée » sont gardées (définitions séparées + mise en garde) ; le programme n'en définit aucune.

## Erreurs des sources (recopiées telles quelles)
ERREUR | R510 | exemples/IX.tex | L3 p13 | « Donc la matrice de f∘g est : Mat(f) = … » (écrit Mat(u) après renommage) | Mat(u∘v) = … | la phrase qui précède la formule et l'énoncé de l'exemple portent sur f∘g
ERREUR | R518 | corps/IX.tex | L4 p14 | « a_{i,i} ≠ 0 pour tout i ∈ ⟦1;n⟧ » | i ∈ ⟦1;p⟧ | la source dit n ≥ p (a_{i,i} non défini si i > p) et « aucun pivot n'est nul » pour p colonnes

## Énoncés complétés
- R479 (L3 p4-5) : « il existe des réels a_ij », « pour tout (λ_1,…,λ_p) ∈ R^p », notation Mat(u) introduite ici (employée p10) : quantificateurs implicites.
- R497 (L3 p10) : mis en proposition avec hypothèses (u, v linéaires, tailles de A et B), tirées du texte qui précède.
- R501, R502 (L3 p11) : u : R^n → R^n linéaire, A = Mat(u) ∈ M_n(R) : contexte.
- R503 (L3 p12) : « Soit A ∈ M_n(R) », Y ∈ R^n : contexte du théorème précédent.
- R507, R508 (L3 p12) : quantificateurs sur x, y, λ (présents dans la source) ; définition de la base canonique rappelée en phrase.
- R512, R513 (L3 p66, L4 p14) : R513 mis en propriété avec ses hypothèses (dim E = n, base, coordonnées), tirées du paragraphe de L3.
- R516 (L4 p14) : « zéros au-dessous de la diagonale » précisé en a_ij = 0 si i > j.
- R519 (L3 p67) : i, j ∈ ⟦1,p⟧, j ≠ i, λ ≠ 0 ou quelconque ; bornes de la somme écrites (source : « somme sur i ≠ j »).
- R520 (L4 p5, p14) : « Soit A ∈ M_{n,p}(K) ».

## Preuves
- R517 : la source ne donne qu'une indication de preuve.
- R503, R513, R518, R520 : pas de preuve dans les sources.
- R508 : preuve commune avec R507 (étiquette pr:R507).

## Passages dégradés (relus en image)
- L3 p10, 11 et 14 : relus sur le PDF, transcription corrigée. Matrices A, B, C, D de R499, énoncés et matrices de R497 à R506 confirmés ; R511 confirmé (angles 2π/3 et π/2, plan (Oxz), axe (Oy)). Aucun écart avec `latex/` ; aucune erreur de la source constatée sur ces pages.

## Notations
- f, g (L3) → u, v ; X, Y de coordonnées λ_j, μ_i (x_j, y_i dans la source) ; u, v vecteurs (L3 p12) → x, y ; v_j (L3 p66-67) → x_j (familles) ou C_j (colonnes) ; matrice A' (preuve de R519) → B.
- Changement local annoncé : coordonnées (x, y, z) pour les transformations du plan et de l'espace (en IX.A.2 et dans leurs exemples).
- Translation (R489) : vecteur (u_0, v_0) → (t_1, t_2), application f → τ (u et v désignent des applications linéaires).

## Figures à extraire
FIGURE | exemples/IX.tex | R484 | IX.A.2 | après la matrice de la réflexion par rapport à (Oy) | L3 p6 | Réflexion par rapport à l'axe (Oy) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R485 | IX.A.2 | après la matrice de la réflexion par rapport à (Ox) | L3 p6 | Réflexion par rapport à l'axe (Ox) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R486 | IX.A.2 | après la matrice de la réflexion par rapport à y = x | L3 p6 | Réflexion par rapport à la droite y = x ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R488 | IX.A.2 | après la matrice de l'homothétie | L3 p7 | Homothétie de rapport λ ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R491 | IX.A.2 | après « Soit u la rotation d'angle θ, centrée à l'origine. » | L3 p7 | Rotation d'angle θ ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R493 | IX.A.2 | au début de l'exemple des projections orthogonales | L3 p8 | Projection orthogonale sur l'axe (Ox) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R494 | IX.A.2 | après la matrice de la projection sur (Oxy) | L3 p9 | Projection orthogonale sur le plan (Oxy) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R500 | IX.B.1 | après « Voici, pour X = (1,0), les images u(X), v(X), u∘v(X), v∘u(X). » | L3 p10 | Images de X par u, v, u∘v et v∘u ; convertie en niveaux de gris ; f, g → u, v | insérée
FIGURE | exemples/IX.tex | R506 | IX.B.2 | après « … n'est dans l'image de u. » | L3 p11 | Projection sur (Ox), non injective ni surjective ; convertie en niveaux de gris | insérée

## Exercices sans correction écartés
- R496 (L3 p.9-10) : images, rotations, réflexions, projections.
- R511 (L3 p.14) : matrices de composées.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R515, R516, R517, R518, R521.

## Partie V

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

## Partie VI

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

## Partie VII

# Signalements : partie VII (Endomorphismes)

## Contradictions
Aucune.

## Énoncés complétés
- R409 (L2 p5, L5 p10) : ajout du cadre « Soit λ ∈ 𝕂 » ; contexte de la définition.
- R419 (L2 p5, L3 p37) : hypothèse explicitée « p projecteur de E » ; contexte de L3.
- R431 (L5 p13) : précision « (x_1, x_2) ∈ E_1 × E_2, écriture unique » ; remarque de la même page.

## Preuves absentes ou très brèves
- R399, R400 : L5 p9 renvoie à la preuve du cas réel (p. 112 et p. 105), absente des sources : ni preuve, ni principe, ni renvoi.
- R405 : la source dit seulement « récurrence immédiate » : phrase reprise dans le corps, sans preuve en annexe.
- R409 : sans preuve dans les sources.
- R395, R403 : la source renvoie à des résultats de ses pages 785-786 (applications linéaires) : rappelés en toutes lettres, sans référence numérotée.
- R411 (L2 p11) : l'affirmation « il suffit que f(x) soit colinéaire à x » n'est pas démontrée.

## Exemples sans correction
- R406 (L5 p10) : Id ∈ GL(E), affirmation sans justification.
- R441 (L5 p13) : conjugaison et f ↦ f(−x), affirmations sans justification.

## Passages illisibles
Aucun.

## Remarque
- R430 (L2 p13) : si deg Q = 0, l'image 𝕂_{deg Q − 1}[X] se lit {0} (convention non précisée par la source).

## Changements de notation
- Annoncés au début de la partie : p projecteur, s symétrie, exposants k et ℓ (p, q dans L5).
- F, G (L2, L3) et F_1, F_2 (L5) renommés E_1, E_2 ; f (L2, L3) renommé u ou p.
- R397 : s et r (L5) renommés u et v.
- R408 : f_ω (L3) renommée h ; scalaires α, β renommés μ_1, μ_2 (λ est le rapport).
- R430 : f(P(X)) (L2) renommé p(P).
- R443 : matrice M renommée A.

## Figures à extraire
FIGURE | corps/VII.tex | R412 | VII.C.1 | après la définition « Homothétie » (R407) | L3 p37 | symétrie centrale et homothétie ; convertie en niveaux de gris ; u → x ; f, f_λ → u, u_λ | insérée
FIGURE | corps/VII.tex | R414 | VII.C.2 | après la définition « Projection » (R413) | L5 p11 | projection p(x) sur E_1 parallèlement à E_2 ; déjà en niveaux de gris ; F_1, F_2 → E_1, E_2 | insérée
FIGURE | corps/VII.tex | R415 | VII.C.2 | après la figure R414 | L3 p37 | projection p sur E_1 parallèlement à E_2 ; convertie en niveaux de gris ; F, G → E_1, E_2 ; u, v, w → x, x_1, x_2 | insérée
FIGURE | corps/VII.tex | R416 | VII.C.2 | après la figure R415 | L2 p5 | projection p(x) et symétrique s(x) par rapport au plan E_1, parallèlement à la droite E_2 ; convertie en niveaux de gris ; F, G → E_1, E_2 ; fond gris supprimé | insérée
FIGURE | corps/VII.tex | R418 | VII.C.2 | après la proposition R417 et son renvoi à la preuve | L3 p41 | projection p (noyau et image) ; convertie en niveaux de gris ; F, G → E_1, E_2 ; u, v, w → x, x_1, x_2 | insérée
FIGURE | exemples/VII.tex | R429 | VII.C.2 | après l'exemple R428 | L3 p38 | projeté p(x, y, z) sur le plan E_1 parallèlement à E_2 ; convertie en niveaux de gris ; F, G → E_1, E_2 | insérée
FIGURE | corps/VII.tex | R432 | VII.C.3 | après la définition « Symétrie » (R431) | L5 p13 | symétrie s(x) par rapport à E_1 parallèlement à E_2 ; déjà en niveaux de gris ; F_1, F_2 → E_1, E_2 | insérée

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R399, R400, R401.

## Partie VIII

# Signalements : partie VIII

## Erreurs des sources (recopiées telles quelles)
ERREUR | R459 | exemples/VIII.tex | L7 p8 | « en prenant n=0 et n=1, on obtient λ+μ=0 et λ−μ=0 » | « on obtient λ+μ=0 et λ(1+√5)/2 + μ(1−√5)/2 = 0 ; avec λ+μ=0, la seconde donne λ−μ=0 » | pour n=1 la relation générale écrite juste au-dessus ne donne pas directement λ−μ=0

## Énoncés et exemples complétés
- R476 (L6 p13) : ajout « a_1, …, a_n deux à deux distincts » ; justification : la preuve utilise « P possède n racines distinctes ».
- R445 (L5 p15) : « famille génératrice » précisée « finie » (L5 p15 : ensemble I fini dans toute la section).
- R444, R446, R448 : E, F et u précisés d'après le contexte (L5 p15, L3 p49) ; aucune hypothèse nouvelle.

## Preuves absentes des sources
- R446 (L3 p49, mini-exercice 4) : sans preuve ni correction.
- R457 : sans preuve. R460 : sans preuve (L6 p14 la renvoie au chapitre sur les matrices).
- R462 (L6 p11, ex. 30) : le tableau annonce « proposition + preuve », mais la page ne donne aucune preuve ; rien n'a été ajouté.
- R472 (L6 p14) : sans preuve propre.

## Changements de notation
- Familles quelconques : (x_i)_{i∈I} (L5 : e_i). Espace d'arrivée de la composée : H (L6 : G).
- Coefficients α, β, x_i remplacés par λ, μ, λ_i (L5 p23, L7 p8, L7 p10) ; f, g d'applications remplacées par u, v_1, v_2.
- R455 : F_1, F_2 (L5) notés E_1, E_2.
- R458 : suite u_n notée w_n ; second couple (a,b) de L6 p11, qui réutilisait les coefficients de la récurrence, noté (λ,μ).
- R459 : suites u, v notées y, z ; application f notée φ ; ensemble noté F.
- R466 : (s,h) notés (x_1,x_2). R468 : base du noyau (u_1,…,u_p) notée (g_1,…,g_r).
- R476 : points x_i et valeurs y_i notés a_i et b_i.

## Divers
- R468 : le renvoi de L7 à sa « méthode 18.4 » est supprimé (numérotation propre à la source).
- R478 : « Spot » (L7 p11) lu « Soit » (coquille de conversion).
- L7 p8 (hors lignes de la partie VIII) : la formule « dim(E1∩E2) = dim E1 + dim E2 − dim(E1∩E2) » est fausse (on attend dim(E1+E2) au premier membre) ; à vérifier par le rédacteur de la partie concernée.
- Figures : aucune dans les lignes de la partie VIII.

## Partie conversion

# Signalements de conversion : espaces vectoriels

## Pages relues en image
- L2 : p.1-13 (PDF scanné, toutes les pages)
- L7 : p.1-12 (PDF scanné, toutes les pages)
- L3 : p.64 (page blanche)
- Pages illisibles : aucune

## Limites
- L1, L3, L4, L5, L6 : texte extrait par script, non relu en image ; les formules peuvent y être dégradées (indices, fractions, matrices).
- Figures des pages de texte : repérées par détection des dessins puis vignettes des pages candidates ; une figure peut avoir échappé. Leur balise est placée en fin de page (L4 : à sa place).
- Les pastilles de numéro de chapitre et les ornements ne sont pas comptés comme figures.

## Figures
| Source | Page | Légende |
|---|---|---|
| L2 | 2 | décomposition d'un vecteur x en x_F (dans le plan F) et x_G (sur la droite G) |
| L2 | 5 | projection p(x) sur le plan F et symétrique s(x) par rapport à F, parallèlement à la droite G |
| L3 | 1 | deux interprétations d'un triplet : point et vecteur de l'espace |
| L3 | 2 | vecteurs de R^2 : somme u+v, λ·u, −u |
| L3 | 3 | somme de deux vecteurs (parallélogramme) |
| L3 | 6 | réflexion par rapport à l'axe (Oy) : (x,y) et (−x,y) |
| L3 | 6 | réflexion par rapport à l'axe (Ox) |
| L3 | 6 | réflexion par rapport à la droite y=x |
| L3 | 7 | homothétie de rapport λ |
| L3 | 7 | rotation d'angle θ |
| L3 | 8 | projection orthogonale sur l'axe (Ox) |
| L3 | 9 | projection orthogonale sur le plan (Oxy) |
| L3 | 10 | images de X par f, g, f∘g, g∘f |
| L3 | 11 | projection sur (Ox), non injective ni surjective |
| L3 | 16 | somme et multiple de vecteurs dans R^2 |
| L3 | 23 | droite F passant par l'origine |
| L3 | 23 | trois sous-ensembles de R^2 F1, F2, F3 qui ne sont pas des sous-espaces |
| L3 | 27 | intersection des plans F et G suivant la droite D |
| L3 | 28 | réunion de deux axes : (0,1)+(1,0)=(1,1) |
| L3 | 28 | somme F+G de deux droites (plan) |
| L3 | 29 | somme F+G de deux droites de R^3 |
| L3 | 30 | deux plans F et G de R^3 |
| L3 | 31 | droites supplémentaires F, G et G' de R^2 |
| L3 | 31 | plan F et droite G supplémentaires dans R^3 |
| L3 | 33 | droite Vect(u) et plan Vect(u,v) |
| L3 | 37 | symétrie centrale f(u)=−u et homothétie |
| L3 | 37 | projection p sur F parallèlement à G |
| L3 | 38 | projeté p(x,y,z) sur le plan F parallèlement à G |
| L3 | 41 | projection p sur F parallèlement à G (noyau et image) |
| L3 | 48 | dépendance linéaire : vecteurs colinéaires et vecteurs coplanaires |
| L3 | 51 | décomposition v=λ1v1+λ2v2 dans le plan |
| L3 | 52 | coordonnées dans une base de R^2 et base canonique de R^3 |
| L4 | 11 | u et v dans un plan, famille libre |
| L4 | 11 | u et v colinéaires sur une droite, famille liée |
| L4 | 11 | u, v dans un plan et w hors du plan, famille libre |
| L4 | 11 | u, v, w coplanaires, famille liée |
| L5 | 11 | projection p(x) sur F1 parallèlement à F2 |
| L5 | 13 | symétrie s(x) par rapport à F1 parallèlement à F2 |

## Erreurs relevées dans les pages relues en image (recopiées telles quelles)
ERREUR | - | - | L2 p.1 | l'autre de composition externe noté | l'autre de composition externe notée | accord
ERREUR | - | - | L2 p.3 | B est un base de E | B est une base de E | accord
ERREUR | - | - | L2 p.6 | une sous-espace vectoriel ; les ensembles suivant ; stablilité | un sous-espace ; suivants ; stabilité | orthographe
ERREUR | - | - | L2 p.11 | (E_0) ⇔ système de second membre y1, y2 | (E) | l'équation avec second membre y est notée (E) p.10
ERREUR | - | - | L2 p.11 | un isomorphime ; est une homothétie et simple ; un sclaire | un isomorphisme ; est simple ; un scalaire | orthographe
ERREUR | - | - | L2 p.12 | f est le projection de E | f est la projection (le projecteur) de E | accord
ERREUR | - | - | L7 p.1 | B est un base de E | B est une base de E | accord
ERREUR | - | - | L7 p.4 | a_{2,1}·x1 + a_{1,2}·x2 + ... + a_{1,p}·xp = y2 | a_{2,1}·x1 + a_{2,2}·x2 + ... + a_{2,p}·xp = y2 | les autres lignes ont pour premier indice le numéro de ligne
ERREUR | - | - | L7 p.5 | p = Card F ; « une famille est libre / est génératrice » | Card 𝓕 ; « une famille libre / génératrice » | la famille est notée 𝓕
ERREUR | - | - | L7 p.8 | E est une intersection dim(E1∩E2) = dim E1 + dim E2 − dim(E1∩E2) | E est une somme : dim(E1+E2) = dim E1 + dim E2 − dim(E1∩E2) | formule de Grassmann, proposition 18.8
ERREUR | - | - | L7 p.8 | on obtient α+β=0 et α−β=0 | α+β=0 et α(1+√5)/2 + β(1−√5)/2 = 0 | substitution n=1 dans la relation
ERREUR | - | - | L7 p.9 | F = (u1,u2) famille génératrice de F ; base de F | famille génératrice de H ; base de H | l'exemple définit H = Vect(u1,u2)
ERREUR | - | - | L7 p.11 | Spot (P,Q) ∈ E² | Soit (P,Q) ∈ E² | coquille

## Partie lecture

# Signalements de lecture

## Erreurs et incohérences internes des sources (recopier tel quel, seul l'agent 3b corrige)
ERREUR | R59 | corps/II.tex | L4 p7 | (λ ; µ) ∈ F² (stabilité par combinaison linéaire) | (λ ; µ) ∈ 𝕂² | méthode juste après : « deux scalaires λ et µ de K »
ERREUR | R114 | corps/II.tex | L4 p8 | Vect(u) est une droite vectorielle, Vect(u ; v) un plan vectoriel, sans hypothèse | ajouter u ≠ 0 ; u et v n'appartenant pas à une même droite vectorielle | définitions de la même page L4 p8
ERREUR | R162 | corps/III.tex | L1 p17 | Pour une famille de plus de trois vecteurs | Pour une famille d'au moins trois vecteurs | l'exemple 48 qui suit a trois vecteurs
ERREUR | R192 | exemples/III.tex | L4 p11 | La base canonique de K[X] est (1 ; X ; … ; X^n) | La base canonique de K_n[X] est (1 ; X ; … ; X^n) | L4 p13 : dim K_n[X] = n + 1 ; L1 p19
ERREUR | R246 | corps/V.tex | L4 p12 | L ⊂ B ⊂ G (inclusions, symboles perdus) | L ⊂ B ⊂ L ∪ G | L n'est pas supposée formée de vecteurs de G ; L3 p54, théorème 5
ERREUR | R263 | methodes/V.tex | L7 p8 | E est une intersection : dim(E1∩E2) = dim E1 + dim E2 − dim(E1∩E2) | E est une somme : dim(E1+E2) = dim E1 + dim E2 − dim(E1∩E2) | formule de Grassmann, L7 p2
ERREUR | R315 | exemples/V.tex | L7 p9 | famille génératrice de F ; base de F | famille génératrice de H ; base de H | l'exemple définit H = Vect(u1, u2)
ERREUR | R340 | exemples/VI.tex | L5 p4 | ∀x ∈ E u(x) = λx | ∀x ∈ 𝕂 u(x) = λx | l'exemple porte sur L(𝕂)
ERREUR | R344 | exemples/VI.tex | L2 p9 | = (3λx1+λx2−λx3) + (3µy1+µy2−µy3) | = (3λx1+λx2−λx3 ; λx1+λx2+λx3) + (3µy1+µy2−µy3 ; µy1+µy2+µy3) | lignes précédente et suivante à deux composantes
ERREUR | R372 | exemples/VI.tex | L2 p11 | (E_0) ⟺ système de second membre y1, y2 | (E) ⟺ ce système | équation avec second membre notée (E) p10
ERREUR | R386 | corps/VI.tex | L7 p4 | deuxième ligne : a_{2,1}x1 + a_{1,2}x2 + … + a_{1,p}xp = y2 | a_{2,1}x1 + a_{2,2}x2 + … + a_{2,p}xp = y2 | premier indice = numéro de ligne sur les autres lignes
ERREUR | R459 | exemples/VIII.tex | L7 p8 | α+β=0 et α−β=0 | α+β=0 et α(1+√5)/2 + β(1−√5)/2 = 0 | substitution n = 1 dans la relation
ERREUR | R510 | exemples/IX.tex | L3 p13 | Mat(f) = matrice obtenue | Mat(f ∘ g) = matrice obtenue | phrase précédente : « la matrice de f ∘ g est »
ERREUR | R518 | corps/IX.tex | L4 p14 | a_{i,i} ≠ 0 pour tout i ∈ ⟦1 ; n⟧ | a_{i,i} ≠ 0 pour tout i ∈ ⟦1 ; p⟧ | matrice à p colonnes avec n ≥ p, rang annoncé p

Les fautes d'orthographe relevées par la conversion (L2, L7) sont dans `conversion.md` ; elles ne sont pas répétées ici.

## Passages dégradés par l'extraction (contenu présent, formules à relire)
- L4 : symboles logiques et ensemblistes perdus sur presque toutes les pages (p4 à p15).
- L3 : police de symboles remplacée (table dans `notations.md`) ; indices difficiles p59-60 (récurrence du lemme) et p62-63 (sommes de la preuve de Grassmann) ; matrices et vecteurs éclatés p46, p49, p51, p56, p63.
- L1 p15 : fractions de l'exemple 38 (1, j) éclatées.
- Aucune page totalement illisible ; L3 p64 est blanche.

## Éléments absents des sources
- Corrigés des mini-exercices de L3 et des exercices auxquels L1, L2, L5, L6 et L7 renvoient (exercices 21.x, 17.x, 22.x, 23.x, 18.x).
- Preuves des formules du binôme et de factorisation (L5 p9), de dim L(E, F) (L6 p14) et de la caractérisation des matrices inversibles (L3 p12) : renvoyées à d'autres chapitres.

## Partie relecture

# Relecture en image des pages douteuses (52 pages, 110 dpi)

Texte remplacé dans `sources/maths/espaces vectoriels/L*.md`, passages régénérés. Le cours (`latex/`) n'a pas été modifié.

## Pages relues
| Fichier | Page | Motif |
|---|---|---|
| L1 | 15 | fractions de l'exemple 38 éclatées |
| L3 | 3-9 | vecteurs, matrices et systèmes éclatés, symboles de police remplacés |
| L3 | 10, 11 | matrices, angles et symboles dégradés (R499), relecture complémentaire |
| L3 | 12, 13 | matrices et vecteurs éclatés |
| L3 | 14 | angles des mini-exercices (R511), relecture complémentaire |
| L3 | 17, 18 | symboles remplacés, vecteurs colonnes (p.17 : balise de figure ajoutée) |
| L3 | 22 | symboles perdus (R14) |
| L3 | 24-26 | symboles remplacés, matrices |
| L3 | 28 | vecteurs avec paramètre (R99), signalée |
| L3 | 33, 34 | symboles remplacés, matrices (R234) |
| L3 | 46, 48, 49 | matrices éclatées ; p.49 signalée (R151) |
| L3 | 51-53 | p.51 signalée (R135) ; matrices éclatées |
| L3 | 56-58 | vecteurs colonnes (R252, R268, R280) |
| L3 | 59-63 | signalées : indices de récurrence, sommes, matrices |
| L3 | 66, 67 | vecteurs et matrices (R290, matrice échelonnée) |
| L4 | 2-15 | symboles logiques et ensemblistes perdus |

## Corrections qui changent le cours
| Lignes | Partie | Fichier | À faire |
|---|---|---|---|
| R135 | III | `latex/exemples/III.tex` (l. 65-66) | remplacer les « Formule à recopier » (L3 p.51). Q1 : famille $\big((0,t-1),(t,-t),(t^2-t,t-1)\big)$ de $\mathbb{R}^2$. Q2 : famille $\big((1,0,t),(1,t,t^2),(1,t^2,1)\big)$ de $\mathbb{R}^3$. |
| R151 | III | `latex/exemples/III.tex` (l. 140) | remplacer « Formules à recopier » (L3 p.49). Famille $\big((-1,t),(t^2,-t)\big)$ de $\mathbb{R}^2$ ; famille $\big((1,t,t^2),(t^2,1,1),(1,t,1)\big)$ de $\mathbb{R}^3$. |

## Lectures incertaines confirmées sur l'image (aucun changement de sens constaté)
- Partie I : R14 (d) et (i). Partie II : R86 (inégalités $\ge$), R99 (vecteurs), R65.
- Partie V : vecteurs de R252, R268, R280, R290, R323 et énoncé de R281.
- Partie IV : R234. L3 p.34 nomme $C=(0\,1;0\,0)$ et $D=(0\,0;1\,0)$ ; le cours les présente dans l'ordre $E_{2,1}$, $E_{1,2}$, chacune avec la bonne matrice : $G$ est inchangé.

- Partie IX (L3 p.10, 11, 14) : lignes R497 à R506 et R511, fin de la preuve de R507, comparées à `latex/{corps,preuves,exemples}/IX.tex` : aucun écart, `latex/` inchangé. Ces pages ne figurent dans aucun autre fichier de `travail/passages/`.

## Erreurs déjà signalées : elles sont bien dans les PDF, pas dues à l'extraction
- R59 (L4 p.7, $(\lambda;\mu)\in F^2$), R114 (L4 p.8), R192 (L4 p.11, $K[X]$), R246 (L4 p.12, $L\subset B\subset G$), R510 (L3 p.13, $\mathrm{Mat}(f)$ au lieu de $\mathrm{Mat}(f\circ g)$), R518 (L4 p.14).

## Non relu
- Les autres pages de L1, L3, L5 et L6 (texte lisible ; dans L3, les symboles remplacés se lisent avec la table de `notations.md`, et dans L1, L5, L6 certains Σ et primes sortent en « ! » ou « " »). L2 et L7 : déjà lus entièrement en image.
- Ce contrôle des lignes Rn porte sur les passages signalés ou reconstitués, pas sur une comparaison ligne à ligne de tout le cours.

## Partie verification

# Vérification des parties I à V contre les pages relues

Comparaison ligne par ligne du cours (`latex/{corps,preuves,exemples,methodes}/P.tex`) avec les transcriptions corrigées de `travail/passages/P.md`, pour chaque Rn dont au moins une source est une page relue en image (`relecture.md`).

**Résultat : 202 lignes comparées, aucun écart à corriger, aucun fichier `.tex` modifié.**

| Partie | Lignes comparées | Lignes du tableau | Non comparées (aucune source relue) |
|---|---|---|---|
| I | 33 | 53 | 20 |
| II | 39 | 63 | 24 |
| III | 57 | 85 | 28 |
| IV | 12 | 36 | 24 |
| V | 61 | 91 | 30 |

## Ce qui n'a pas été vérifié

- Les Rn sans source relue (dernière colonne ci-dessus).
- Les PDF et les images : la comparaison porte sur les transcriptions des passages ; une erreur de transcription restée dans un passage ne serait pas vue.
- Le contenu graphique des figures (R157 à R161, R204).
- La compilation, les renvois de pages et les macros.
- « Conforme » porte sur les pages de la colonne « page » ; les autres sources d'une même ligne (pages non relues) n'ont pas été contrôlées systématiquement.

## Erreurs de sources reproduites, à arbitrer (non corrigées)

- R263 (`methodes/V.tex`) : « dim(F∩G)=dim F+dim G−dim(F∩G) » (L7 p.8) ; la formule juste est celle de Grassmann, pour dim(F+G).
- R315 (`exemples/V.tex`), hors périmètre (source L7 p.9 non relue) : « (x1,x2) est une famille génératrice de F … une base de F » alors que l'espace s'appelle G.

## Détail

| Rn | partie | page | résultat |
|---|---|---|---|
| R1 | I | L4 p.2, L4 p.4, L4 p.6 | conforme |
| R2 | I | L4 p.6 | conforme |
| R3 | I | L3 p.18, L4 p.6 | conforme |
| R4 | I | L3 p.18 | conforme |
| R5 | I | L3 p.17, L3 p.18, L4 p.6 | conforme |
| R6 | I | L3 p.17, L3 p.18 | conforme |
| R7 | I | L3 p.18 | conforme |
| R8 | I | L4 p.6 | conforme |
| R12 | I | L4 p.4, L4 p.7 | conforme |
| R13 | I | L3 p.22 | conforme |
| R14 | I | L3 p.22 | conforme |
| R15 | I | L3 p.17, L4 p.4, L4 p.6 | conforme |
| R18 | I | L3 p.17 | conforme |
| R20 | I | L3 p.17 | conforme |
| R21 | I | L4 p.6 | conforme |
| R22 | I | L4 p.4, L4 p.6 | conforme |
| R23 | I | L4 p.4, L4 p.6 | conforme |
| R25 | I | L4 p.4, L4 p.6 | conforme |
| R26 | I | L4 p.4, L4 p.6 | conforme |
| R27 | I | L4 p.4, L4 p.6 | conforme |
| R28 | I | L4 p.6 | conforme |
| R32 | I | L3 p.25, L4 p.4, L4 p.6 | conforme |
| R37 | I | L3 p.25, L3 p.26 | conforme |
| R40 | I | L3 p.26 | conforme |
| R41 | I | L3 p.26 | conforme |
| R42 | I | L3 p.26 | conforme |
| R43 | I | L3 p.26 | conforme |
| R47 | I | L3 p.3 | conforme |
| R49 | I | L3 p.3 | conforme |
| R50 | I | L3 p.3 | conforme |
| R51 | I | L3 p.3 | conforme |
| R52 | I | L3 p.3, L3 p.4 | conforme |
| R53 | I | L3 p.4 | conforme |
| R54 | II | L3 p.22, L4 p.4 | conforme |
| R55 | II | L4 p.7 | conforme |
| R56 | II | L3 p.22, L4 p.7 | conforme |
| R58 | II | L4 p.7 | conforme |
| R59 | II | L4 p.7 | conforme à la décision (F² de la source déjà rectifié en K²) |
| R60 | II | L3 p.26, L4 p.4, L4 p.7 | conforme |
| R63 | II | L4 p.4, L4 p.7 | conforme |
| R64 | II | L4 p.7 | conforme |
| R65 | II | L4 p.4, L4 p.7 | conforme |
| R66 | II | L4 p.4 | conforme |
| R67 | II | L3 p.24 | conforme |
| R68 | II | L4 p.7 | conforme |
| R69 | II | L4 p.4, L4 p.7 | conforme |
| R70 | II | L3 p.24, L3 p.25 | conforme |
| R73 | II | L3 p.22 | conforme |
| R75 | II | L3 p.24 | conforme |
| R83 | II | L3 p.24 | conforme |
| R84 | II | L3 p.25 | conforme |
| R86 | II | L3 p.25 | conforme |
| R87 | II | L4 p.4, L4 p.8 | conforme |
| R88 | II | L4 p.8 | conforme |
| R90 | II | L4 p.4, L4 p.8 | conforme |
| R93 | II | L3 p.28, L4 p.8 | conforme |
| R96 | II | L3 p.28 | conforme |
| R97 | II | L3 p.28 | conforme |
| R99 | II | L3 p.28 | conforme |
| R100 | II | L3 p.34, L4 p.2, L4 p.4, L4 p.8 | conforme |
| R101 | II | L4 p.8 | conforme |
| R103 | II | L3 p.33, L3 p.34, L4 p.2 | conforme |
| R104 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R107 | II | L3 p.33 | conforme |
| R109 | II | L3 p.33 | conforme |
| R110 | II | L3 p.33 | conforme |
| R111 | II | L3 p.33 | conforme |
| R112 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R113 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R114 | II | L4 p.8 | conforme à la source ; erreur propre à la source (hypothèse de non-nullité absente) conservée |
| R115 | II | L3 p.33 | conforme |
| R116 | II | L3 p.33 | conforme |
| R117 | III | L3 p.49, L4 p.3, L4 p.4, L4 p.8 | conforme |
| R120 | III | L4 p.4, L4 p.5 | conforme |
| R121 | III | L3 p.49 | conforme |
| R126 | III | L3 p.49 | conforme |
| R128 | III | L4 p.9 | conforme |
| R129 | III | L1 p.15 | conforme |
| R130 | III | L4 p.4, L4 p.9 | conforme |
| R131 | III | L4 p.4, L4 p.9 | conforme |
| R133 | III | L1 p.15 | conforme |
| R134 | III | L1 p.15 | conforme |
| R135 | III | L3 p.51 | conforme (familles rétablies à la relecture de L3 p.51 bien présentes dans le cours) |
| R136 | III | L1 p.15, L4 p.3, L4 p.4, L4 p.10 | conforme |
| R137 | III | L1 p.15, L4 p.4, L4 p.10 | conforme |
| R140 | III | L3 p.46, L4 p.5, L4 p.10 | conforme |
| R146 | III | L3 p.46 | conforme |
| R147 | III | L3 p.46 | conforme |
| R148 | III | L3 p.46 | conforme |
| R151 | III | L3 p.49 | conforme (familles rétablies à la relecture de L3 p.49 bien présentes dans le cours) |
| R152 | III | L4 p.10 | conforme |
| R153 | III | L3 p.25 | conforme |
| R154 | III | L4 p.10 | conforme |
| R155 | III | L4 p.11 | conforme |
| R156 | III | L3 p.48, L4 p.11 | conforme |
| R157 | III | L3 p.48 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R158 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R159 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R160 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R161 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R165 | III | L4 p.11 | conforme |
| R166 | III | L4 p.4, L4 p.10 | conforme |
| R169 | III | L3 p.48, L4 p.10 | conforme |
| R171 | III | L3 p.48 | conforme |
| R172 | III | L4 p.10 | conforme |
| R173 | III | L4 p.10 | conforme |
| R174 | III | L4 p.4, L4 p.10 | conforme (hypothèse de non-nullité ajoutée par le cours) |
| R175 | III | L3 p.51, L4 p.4 | conforme |
| R176 | III | L4 p.11 | conforme |
| R177 | III | L4 p.12 | conforme |
| R178 | III | L4 p.11 | conforme |
| R179 | III | L3 p.51, L3 p.52 | conforme |
| R180 | III | L4 p.4, L4 p.11 | conforme |
| R181 | III | L4 p.4, L4 p.11 | conforme |
| R182 | III | L3 p.51 | conforme |
| R183 | III | L3 p.51 | conforme (aux notations près : v, λv devenus x, λe) |
| R184 | III | L3 p.51, L4 p.11 | conforme |
| R185 | III | L3 p.51 | conforme |
| R187 | III | L4 p.5, L4 p.13 | conforme |
| R188 | III | L3 p.53 | conforme |
| R189 | III | L4 p.4 | conforme |
| R190 | III | L3 p.52, L3 p.53, L4 p.11 | conforme |
| R191 | III | L3 p.52 | conforme |
| R192 | III | L3 p.53, L4 p.11 | conforme ; erreur propre à la source signalée dans relecture.md, non traitée |
| R193 | III | L4 p.11 | conforme |
| R196 | III | L3 p.52 | conforme |
| R197 | III | L3 p.52, L3 p.53 | conforme |
| R198 | III | L3 p.53 | conforme |
| R199 | III | L3 p.53 | conforme |
| R202 | IV | L3 p.28, L4 p.4, L4 p.9 | conforme |
| R203 | IV | L4 p.4, L4 p.9 | conforme |
| R204 | IV | L3 p.28 | conforme pour la mention de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R205 | IV | L4 p.4, L4 p.9 | conforme |
| R208 | IV | L4 p.9 | conforme |
| R214 | IV | L4 p.4, L4 p.9 | conforme |
| R216 | IV | L4 p.4, L4 p.9 | conforme |
| R217 | IV | L4 p.4 | conforme |
| R221 | IV | L4 p.4, L4 p.9 | conforme |
| R223 | IV | L4 p.4, L4 p.9 | conforme |
| R225 | IV | L4 p.4 | conforme |
| R234 | IV | L3 p.34 | conforme (les deux dernières matrices sont listées dans l'ordre inverse, sans effet sur G) |
| R238 | V | L4 p.3, L4 p.4, L4 p.12 | conforme |
| R239 | V | L3 p.56 | conforme |
| R241 | V | L4 p.12 | conforme |
| R243 | V | L3 p.57 | conforme |
| R244 | V | L3 p.57 | conforme |
| R245 | V | L4 p.3 | conforme ; la page relue (L4 p.3) n'est que le programme, l'énoncé détaillé vient de L6 (page non relue) |
| R246 | V | L4 p.12 | conforme ; inclusion incohérente de L4 p.12 (erreur de la source) non reprise |
| R247 | V | L4 p.4 | conforme |
| R248 | V | L4 p.4, L4 p.12 | conforme |
| R249 | V | L4 p.12 | conforme |
| R250 | V | L4 p.12 | conforme |
| R251 | V | L3 p.56 | conforme (données et relation P1+P2−P4−P5=0 vérifiées) |
| R252 | V | L3 p.56 | conforme (énoncés d'exercices comparés un à un) |
| R253 | V | L4 p.3, L4 p.4, L4 p.12 | conforme |
| R254 | V | L3 p.59, L3 p.60 | conforme (indices et chaque étape de la récurrence) |
| R255 | V | L3 p.57, L3 p.59, L3 p.60 | conforme |
| R256 | V | L4 p.4, L4 p.12, L4 p.13 | conforme |
| R258 | V | L3 p.56, L3 p.58, L4 p.5, L4 p.13 | conforme |
| R259 | V | L3 p.56, L4 p.5, L4 p.13 | conforme |
| R260 | V | L3 p.56, L4 p.13 | conforme |
| R261 | V | L3 p.61, L4 p.13 | conforme |
| R263 | V | L3 p.56, L4 p.5 | conforme à L3 p.56 et L4 p.5 ; ATTENTION : la ligne « intersection » de la méthode, venue de L7 p.8 (non relue), est fausse ; erreur de source non corrigée |
| R264 | V | L3 p.56, L4 p.13 | conforme |
| R265 | V | L4 p.13 | conforme |
| R268 | V | L3 p.57 | conforme (système, solution générale et base revérifiés) |
| R272 | V | L3 p.57, L4 p.5, L4 p.13 | conforme |
| R276 | V | L3 p.58, L4 p.5, L4 p.13 | conforme |
| R280 | V | L3 p.58, L3 p.59 | conforme (système et les deux cas t≠4, t=4) |
| R281 | V | L3 p.60 | conforme (énoncés d'exercices comparés un à un) |
| R282 | V | L4 p.5, L4 p.13 | conforme |
| R283 | V | L3 p.66, L4 p.5, L4 p.13 | conforme |
| R284 | V | L4 p.13 | conforme |
| R285 | V | L4 p.5, L4 p.13 | conforme |
| R286 | V | L3 p.66 | conforme |
| R288 | V | L4 p.5, L4 p.13 | conforme |
| R290 | V | L3 p.66 | conforme (relation x1−x2+x3=0 revérifiée) |
| R291 | V | L3 p.60, L3 p.61, L4 p.5, L4 p.14 | conforme |
| R292 | V | L3 p.60, L3 p.61, L4 p.5, L4 p.14 | conforme |
| R293 | V | L3 p.61 | conforme |
| R295 | V | L3 p.60 | conforme |
| R296 | V | L3 p.61 | conforme |
| R298 | V | L3 p.61, L4 p.14 | conforme |
| R299 | V | L3 p.61 | conforme |
| R301 | V | L3 p.61, L3 p.62 | conforme |
| R302 | V | L3 p.61, L4 p.4 | conforme |
| R303 | V | L4 p.4 | conforme |
| R304 | V | L4 p.4 | conforme ; la page relue ne contient qu'une mention (savoir-faire) |
| R306 | V | L4 p.12 | conforme (cas p=n laissé comme dans la source) |
| R307 | V | L4 p.12 | conforme |
| R308 | V | L4 p.15 | conforme |
| R309 | V | L3 p.62, L4 p.5, L4 p.14 | conforme |
| R311 | V | L4 p.5 | conforme ; la page relue ne contient qu'une mention (savoir-faire) |
| R312 | V | L4 p.15 | conforme |
| R316 | V | L3 p.62, L4 p.14 | conforme |
| R317 | V | L3 p.62, L4 p.14 | conforme |
| R318 | V | L3 p.62, L3 p.63, L4 p.5, L4 p.14 | conforme (les deux preuves, indices compris) |
| R319 | V | L3 p.62 | conforme |
| R322 | V | L3 p.62 | conforme |
| R323 | V | L3 p.63 | conforme (énoncés d'exercices comparés un à un) |
| R324 | V | L4 p.5, L4 p.15 | conforme |
| R327 | V | L4 p.15 | conforme |

