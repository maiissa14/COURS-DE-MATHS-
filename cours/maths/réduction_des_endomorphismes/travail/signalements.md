# Signalements : réduction_des_endomorphismes

## Partie I

# Signalements de la partie I

## Contradictions traitées
- C3 (R14) : E_λ(u) défini pour une valeur propre ; remarque mentionnant la définition pour tout λ (L5 p3).
- C4 (R4) : spectre défini pour tout endomorphisme ; remarque « le programme ne le définit qu'en dimension finie ».
- C1 (R32) : écrit avec det(A − XI_n), sans la noter χ.

## Énoncés complétés
- R26 (L1 p7) : ajout « E non réduit à {0} » ; sinon aucun vecteur propre.
- R27, R28 (L1 p7, L6 p4-5, L1 p23) : ajout « F et G non réduits à {0} » (p ≠ 0, id ; s ≠ ±id).
- R28, preuve (L1 p20) : conclusion « λ²x = x, d'où λ² = 1 » non écrite dans la source, ajoutée.
- R41 (L2 p7, L5 p6) : ajout « E de dimension finie » (contexte : L5 « sauf mention contraire, E de dimension finie »).
- R42 (L5 p6, L2 p7) : ajout « dimension finie ».
- R46 (L1 p9) : ajout « spectre fini ».
- R48 (L1 p9, L2 p3) : précision « valeurs propres distinctes ».
- Attendus : symbole perdu à la conversion dans « la démonstration n'est pas exigible pour n … 4 » ; restitué en n ⩾ 4, à vérifier sur le programme.

## Erreurs des sources (recopiées telles quelles dans le cours)
ERREUR | R7 | latex/corps/I.tex | L1 p5 | « tout vecteur de Vect(x) est un vecteur propre » (non recopiée : version de L5 retenue) | tout vecteur non nul de Vect(x) est un vecteur propre | remarque L1 p5 : un vecteur propre n'est pas nul
ERREUR | R13 | latex/preuves/I.tex | L1 p6 | « or u = id_E ∈ L(E) » | or u − λ id_E ∈ L(E) | la ligne précédente écrit Ker(u − λ id_E)
ERREUR | R13 | latex/preuves/I.tex | L1 p6 | « x·(αx+βx') » | λ·(αx+βx') | étape précédente α·λx + β·λx'
ERREUR | R15 | latex/preuves/I.tex | L1 p7 | « E_λ(u) = (0_E) » | E_λ(u) ≠ {0_E} | énoncé de la propriété
ERREUR | R23 | latex/corps/I.tex | L1 p8 | R ∈ M_{n−q,q}(K) et bloc nul O_{n−q} (source : n−k, k) | R ∈ M_{q,n−q}(K), bloc nul de taille (n−q, q) | λI_q est carré d'ordre q
ERREUR | R26 | latex/preuves/I.tex | L1 p19 | « hx = λx » ; « Sp(u) », « u(x) » | κx = λx ; Sp(h), h(x) | l'endomorphisme étudié est h
ERREUR | R27 | latex/preuves/I.tex | L1 p19 | « λx = λx × λx » | λx = λ²x | ligne suivante (λ − λ²)x = 0
ERREUR | R27 | latex/preuves/I.tex | L1 p19 | « ∀x ∈ F, p(x) = λx » ; « Sp(u) » | p(x) = 1x ; Sp(p) | p est la projection sur F
ERREUR | R32 | latex/exemples/I.tex | L5 p8 | « une symétrie, c'est-à-dire f² = −f » | supprimer « une symétrie, c'est-à-dire » | une symétrie vérifie s² = id (L6 p5)
ERREUR | R35 | latex/exemples/I.tex | L1 p20 | « E_λ(∂) = 1 » | dim E_λ(∂) = 1 | E_λ est un espace vectoriel
ERREUR | R35 | latex/exemples/I.tex | L2 p3 | « Ker(φ − λ id_E) » | Ker(∂ − λ id_E) (source : ψ) | φ désigne la dérivation sur R[X] dans l'exemple précédent de L2
ERREUR | R36 | latex/exemples/I.tex | L1 p20-21 | méthode 3 : sous l'hypothèse d ≠ 0, conclusion « λ = 0 et deg Q = 0 » | pour d ≠ 0 il n'y a aucune solution (d a_d = 0 impossible) ; les solutions sont les constantes (d = 0) avec λ = 0 | a_d ≠ 0
ERREUR | R45 | latex/preuves/I.tex | L5 p5 | « famille de n−1 vecteurs » | famille de r−1 vecteurs | la récurrence porte sur r

## Passages et mises en forme
- Aucune ligne écartée. Aucun exercice sans correction dans les lignes de la partie I.
- R10 (L6 p10) : coquille « On établir » écrite « On établit ».
- R36, méthode 2 (L1 p20) : la source ne rédige pas la conclusion du cas d ⩾ 1 ; rien ajouté. Phrase de conclusion reprise de L2 p3.
- R32 et R18 : renvois vers II.B (dont \ref{e:R71}, à vérifier après assemblage).

## Changements de notation
- Rapport d'homothétie κ ; polynômes Q et Q_1 (au lieu de P et Q) ; dérivation ∂ (d, D, φ, ψ) ; fonctions f_λ, variable t, constante γ ; degré d dans R36.
- R9 : application k renommée g, droite D renommée Δ, point P renommé M. R31 : f renommée p. R49 : f renommée u, v_i renommés V_i.
- Matrice par blocs (R23) : R, S ; dimension q.

## Figures
FIGURE FAITE (TikZ) | latex/corps/I.tex | R29 | I.B.4 | juste après le renvoi de preuve de la propriété « Éléments propres d'un projecteur » (R27) | L1 p19 | schéma d'une projection : plan F = Im p, droite G = Ker p, 0_E, x, x_F, x_G

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R24, R25.

## Partie II

# Signalements : partie II

## Contradictions traitées
- C1 (R69, R70, R89, R91, R97) : cours écrit avec det(X I_n - A) (version du programme) ; la convention det(A - X I_n) est mentionnée en II.B.2 avec le lien (-1)^n. Dans les preuves et exemples issus de L4 et L5, « det(A - X I_n) » est écrit en toutes lettres.

## Énoncés complétés
- R53 (L3:p3) : ajout « A dans M_n(K), λ dans Sp(A) » (contexte de la définition 3 de L3).
- R61 (L4:p3, L5:p8) : « D n'a pas d'autre valeur propre » et « e_i base canonique » réunis (L5 exemple 7, L4 exemple 5).
- R62 (L3:p4) : ajout « A dans M_n(K), λ dans K » (contexte).
- R65 (L1:p9) : « E de dimension finie » (titre du paragraphe 1.4 et preuve de L1).
- R75 (L6:p1-2, L4:p5) : « deux à deux distinctes » explicité (L6).
- R88 (L5:p9) : ajout « n non nul » (existence d'un vecteur propre complexe).
- R91 (L4:p7-8, L5:p8, L2:p10) : « comptées avec leur multiplicité, polynôme caractéristique scindé » (L2 p10 : « comptées avec leur multiplicité » ; L4 exemple 12 : factorisation en n facteurs).
- R96 (L3:p4, L1:p17) : « avec leur multiplicité » (remarque L1 p16-17).
- R99 (L5:p12) : « Q non nul » pour la définition de la multiplicité (L5 p13 : « polynôme non nul »).
- R100 (L1:p11, L5:p12-13) : « polynôme non constant », coefficient dominant non nul (L5) ; même condition reportée sur la somme des multiplicités et d'Alembert-Gauss.
- R103, R105, R106, R110 : « E de dimension finie » (chapitre « en dimension finie » des sources) ; R105 : valeurs propres « distinctes » (L1 p11, « p racines distinctes »).
- R107 (L2:p6) : valeurs propres notées λ et son conjugué ; même énoncé.
- R108 (L2:p6) : « F non réduit à 0, E de dimension finie » (preuve par base de F complétée ; chapitre en dimension finie).

## Changements de notation
- Matrice M des sources renommée A (L2, L1 exemples) ; dans R87, M reste la variable de l'application u(M) = TM.
- Colonnes propres X, X_i, Z renommées V, V_i (annoncé dans le cours, II.A.1) ; R88 : parties réelle et imaginaire V', V''.
- Polynômes P renommés Q ; quotient Q_1 ; racine α renommée λ (R99) ; multiplicité d'une racine m(λ) notée m_λ(Q).
- R55 : réel α renommé λ. R58 : vecteur t de L1 renommé x. R78 : vecteur a de L1 supprimé (triplet (x,y,z)).
- Blocs B, C (ou A, B) renommés R, S ; dimension p renommée q ; nombre de valeurs propres p renommé r.
- Tr renommé tr ; i renommé \mathrm{i} ; j (racine cubique de l'unité, R57, R84) conservé. Lettres f, g, h des exemples conservées.

## Choix de rédaction
- R68 placé après R71 (il mentionne les racines de χ_u), sous II.B.3.
- R68 (L1 p12) : parenthèse manquante « λ id - u)(x) » rétablie, comme indiqué dans le tableau.
- R75 : renvoi au résultat R48 de la partie I ; R86 renvoie à la méthode R18 ; R91 renvoie à R146 (partie IV) : références à vérifier à la compilation.
- R97 : forme « première ligne » (R167) et R130 (diagonalisabilité) seulement évoqués par la partie, sans référence numérotée.

## Passages non repris (sans correction dans les sources)
- R79 (L2 p4) : question « Quelle est la matrice de u dans cette base ? » sans réponse, omise.
- R100 (L1 p11) : question « Sur R, que dire de X^2+1, X^2+4X+4, X^4+1, X^4-1 ? » sans réponse, omise.
- R111 (L1 p11, p23) : « déterminer les sous-espaces propres » non corrigé, seule la question des valeurs propres est reprise.
- R73 (L6 p9) : renvoi aux exercices 3.11 à 3.17 de la source, omis.
- R94 (L3 p4) : pictogramme d'avertissement décoratif, rendu par l'encadré « Mise en garde ».

## Figures
Aucune figure à extraire.

## Erreurs et incohérences des sources
ERREUR | R52 | latex/corps/II.tex | L1:p12 | « L'ensemble des vecteurs propres de A associés à λ est appelé sous-espace vectoriel propre » | ajouter la colonne nulle (non repris dans le cours : formulation L6/L3 retenue) | L1 p6 et égalité avec le noyau
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « donc -1 n'est pas valeur propre » | « donc y s'exprime en fonction de z : -1 est bien valeur propre » (supprimer la conclusion) | la suite trouve dim E_{-1}(A) = 1
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « (1I_3 - A)V = 0 » | (-1I_3 - A)V = 0 | la ligne suivante calcule -1I_3 - A
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « A serait (éventuellement) semblable à 4I_3, c'est-à-dire u = 4 id : impossible » (pour exclure 4 triple) | conclure par la trace seule : 7 = 8 + λ donne λ = -1 différent de 4 | l'argument suppose A diagonalisable
ERREUR | R69 | latex/preuves/II.tex | L2:p4 | dernière ligne du déterminant : « a_{n,n-1} » (m_{n,n-1} dans la source) | -a_{n,n-1} | les autres coefficients hors diagonale de XI_n - A sont précédés du signe moins
ERREUR | R69 | latex/preuves/II.tex | L1:p10 | « + somme des (-1)^{i+n} a_{i,n} Δ_{i,n} » | coefficient -a_{i,n} | la dernière colonne de XI_n - A contient -a_{i,n}
ERREUR | R76 | latex/exemples/II.tex | L1:p21 | « Polynôme caractéristique de u » et « χ_u(X) = (X-2)(X-5)(X+1) » | f et χ_f | l'exemple porte sur f
ERREUR | R77 | latex/exemples/II.tex | L1:p21 | « χ_u(X) = (X-1)(X+i)(X-i) » | χ_g | l'exemple porte sur g
ERREUR | R99 | latex/corps/II.tex | L2:p5 | « λ racine d'ordre de multiplicité m si et seulement si » (i) Q = (X-λ)^m Q_1 ; (ii) Q(λ) = ... = Q^{(m-1)}(λ) = 0 | ajouter Q_1(λ) non nul en (i) et Q^{(m)}(λ) non nul en (ii) (sinon : multiplicité au moins m) | définition « plus grand entier » de L5 p12, rappelée juste avant dans le même encadré
ERREUR | R109 | latex/preuves/II.tex | L1:p11 | bloc supérieur gauche « X - λ » dans le déterminant par blocs | (X - λ)I_q | la matrice de u a pour bloc λI_q
ERREUR | R111 | latex/exemples/II.tex | L1:p23 | « m_{-1}(h) = 2, m_1(h) = 1 » | m_1(h) = 2 et m_{-1}(h) = 1 | χ_h = (X-1)^2 (X+1)

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R88, R89.

## Partie III

# Signalements : partie III

## Contradictions traitées
- C1 (signe du polynôme caractéristique) : χ = det(XI_n - A) ; dans les exemples de L4 et L5 (R130, R137, R143, R144, R145) et la preuve de L5 (R124), det(A - XI_n) est écrit en toutes lettres.

## Énoncés complétés
- R112 (L1 p13) : « n ∈ N* » et cadre, repris de L1.
- R116 (L6 p5) : « sur K » avec K = R ou C (L6 p5, L4 p10).
- R121 (L3 p5, L6 p4-5) : spectre, sous-espaces propres et multiplicités de p et s énoncés sous l'hypothèse F et G non réduits à {0} (p différent de 0 et id, s différente de ±id, L6), car E_λ n'est défini que pour une valeur propre.
- R126 (L3 p5) : rédigé avec la contraposée de L2 p8 ; « sur K » précisé.
- R128 (L1 p16, L5 p14) : « sur K » précisé.
- R131 (L1 p15) : ajout « comptées avec multiplicité » (décision du lecteur).
- R132 (L6 p5, L2 p8) : ajout « A ∈ M_n(R) », « sur R » (matrices à coefficients réels dans les sources).
- R134 (L3 p6) : ajout « n ≥ 2 » (décision du lecteur).
- R135 (L3 p6, L2 p10, L6 p14) : preuve généralisée à n quelconque à partir de l'argument écrit pour n = 2.

## Passages incomplets
- L1 p14 (R124) : la réciproque commence par « Supposons que ... » ; identique à la preuve de L2 p8, les deux sont fusionnées en « Première preuve ».

## Exercices sans correction écartés (questions)
- R130 : « trouver une base de vecteurs propres » (L5 p15).
- R140 : diagonalisation effective de A et C (L2 p8).
- R141 : « puis diagonaliser A » (L1 p16, p25).

## Autres
- R136 (L3 p6-7) : justification fournie par la source pour A^k seulement ; aucune preuve pour la transposée et l'inverse.
- R141 (L1 p25) : l'opération de colonnes entre le 2e et le 3e déterminant n'est pas écrite dans la source.
- R115 : marqué (hors programme PTSI et PT).

## Changements de notation
- f → u ; K (rapport), λ → κ ; dim F : m, r → q ; nombre de valeurs propres : p, k → r ; α_i, n_i → q_i ; m(λ), m_λ → m_λ(u).
- Colonnes C_j, X_i et vecteurs X → V_j, V_i, V ; base canonique Y_i → e_i ; matrice M → A (B dans la preuve de R129) ; réflexion r → s ; A^T → A^⊤.

## Figures
Aucune.

## Erreurs repérées
ERREUR | R121 | preuves/III.tex | L1 p23 | « F et G deux sous-espaces vectoriels de G » | « de E » | on a F ⊕ G = E
ERREUR | R121 | preuves/III.tex | L1 p23 | « B_G = (g_{m+1}, ..., g_m) » (recopié avec q) | « (g_{m+1}, ..., g_n) », soit (g_{q+1}, ..., g_n) | dim G = n - m

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R115.

## Partie IV

# Signalements : partie IV

## Contradictions
- C2 (R148, R151) : « triangulaire (supérieure ou inférieure) » retenu ; version à matrice triangulaire supérieure mentionnée, ainsi que la formulation du programme (« triangulaire », sans préciser).

## Énoncés complétés
- R155, L1 p17 : « de dimension finie » ajouté (présent dans L6 p6).
- R146, L1 p17 : ajout « les λ_i étant deux à deux distincts » (écriture de χ_u avec les multiplicités).
- R154, L1 p16, L2 p9 : cadre commun u et A, dimension finie n ≥ 1 (contexte des sources).
- R164 à R170, L2 p11-12 : E de dimension finie n ≥ 1 (L2 p11 : « E désigne toujours un espace de dimension finie n » ; p ∈ N*).
- R165 : « plus petit entier ν tel que u^ν = 0 » explicité.
- R169, L2 p12 : hypothèse « x tel que u^(n-1)(x) ≠ 0 » reprise de la preuve ; « si n ≥ 2 » ajouté à la non-diagonalisabilité (pour n = 1, u = 0 ; la matrice affichée avec des 1 suppose n ≥ 2).

## Passages illisibles
- Aucun.

## Exercices sans correction
- R166 : la question sur l'indice de nilpotence, non corrigée, est écartée (seule l'affirmation est gardée).

## Figures
- Aucune.

## Changements de notation
- p (indice de nilpotence) devient ν ; p (nombre de valeurs propres) devient r ; n_i devient m_λ ; Tr devient tr.
- Colonnes X, X_i, C_i deviennent V, V_i ; matrice M devient A (ou B pour la matrice de u dans la preuve de R154) ; blocs ⋆, M' deviennent R, S ; P', T deviennent P_1, T_1 ; matrice M de R169 devient N.
- Méthode 3.8 et exemple 3.9 de L6 : valeur propre β devient μ ; scalaires a, b deviennent α, β. Coefficients λ_i de la combinaison linéaire (preuve de R168) deviennent α_i.
- R158 : « scindé simple » écrit « scindé à racines simples » ; renvoi au « théorème 3.15 » (à lire proposition 3.15) non repris.

## Remarques
- R159 : « on peut toujours choisir e_2 de sorte que la matrice soit (λ 1 ; 0 λ) » est affirmé sans justification dans L2 p10.

## Erreurs
ERREUR | R154 | preuves/IV.tex | L2 p9 | P_1^{-1} B P_1 (bloc inférieur droit du produit par blocs) | P_1^{-1} S P_1 | T_1 = P_1^{-1} S P_1 à la ligne précédente
ERREUR | R146 | corps/IV.tex | L1 p17 | cas matriciel : « On suppose que χ_u est scindé sur K » | χ_A | l'énoncé porte sur la matrice A et écrit ensuite χ_A(X)
ERREUR | R160 | exemples/IV.tex | L1 p25 | « soit une base de R^3 » | base de R^2 | A est de taille 2
ERREUR | R161 | corps/IV.tex | L2 p11 | racine triple et dim E_λ = 2 : diagonale λ_1, λ_2, λ_2 | λ, λ, λ | « λ est racine triple »
ERREUR | R161 | corps/IV.tex | L2 p11 | cas dim E_λ = 1 « sera abordée en fin de chapitre » | supprimer l'annonce (ou traiter le cas) | aucun passage ne traite ce cas

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R156.

## Partie V

# Signalements, partie V

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R167 | preuves/V.tex | L2:p14 | « λ_1, ..., λ_n ∈ K » | λ_1, ..., λ_ℓ (notation source : λ_p) | la matrice diagonale écrite juste après s'arrête à λ_p (ℓ dans le cours)
ERREUR | R173 | exemples/V.tex | L1:p26 | E_5(A) = Vect(1, -2, 1), et troisième colonne de P égale à (1, -2, 1) | (1, 2, 1) | P est réécrite plus bas avec 2
ERREUR | R173 | exemples/V.tex | L1:p26 | première ligne de 2P^(-1) : (2, -1, 1) | (1, -1, 1) | A^0 doit valoir I_3
ERREUR | R173 | exemples/V.tex | L1:p26 | dernière ligne de PD^k : 5^k, 3^k, 5^k | 3^k, 3^k, 5^k | produit de P par D^k
ERREUR | R173 | exemples/V.tex | L1:p26 | dans A^k : « 2×3 + 5^k » | 3^k + 5^k | k = 0 doit donner I_3, k = 1 doit donner A
ERREUR | R173 | exemples/V.tex | L1:p26 | dans A^k : « -3 + 5^k » | -3^k + 5^k | k = 0 doit donner I_3, k = 1 doit donner A
ERREUR | R175 | exemples/V.tex | L1:p27 | dernière matrice : coefficient (3,3) égal à 0, coefficient (1,3) manquant | 2^k en (3,3) ; k2^(k-1) + k(k-1)/2 · 2^(k-2) en (1,3) | matrice précédente
ERREUR | R176 | preuves/V.tex | L2:p13 | « A admet deux racines simples » | « A admet deux valeurs propres simples » | ce sont les racines de χ_A, pas de A
ERREUR | R176 | corps/V.tex et preuves/V.tex | L2:p13 | cas de la racine double sans condition sur λ | supposer c ≠ 0 (ou λ ≠ 0) | si b = c = 0, λ = 0 est racine double et (α + kβ)·0^k ne permet pas y_1 ≠ 0
ERREUR | R183 | corps/V.tex | L2:p16 | colonne U écrite avec y, y', ..., y^(n-1) | x, x', ..., x^(n-1) | l'équation porte sur x
ERREUR | R184 | preuves/V.tex | L2:p17 | « donc y(t) = (γ_1 t + γ_2) e^(λt) » (source : c_1, c_2) | w_1(t) = (γ_1 t + γ_2) e^(λt) (source : y_1(t)) | système en w_1, w_2 juste au-dessus

## Énoncés complétés

- R171 (L1:p17, L2:p12, L3:p7, L4:p10) : énoncé mixte avec A dans M_n(K), P dans GL_n(K), D = diag(λ_i), k dans N ; déduit des quatre sources.
- R176 (L2:p13, théorème 6.32) : ajout de a, b, c réels, a non nul, suite réelle, définition de l'équation caractéristique aX² + bX + c = 0 ; relation écrite sous la forme a y_(k+2) + b y_(k+1) + c y_k = 0 (forme de la preuve) au lieu de u_(n+2) = a u_(n+1) + b u_n (forme du théorème) pour harmoniser ; « non réelles » ajouté pour les racines complexes (d'après la preuve).
- R177 (L2:p13) : « vérifiant la relation (*) » rattaché au cadre de R176.
- R180 (L2:p15, théorème 6.34) : le théorème écrit A dans M_n(C) et les constantes dans K ; énoncé écrit avec A dans M_n(K) (cadre de la preuve de la source) et constantes dans K. La preuve écrit « C_i ∈ R » : remplacé par K (décision du tableau).
- R183 (L2:p16) : ajout de « à coefficients constants » (titre de la section source).
- R184 (L2:p16-17) : ajout de a, b, c réels (A est réduite dans GL_2(R), solutions réelles) ; énoncé composé à partir des conclusions des trois cas ; « non réelles » repris de la preuve.
- R167 (L2:p14) : énoncé composé à partir du texte suivant le théorème 6.33 ; « dans K » précisé pour les valeurs propres simples.

## Passages illisibles ou incomplets

- R175 (L1:p26) : phrase « N est nilpotente d' » interrompue ; écrit « N est nilpotente ».
- R175 (L1:p26) : la conjecture par récurrence n'est pas achevée dans la source (conservée telle quelle).
- R175 (L1:p26) : la ligne « R = PTP^(-1), R^n = PT^nP^(-1) » est reprise avec la lettre B.

## Changements de notation

- Exposant n des sources (L1) ou p (L2) noté k ; indice de la somme du binôme noté i.
- Suites u_n notées y_k, colonnes X_n notées U_k, ordre p noté ℓ, espace E_p noté S_ℓ, application φ notée Φ.
- Constantes A, B du cas complexe notées α, β ; constantes complexes intermédiaires de la preuve de R176 notées α_0, β_0.
- Systèmes : X, Y, B notés U, W, b ; constantes C_i notées γ_i.
- R184 : variable r de l'équation caractéristique notée X ; α + iβ noté a_1 + i ω ; constantes complexes intermédiaires C_1, C_2, C notées z_1, z_2, z.

## Divers

- Aucune figure à extraire, aucun exercice sans correction dans les lignes de la partie V.
- R177 : la preuve renvoie au théorème R178 (cas ℓ = 2).

## Partie conversion_L1

# Conversion L1 (pages 1-27)

Les 27 pages ont été relues en image (formules abîmées p. 3-18, corrigés manuscrits p. 19-27). Aucune page illisible.

## Figures
- p.1 : page de couverture unie rose avec bande verticale.
- p.19 : schéma de la projection sur F parallèlement à G.

## Incomplets
- p.7 et p.16 : exemples 1.3.4 et 2.2.3 sans corrigé.
- p.23 : exemple 1.4.5, sous-espaces propres non déterminés.
- p.25 : exemple 2.2.2, « puis diagonaliser A » non traité ; exemple 3.2.1, T et P non récapitulés.
- p.26 : exemple 4.1.2, phrase « N est nilpotente d' » interrompue ; méthode par conjecture non terminée.

## Lecture
- p.10 : remarque, fonction polynomiale associée : un tilde possible sur χ n'est pas visible à l'image.
- p.19 : « associé à 1 est F\{0E} » : mot « est » peu net (ressemble à « si »).

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | - | - | L1 p.6 | or u = id_E ∈ L(E) | u − λ id_E ∈ L(E) | ligne précédente Ker(u − λ id_E)
ERREUR | - | - | L1 p.6 | αλx + βλx' = x·(αx+βx') | = λ(αx+βx') | E_λ(u)
ERREUR | - | - | L1 p.7 | ⟺ E_λ(u) = (0_E) | E_λ(u) ≠ {0_E} | énoncé Ker(λid_E − u) ≠ {0_E}
ERREUR | - | - | L1 p.8 | u(x)=λx « ce qu'appartient à » E_λ(u) | u(x)=λx qui appartient à E_λ(u) | phrase incorrecte
ERREUR | - | - | L1 p.8 | O_{n−k}, A ∈ M_{n−k,k}(K) | O_{n−k,k}, A ∈ M_{k,n−k}(K) | p.11 : A ∈ M_{p,n−p}
ERREUR | - | - | L1 p.9 | Alors (x1+…+x_{m+1}) = 0_E | Alors u(x1+…+x_{m+1}) = 0_E | suite « donc u(x1)+… »
ERREUR | - | - | L1 p.10 | + Σ (−1)^{i+n} a_{i,n} Δ_{i,n} | a_{i,n} devrait être −a_{i,n} (à vérifier) | coefficient du déterminant −a_{i,n}
ERREUR | - | - | L1 p.11 | k ∈ ⟦1; , n⟧ | ⟦1; n⟧ | virgule en trop
ERREUR | - | - | L1 p.11 | bloc X − λ | (X − λ)I_p | matrice par blocs λI_p
ERREUR | - | - | L1 p.12 | ∃x, x≠0, λ id_E − u)(x) = 0_E | (λ id_E − u)(x) = 0_E | parenthèse manquante
ERREUR | - | - | L1 p.17 | polynôme caractéristique χ_u (propriété sur la matrice A) | χ_A | ligne suivante χ_A(X)
ERREUR | - | - | L1 p.17 | A de M_p(K), P ∈ GL_p(K), puis P ∈ GL_n(K) dans la preuve (n désigne aussi l'exposant) | GL_p(K) | énoncé
ERREUR | - | - | L1 p.19 | λx = λx × λx | λx = λ × λx | ligne suivante (λ − λ²)x = 0_E
ERREUR | - | - | L1 p.19 | ∀x∈F, p(x)=λx ; p(x)=0x | p(x)=x ; p(x)=0_E | haut de page
ERREUR | - | - | L1 p.19 | Sp(u) pour p et h | Sp(p), Sp(h) | aucun u défini
ERREUR | - | - | L1 p.20 | E_λ(d) = 1 | dim E_λ(d) = 1 | égalité précédente Vect
ERREUR | - | - | L1 p.22 | matrice XI_3 − A avec X=1 : « (I_3−A)Y=0 ou (I_3−A)Y=0 » | répétition à supprimer | même expression deux fois
ERREUR | - | - | L1 p.23 | m_{-1}(h)=2, m_1(h)=1 | m_1(h)=2, m_{-1}(h)=1 | (X−1)²(X+1)
ERREUR | - | - | L1 p.23 | F et G deux sev de G | sev de E | F ⊕ G = E
ERREUR | - | - | L1 p.23 | B_G = (g_{m+1},…,g_m) | (g_{m+1},…,g_n) | dim G = n−m
ERREUR | - | - | L1 p.24 | (1I_3 − A)X = 0 | (−1I_3 − A)X = 0 | AX = −X
ERREUR | - | - | L1 p.24 | donc −1 n'est pas valeur propre | contredit E_{−1}(A) de dimension 1 (probablement « pas valeur propre double ») | lignes suivantes
ERREUR | - | - | L1 p.25 | dvp ℓ2 au-dessus du passage qui modifie les colonnes | opération C2 ← C2 + C3 puis développement selon ℓ2 | déterminant obtenu
ERREUR | - | - | L1 p.25 | base de R^3 | base de R^2 | matrice 2×2
ERREUR | - | - | L1 p.26 | 1C1 − 2C2 + 1C3 = 0, E_5 = Vect(1;−2;1), P avec −2 | 1C1 + 2C2 + 1C3 = 0, vecteur (1;2;1) | 5I_3 − A ; le produit PD^n utilise +2
ERREUR | - | - | L1 p.26 | troisième ligne de PD^n : 5^n 3^n 5^n | 3^n 3^n 5^n | P × D^n
ERREUR | - | - | L1 p.26 | 2×3+5^n et −3+5^n | 2×3^n+5^n et −3^n+5^n | autres coefficients
ERREUR | - | - | L1 p.27 | dernière matrice : (1,3) vide, (3,3)=0 | (1,3)=n2^{n−1}+n(n−1)/2·2^{n−2}, (3,3)=2^n | matrice précédente

## Partie conversion_L2

# Signalements de conversion — L2 (réduction des endomorphismes et matrices 2.pdf)

Pages illisibles : aucune. Format : ERREUR | Rn | fichier .tex | source+page | texte actuel | correction proposée | indice. Les textes sont recopiés tels quels dans L2.md.

## Figures
- L2 p.1 : [FIGURE p.1 : portrait photographique de Camille Jordan]

## Erreurs et incohérences de la source
ERREUR | — | — | L2 p.3 | E_λ(ψ) = Ker(φ − λid_E) | Ker(ψ − λid_E) | l'exemple 2 porte sur ψ (φ est l'exemple 1)
ERREUR | — | — | L2 p.4 | dernière ligne du déterminant : m_{n,n−1} | −m_{n,n−1} | tous les autres coefficients hors diagonale portent le signe −
ERREUR | — | — | L2 p.6 | et donc χ_M = … | χ_u = … | M n'est pas défini ; la suite écrit χ_u
ERREUR | — | — | L2 p.9 | bloc P'^{−1} M P' | P'^{−1} M' P' | T = P'^{−1}M'P' deux lignes plus haut
ERREUR | — | — | L2 p.11 | cas « λ racine triple », dim E_λ = 2 : diagonale λ1, λ2, λ2 | λ, λ, λ | la valeur propre est unique et triple
ERREUR | — | — | L2 p.11 | u^k = 0 … le plus petit de ces entiers p | … de ces entiers k (nommé p) | variable introduite : k
ERREUR | — | — | L2 p.13 | Théorème 6.32 : « l'équation » sans la définir | préciser l'équation caractéristique r² = ar + b | énoncé incomplet ; a, b y changent de sens par rapport à au_{n+2}+bu_{n+1}+cu_n = 0
ERREUR | — | — | L2 p.14 | λ1, …, λn ∈ K | λ1, …, λp | A est de taille p et la matrice diagonale va jusqu'à λ_p
ERREUR | — | — | L2 p.15 | C_i ∈ R (calcul) puis C_i ∈ K (Théorème 6.34 avec A ∈ M_n(C)) | C_i ∈ K (ou C dans le théorème) | A ∈ M_n(K) puis M_n(C)
ERREUR | — | — | L2 p.16 | X = (y, y', …, y^{(n−1)}) | (x, x', …, x^{(n−1)}) | l'équation porte sur x
ERREUR | — | — | L2 p.17 | donc y(t) = (c1 t + c2)e^{λt} | y_1(t) = … | équation résolue : y_1

## Partie conversion_L3

# Signalements de conversion L3

- Figure p.4 : pictogramme d’avertissement (triangle « ! ») devant la mise en garde sur les matrices semblables (seule figure du PDF).
- Aucune page illisible.

## Partie conversion_L4

# Signalements de conversion : L4 (réduction des endomorphismes et matrices 4, p. 1-13)

- Figures : aucune (les chevrons en marge des « Mini-exercices » sont un simple décor).
- Passages illisibles : aucun.
- Pages relues en image : 1-13 (matrices abîmées à l'extraction).

## Partie conversion_L5

# Signalements de conversion L5 (18 pages)

- Figures : aucune (pages 1-18 vues en image ou en planche).
- Pages illisibles : aucune.

ERREUR | — | — | L5 p.5 | « On applique l'hypothèse de récurrence à la famille de n − 1 vecteurs » | « famille de r − 1 vecteurs » | la récurrence porte sur r (p.4) et la famille citée va de v1 à v(r−1)
ERREUR | — | — | L5 p.8 | Exemple 8 : « une symétrie, c'est-à-dire un endomorphisme qui vérifie f² = −f » | ne pas appeler f « symétrie » (une symétrie vérifie f² = id ; ici −f est un projecteur) | p.11-12 : la réflexion (symétrie) a pour valeurs propres 1 et −1, pas 0 et −1

## Partie conversion_L6

# Signalements de conversion L6

- PDF entièrement scanné (15 pages sur 15 sans texte, pas d'OCR) : toutes les pages transcrites d'après l'image.
- Pages illisibles : aucune.
- Figures : aucune.
- En-têtes, pieds de page (folios 87 à 101) et mention verticale « Méthodes » en marge non recopiés.

ERREUR | R1 | (à placer) | L6 p.10 | « On établir ensuite que les vecteurs x et u(x) sont colinéaires » | « On établit ensuite » | autres puces des méthodes au présent (« On commence », « On établit »)

## Partie lecteur

## Exercices sans correction écartés
- L1 p7 : exemple 1.3.4, éléments propres de P ↦ XP' (même sujet : L3 p2, exercice 2).
- L1 p11 : rappels, X²+1, X²+4X+4, X⁴+1, X⁴-1 scindés sur R ?
- L1 p11, 23 : exemple 1.4.5, sous-espaces propres de h (seules les valeurs propres sont corrigées, gardées en R111).
- L1 p16, 25 : exemple 2.2.2, diagonalisation effective (seule la diagonalisabilité est corrigée, gardée en R141).
- L1 p16 : exemple 2.2.3, valeurs propres « de tête » d'une matrice 3x3.
- L2 p4 : matrice de u dans la base de vecteurs propres (question en fin d'exemple).
- L2 p5 : exercice 2, sommes des colonnes toutes égales à α.
- L2 p6 : exercice 3, polynômes caractéristiques de 2A, de l'inverse, de la comatrice.
- L2 p8 : diagonalisation effective des matrices A et C (conclusions gardées en R140) ; exercice 4, projecteur spectral ; exercice 5, spectre d'une matrice compagnon.
- L2 p11 : exercice 6, réduire une matrice 3x3 ; indice de nilpotence de la matrice donnée en exemple.
- L2 p12 : exercice 7, trigonaliser une matrice 3x3.
- L2 p15 : exercice 8, deux systèmes différentiels.
- L2 p16 : exercice 9, solutions bornées.
- L3 p1 : exercice 1, valeurs propres de f² et relation f² = 3f - 2 id.
- L3 p4 : exercice 4, question 3 (suites) ; exercice 5, deux matrices semblables.
- L3 p5 : exercice 6, endomorphisme M ↦ tr(M)A - tr(A)M.
- L3 p6 : exercice 7, matrices A et B ; exercice 8, matrices J et K.
- L3 p8 : exercice 9, nilpotent, trace et déterminant (la valeur propre 0 est traitée en R170) ; exercice 10, quatre matrices à trigonaliser.
- L4 p4-5, p10, p13 : mini-exercices (13 au total ; le n° 4 de la p4, nombre de valeurs propres, est couvert par R75).
- L5 p6, p10, p18 : mini-exercices (13 au total ; couverts par le cours : p10 n° 1 par R96, p18 n° 1 en partie par R110, p18 n° 4 par R108).
- L5 p15 : base de vecteurs propres de la matrice de permutation circulaire.

Exercices couverts par une autre source, donc gardés : L2 p2 exercice 1 (R26 à R28) ; L3 p2 exercice 3 (R35) ; L3 p4 exercice 4, questions 1 et 2 (R79) ; L3 p6 exercice 8, matrices N et M (R119, R140).

## Passages incomplets dans les sources
- L1 p26 : fin de phrase manquante, « N est nilpotente d' » (R175) ; conjecture par récurrence non achevée.
- L2 p11 : trigonalisation en dimension 3, cas dim E_λ = 1, annoncé pour la fin du chapitre mais jamais traité (R161).

## Figure à extraire
- L1 p19 : projection sur F parallèlement à G (R29, point I.B.4).

