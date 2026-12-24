# Signalements : réduction_endomorphismes

## Partie I

# Signalements : partie I

## Erreurs des sources (recopiées telles quelles)

ERREUR | R10 | exemples/I.tex | L1 p.4 | « La matrice de f dans cette base » | « La matrice de r_θ dans cette base » | l'endomorphisme de l'exemple est nommé r_θ ; aucun f n'y est défini

## Contradictions et différences de forme

- R1 (L7 p.5) : pour deux sous-espaces, la somme directe est définie par F_1 ∩ F_2 = {0_E} ; pour r sous-espaces, par l'unicité de la décomposition du vecteur nul (version du programme). Les deux formulations sont gardées ; la source n'énonce pas leur équivalence pour r = 2.
- R3 (L4 p.7) : L4 prend l'unicité de la décomposition de tout vecteur de E comme définition de la somme directe égale à E ; chez L7 c'est une conséquence. Énoncé en proposition (version L7).

## Énoncés complétés

- R4 (L4 p.7) : ajout « E de dimension finie » et « B_i base de F_i » quelconque. Justification : bases des F_i, contexte de L4 (dimension finie).
- R5 (L7 p.6, L4 p.7) : ajout « E de dimension finie ». Justification : l'énoncé porte sur des dimensions.
- R6 (L7 p.6) : ajout « E de dimension finie » (décision du tableau) et nom « base adaptée » (ligne du tableau).
- R7 (L7 p.6) : ajout « E de dimension finie » ; sens direct de R5, énoncé seul, avec le cas E = F_1 ⊕ … ⊕ F_r.
- R9 (L1 p.5) : ajout « F ≠ {0_E} » (decisions.md, §5) et nom « endomorphisme induit » (programme).
- R12 (L1 p.4) : ajout « E de dimension finie n », « u » et « base B adaptée à la décomposition », p = dim F_1. Justification : contexte « Effet sur les matrices » qui précède la remarque.

## Notations

- f → u, g → v ; f_|F → u_F (annoncé dans le cours).
- R1, R3 à R7 : E_i → F_i, v_i → x_i ; R2 : (v_1,…,v_n) → (e_1,…,e_n).
- R10 : base canonique (e_1,e_2,e_3) → (ε_1,ε_2,ε_3) (notations.md). Le nom r_θ de la rotation est conservé.
- R11, R12 : bloc D → C et coefficients d_{i,j} → c_{i,j}, D étant réservée à la matrice diagonale semblable à A. À harmoniser avec la partie III si elle reprend ces blocs.
- R11, R12 : p = dim F (puis dim F_1), lettre locale à I.B.2.

## Autres

- R10 : la phrase « La matrice de cet exemple a une structure particulière. Voyons pourquoi. » est reformulée en renvoi vers I.B.2 (« diagonale par blocs, F_1 et F_2 étant stables »), d'après la remarque de L1 p.4.
- R8 (L1 p.3) : l'exemple « les sous-espaces propres sont stables » n'est pas repris en I.B.1 (notion définie en partie II) ; vérifier qu'il figure en II.B.3.
- L4 p.1 : la figure (portrait de Camille Jordan) et l'introduction ne relèvent d'aucune ligne de la partie I ; non traitées ici.
- R3 à R5 et R7 : aucune preuve dans les sources. Aucune méthode, aucun exercice sans correction, aucune figure à extraire pour la partie I.
- attendus.tex : signes mal extraits rétablis (λ, χ, ∈, ↦, −) ; « pour n 4 » rétabli en « n ⩾ 4 » (signe perdu à l'extraction, à vérifier sur le PDF du programme).

## Partie II

# Signalements : partie II

## Contradictions traitées
- C3 (R27, sous-espace propre) : réservé aux valeurs propres ; la version « tout scalaire λ » (L7 p.3) est signalée en remarque ; programme silencieux.
- C4 (R17, spectre) : définition en dimension quelconque ; la remarque indique que le programme PT se limite à la dimension finie.
- C5 (R45, R47) : énoncé avec F et G non nuls (version L8 p.4-5) ; cas exclus signalés en remarque ; programme silencieux.
- C1 (R62) : L7 p.8 appelle χ_D le déterminant det(D − X I_n) ; calcul gardé, puis χ_D = (−1)^n det(D − X I_n).

## Énoncés complétés ou précisés
- R21, L4 p.5 : « A matrice de u à coefficients dans K » ; l'inclusion s'entend pour A (le passage de K à K' n'a de sens que pour une matrice).
- R30, L3 p.7, L7 p.3, L8 p.3 : dim E_λ(u) ≥ 1 sous l'hypothèse « E_λ(u) de dimension finie », sinon E_λ(u) ≠ {0_E}.
- R44, L3 p.7, L5 p.5 : hypothèse E ≠ {0_E} (un vecteur propre est non nul) ; polynôme caractéristique et diagonalisation en dimension finie (à rappeler en IV.C.1).
- R45, R47, L5 p.5, L7 p.11, L8 p.4-5 : matrice, polynôme caractéristique, multiplicités et diagonalisabilité écrits sous l'hypothèse « E de dimension finie n ». Ils peuvent faire doublon avec IV.C.1 : à vérifier.
- R56, L5 p.3 : λ ∈ Sp(A), comme dans L5.
- R28 : premier point énoncé pour tout λ ∈ K avec la notation Ker (convention C3).

## Complément L9 (R252 à R273)
- C7 (R253, spectre en dimension infinie) : définition de R17 gardée ; la version « valeurs spectrales » (L9 p.5) est en mise en garde.
- C3 (R257, L9 p.2) : E_λ écrit Ker(…) car le scalaire est quelconque.
- C5 (R264, R265) : hypothèses p ≠ 0, p ≠ id_E, s ≠ ±id_E écrites comme dans L9.
- R262, L9 p.4 : ajout F ≠ {0_E} (cf. R9) ; l'égalité des sous-espaces propres est écrite « pour une telle valeur propre ». Pas de preuve (« immédiat par définition »).
- R267, L9 p.4 : nombre de valeurs propres noté r (p dans L9).
- R268, L9 p.8 : « K' sous-corps de K » ; la preuve donnée par la source ne porte que sur R et C.
- R269, L9 p.8 : ajout « λ valeur propre réelle de A » ; E_λ^(R) et E_λ^(C) définis par leurs équations.
- R261 : la preuve cite \ref{e:R13} (partie I) : vérifier que R13 porte bien cette étiquette.
- R263 : sans preuve dans les sources.
- R265 : argument différent de la preuve existante de R47 (s = 2p − id), donc ajouté comme deuxième preuve ; R264 ajouté comme troisième preuve de R45.
- R258, changement de notation : T → τ (décalage), suites (u_n), (v_n) → (w_n) ; colonnes X → Y (R254, R270, R273).

## Variantes non reprises
- R50 : L4 p.3 (récurrence sur p, initialisation p = 1 et p = 2) et L7 p.4-5 (même récurrence, initialisation r = 1, hypothèse appliquée aux vecteurs (λ_i − λ_r)v_i) ; seule la preuve de L3 p.9 est reprise.
- R41 : la preuve d'une ligne de L1 p.3 est identique au point (i) de L3 et n'est pas répétée.

## Changements de notation
- f, d, D, ψ, ϕ → u, ou φ pour la dérivation ; g, k (seconde transformation de L6) → v ; h de rapport 2 → h_2 ; homothétie de rapport k → h_λ, sa valeur propre quelconque notée μ.
- X, X_i → Y, Y_i ; e_i (base canonique de R^n) → ε_i ; v_i (vecteurs propres de L7) → x_i ; t (L3 p.12) → x ; α (nombre d'or, R59) → λ ; r (réflexion, L7 p.11) → s, et « réflexion » → « symétrie ».
- m, p (nombre de valeurs propres dans la récurrence) → r ; degré d'un polynôme dans R24 → d ; points P et droite D de R15 : reformulés sans lettre.
- II.B : annonce que P, Q sont des polynômes (vecteurs de l'espace).

## Coquilles et divers
- R38, L8 p.10 : « On établir » écrit « On établit ».
- R36 : la troisième possibilité renvoie à \ref{e:R82} (partie III) : vérifier que R82 porte bien cette étiquette.
- R53 : la deuxième preuve et R62 utilisent le polynôme caractéristique, défini en partie III.
- R57 : les sources ne prouvent que le lien avec l'endomorphisme canoniquement associé ; la preuve en annexe ne porte que sur ce point.
- Exercices sans correction dans les lignes de la partie II : aucun.

## Figures
FIGURE | corps/II.tex | R46 | II.B.4 | après la remarque qui suit la propriété « Projecteur » (R45), avant le renvoi à l'exemple R23 | L3 p.19 | Projection sur F parallèlement à G : composantes x_F et x_G de x

## Erreurs et incohérences
ERREUR | R20 | corps/II.tex | L3 p.5 | « tout vecteur de Vect(x) est un vecteur propre de u » (non repris, version L7 retenue) | tout vecteur non nul de Vect(x) | même page : un vecteur propre ne peut pas être nul
ERREUR | R28 | preuves/II.tex | L3 p.6 | « or u = id_E ∈ L(E) » (première preuve) | « or u − λ id_E ∈ L(E) » | la ligne précédente écrit Ker(u − λ id_E)
ERREUR | R28 | preuves/II.tex | L3 p.6 | « = x·(αx + βx') » (deuxième preuve) | « = λ·(αx + βx') » | ligne précédente : α·λx + β·λx'
ERREUR | R26 | exemples/II.tex | L3 p.20 | « E_λ(φ) = 1 » | « dim E_λ(φ) = 1 » | E_λ(d) = Vect(t ↦ e^(λt)) juste avant
ERREUR | R26 | exemples/II.tex | L4 p.3 | « E_λ(ψ) = Ker(ϕ − λ id_E) » (ϕ est la dérivation sur R[X]) | Ker(ψ − λ id_E) ; rien à modifier dans le .tex, les deux dérivations se notant φ | exemple 2 de L4 porte sur ψ
ERREUR | R32 | preuves/II.tex | L3 p.7 | « ⟺ E_λ(u) = (0_E) » (première preuve) | « ⟺ E_λ(u) ≠ {0_E} » | l'énoncé démontré est Ker(λ id_E − u) ≠ {0_E}
ERREUR | R43 | corps/II.tex | L3 p.8 | bloc nul O_{n−k} et A ∈ M_{n−k,k}(K) | bloc nul O_{n−k,k} et A ∈ M_{k,n−k}(K) | bloc λI_k de taille k et B de taille n−k ; L3 p.11 écrit A ∈ M_{p,n−p}(K)
ERREUR | R44 | preuves/II.tex | L3 p.19 | « Sp(u) ⊂ {λ} » | « Sp(h_λ) ⊂ {λ} » | l'exemple porte sur l'homothétie h
ERREUR | R45 | preuves/II.tex | L3 p.19 | « Sp(u) = {0;1} » et « Sp(u) ⊂ {0;1} » | Sp(p) | la conclusion écrit Sp(p)
ERREUR | R45 | preuves/II.tex | L3 p.19 | « λx = λx × λx » | « λx = λ × λx » | ligne suivante : (λ − λ²)x = 0_E
ERREUR | R45 | preuves/II.tex | L3 p.19 | « ∀x ∈ F, p(x) = λx » | « ∀x ∈ F, p(x) = x » | même page : ∀x ∈ F, p(x) = x
ERREUR | R47 | preuves/II.tex | L3 p.20 | preuve arrêtée à « x = λλx », sans conclusion sur λ | ajouter « donc (λ² − 1)x = 0_E avec x ≠ 0_E, donc λ = ±1 et Sp(s) ⊂ {−1;1} » | la conclusion écrit Sp(s) = {−1;1}
ERREUR | R50 | preuves/II.tex | L7 p.5 | « famille de n − 1 vecteurs » (preuve non reprise) | r − 1 vecteurs | la récurrence porte sur r
ERREUR | R23 | exemples/II.tex | L7 p.4 | « nous avions un seul vecteur propre e_n » | « nous avions trouvé un vecteur propre e_n » | tout multiple non nul de e_n est aussi propre (L7 p.1)
ERREUR | R55 | corps/II.tex | L3 p.12 | « l'ensemble des vecteurs propres de A associés à λ est appelé sous-espace propre » | ajouter « réuni au vecteur nul » | la formule « Autrement dit » qui suit contient le vecteur nul

## Partie III

# Signalements — partie III

46 lignes traitées : R37, R48, R66 à R98, R100 à R110.

## Contradictions
- C1 (R68, R72, R94 et calculs de L6, L7) : χ_A = det(XI_n − A) partout ; les deux versions et la relation (−1)^n sont écrites à R68, rappel à R72 et R94 ; les calculs de det(A − XI_n) sont gardés puis convertis.

## Énoncés complétés ou précisés
- R68 (L4:p4, L5:p2) : ajout « fonction définie sur K » ; justification : énoncé sur la fonction x ↦ det(xI_n − A).
- R90 (L6:p7, L5:p4) : la preuve ne traite que le cas triangulaire supérieur ; énoncé laissé pour « triangulaire » comme L5.
- R91 (L3, L5:p3, L6) : ajout E ≠ {0_E} (décision §5).
- R93 (L4:p6) : « deux valeurs propres conjuguées » écrites λ et son conjugué, avec m_λ(A) = m de son conjugué ; sans preuve.
- R97 (L6:p7-8, L7:p8) : ajout « comptées avec multiplicité » (justification : preuve par le polynôme caractéristique).
- R98 (L6:p8-9) : ajout n ≥ 1 (récurrence de la preuve) ; « n'importe quel polynôme » précisé en « polynôme unitaire » (hypothèse de la proposition 5).
- R100 (L4:p5, L7:p12) : ajout P non nul, Q(λ) ≠ 0 dans (i) et P^(m)(λ) ≠ 0 dans (ii) (décision §5 ; Q(λ) ≠ 0 figure en L5:p3, la maximalité en L7:p12).
- R102 (L3:p11, L7:p12-13) : ajout P non constant et coefficient dominant non nul (décision §5) ; critère de scindage énoncé pour P non constant (L7 : « non nul ») ; d'Alembert-Gauss pour les polynômes non constants.
- R107 (L1:p5, L4:p6) : ajout F ≠ {0_E} (décision §5).

## Erreurs et incohérences des sources
ERREUR | R48 | exemples/III.tex | L7:p8 | « une symétrie, c'est-à-dire un endomorphisme qui vérifie f² = −f » | supprimer le mot « symétrie » (« Soit u un endomorphisme tel que u² = −u ») | une symétrie vérifie s² = id
ERREUR | R66 | corps/III.tex | L3:p12 | « λ id_E − u)(x) = 0_E » | « (λ id_E − u)(x) = 0_E » | parenthèse ouvrante manquante
ERREUR | R69 | preuves/III.tex | L4:p4 | coefficient « m_{n,n−1} » (ici a_{n,n−1}) sans signe moins dans le déterminant | −a_{n,n−1} | les autres coefficients hors diagonale sont précédés du signe moins
ERREUR | R95 | preuves/III.tex | L4:p5 | « χ_u = det(XI_n − M) » (première preuve, repris dans les quatre puces) | χ_A | l'énoncé porte sur la matrice M (renommée A)
ERREUR | R96 | preuves/III.tex | L3:p10 | « + Σ (−1)^{i+n} a_{i,n} Δ_{i,n} » (deuxième preuve) | « − Σ (−1)^{i+n} a_{i,n} Δ_{i,n} » | le coefficient de la colonne n est −a_{i,n} (repéré à la rédaction, à vérifier)
ERREUR | R78 | exemples/III.tex | L3:p21 | « χ_u(X) » pour l'endomorphisme f | sans objet : f est renommé u, l'écriture χ_u est cohérente | définition de f
ERREUR | R79 | exemples/III.tex | L3:p21 | « χ_u(X) » pour l'endomorphisme g | sans objet : g est renommé u | définition de g
ERREUR | R100 | corps/III.tex | L4:p5 | caractérisation de l'ordre p sans Q(α) ≠ 0 ni P^(p)(α) ≠ 0 | déjà complétée dans le cours (décision §5, voir « Énoncés complétés ») | L7:p12 (plus grand entier m), L5:p3 (Q(λ) ≠ 0)
ERREUR | R104 | corps/III.tex | L3:p11 | « k ∈ ⟦1;,n⟧ » | ⟦1, n⟧ ; non reproduite : formule reprise de L8:p3 (énoncé mixte) | L8:p3
ERREUR | R108 | preuves/III.tex | L3:p11 | bloc « X − λ » dans le déterminant par blocs (première preuve) | (X − λ)I_p | bloc de taille p × p, et le résultat (X − λ)^p
ERREUR | R108 | preuves/III.tex | L3:p11 | « par rapport aux P premières colonnes » | « aux p premières colonnes » | p = dim E_λ(u)
ERREUR | R110 | exemples/III.tex | L3:p23 | « m_{−1}(h) = 2, m_1(h) = 1 » | m_1 = 2, m_{−1} = 1 | χ = (X−1)²(X+1) obtenu juste avant

## Questions sans correction écartées (aucune ligne entière écartée)
- R81 (L4:p4) : « Quelle est la matrice de u dans cette base ? » (D non écrite dans les sources).
- R110 (L3:p11) : détermination des sous-espaces propres (non corrigée).
- R102 (L3:p11) : « Sur R, que dire de X²+1, X²+4X+4, X⁴+1, X⁴−1 ? » (sans réponse).
- R76 (L8:p9) : « Mise en œuvre : exercices 3.11 à 3.17 » non reprise (renvoi à des exercices).

## Remarques des pages sources sans ligne dans la partie III (à vérifier : autre partie ou oubli)
- L4:p5 : Sp_K(u) ⊂ Sp_K'(u) pour K ⊂ K'.
- L6:p9, exemple 13 : matrice de permutation circulaire, χ = X^n − 1, racines n-ièmes de l'unité.
- L7:p8, exemple 7 : polynôme caractéristique d'une matrice diagonale.

## Passages illisibles
- Aucun. R85 : le calcul intermédiaire est remplacé par « ⋯ » dans la source (L6:p6), gardé tel quel.

## Changements de notation
- f, g, h (L3, L7) renommés u (R48, R78, R79, R110) ; M (L4, L3) renommée A ; vecteur v (L7) renommé x ; α (L3, L4) renommé λ ; base canonique notée ε_i.
- R67 : colonnes X, Y renommées Y_1, Y_2 (Z = Y_1 + iY_2) ; R77 : colonnes X_1, X_2 renommées Y_1, Y_2.
- R77 : les vecteurs de M_2(R) restent notés M, base canonique E_11… (annoncé dans l'exemple).
- R80 : le vecteur a (L3) est écrit directement (x, y, z).
- III.C.2 et III.D.1 : P polynôme (annoncé) ; III.D.1 : d = degré de P, multiplicité m_λ (L4 : p, L7 : m(λ)).
- R107, R108 : p = dim F, resp. dim E_λ(u) ; blocs B, C.

## Figures
- Aucune.

## Renvois entre parties
- R97 : la version scindée (R157) est seulement annoncée « en partie V », sans \ref.

## Complément (relance R274 à R300 : 27 lignes traitées)

### Énoncés complétés ou précisés
- R278 (L9:p11) : énoncé tiré de l'exemple 14, mis en proposition.
- R281 (L9:p11) : précisé « blocs diagonaux carrés » ; seule la preuve à deux blocs figure dans la source (généralisation sans preuve).
- R285 (L9:p14) : énoncé tiré de l'exemple 19, mis en propriété (dim E = n).
- R297 (L9:p15) : ajout F ≠ {0_E} (décision) et dimension finie (cadre de la source).
- R299 (L9:p16) : ajout q ∈ ⟦0, n⟧ (l'exposant n − q doit être un entier naturel) et dim E = n finie.
- R300 (L9:p16) : ajout n ≥ 2 (exposant n − 2).
- R288 (L9:p13-14) : preuve de R92 (la source n'invoque que le théorème des valeurs intermédiaires).

### Preuve commune
- R277 : même argument que la preuve déjà rédigée de R73 ; balise ajoutée à côté, pas de répétition.
- R291 : argument différent de R98 (opération sur les lignes), rédigé en deuxième preuve.

### Changements de notation
- R291, R292 : polynôme X^n − a_{n−1}X^{n−1} − … − a_0 de L9 réécrit avec la convention de R98 (c_i = −a_i) ; matrice de R292 notée A^⊤ ; colonne X renommée Y (composantes y_i).
- R294 : p renommé r, m(λ_i) noté m_i. R298 : E_i, u_i, p renommés F_i, u_{F_i}, r. R299 : r renommé q. R300 : e_i renommés ε_i, e_0 renommé x_0.

### Erreurs et incohérences des sources (complément)
ERREUR | R291 | preuves/III.tex | L9:p12 | « α = … + a_2 λ^{n−2} + a_{n−1} λ^{n−1} − λ^n » (reproduit avec c_2) | a_{n−2} λ^{n−2} (c_{n−2}) | termes a_0 + a_1 λ + … et dernière colonne a_{n−2}
ERREUR | R293 | preuves/III.tex | L9:p6 | la matrice affichée est notée « A » (reproduit avec A^⊤) | A − λI_n (ici A^⊤ − λI_n) | la phrase qui précède annonce la forme de A − λI_n


## Partie IV

# Signalements : partie IV

## Contradictions traitées
- C1 (R99, R121, R128, R145, R146) : les calculs de L6 et L7 en det(A − XI_n) sont gardés ainsi, puis χ_A = (−1)^n det(A − XI_n). Sources : L6 p.9 et p.12-13, L7 p.15-18.
- C5 (R131, R132) : énoncés avec F ≠ {0_E} et G ≠ {0_E}. Cas exclus (p = 0 ou id_E, s = ± id_E : homothéties à une seule valeur propre) signalés en remarque dans le cours.

## Énoncés complétés
- R127 (L3 p.15) : « comptées avec multiplicité » ajouté (décision du lecteur ; preuve par le polynôme caractéristique).
- R134 (L5 p.6) : A ∈ M_n(K) précisé (rang, trace et multiplicité n−1 supposent A carrée de taille n).
- R135, R136 (L5 p.6) : « Soit A ∈ M_n(K) » ajouté (contexte de la définition 5 de L5).
- R137 (L8 p.5, L4 p.8) : « sur R » précisé (matrice réelle, matrice de passage orthogonale selon L4).
- R115 (L3 p.15, L5 p.6, L8 p.5) : hypothèse P ∈ GL_n(K) et notation de D explicitées.
- R121 (L3 p.14) : dans la deuxième preuve (L7 p.17-18), la matrice A de u dans une base est nommée pour écrire det(A − XI_n).
- R131 : « rang de p » indiqué à côté de m_1 = dim F (décision du lecteur).
- R131, R132, deuxièmes preuves (L7 p.11) : décomposition x = y + z réécrite pour ces preuves ; « x non nuls » précisé pour les vecteurs propres.

## Choix de rédaction
- R119 : preuves L3 puis L7 ; la preuve voisine de L4 p.7 n'est pas reprise (décision du lecteur).
- R121, première preuve : sens direct de L3 p.14, réciproque de L4 p.8.
- R133 : la preuve donnée est celle de L3 p.23.
- R114 : les preuves renvoient au résultat « u diagonalisable ssi A diagonalisable » (L7 p.10-11).
- R140 : l'étape sur les puissances (L5 p.7, point 5) est gardée à la fin de la méthode.

## Passages incomplets
- R121 : L3 p.14, réciproque commencée par « Supposons que ... » (hypothèse non écrite) ; la réciproque de L4 p.8 est utilisée.

## Exercices ou questions sans correction écartés
- R129 (L4 p.8) : « Si oui, les diagonaliser » non corrigé, question écartée.
- R143 (L3 p.16 et p.25) : « Puis diagonaliser A » non corrigé, question écartée.
- R99 (L7 p.15) : « Trouver une base de vecteurs propres » non corrigé, question écartée.

## Figures à extraire
Aucune.

## Changements de notation
- Colonnes : X_i, X, C_j (L3, L5, L6, L7, L8) notées Y_i, Y, Y_j.
- Base canonique : Y_i (L6, L7) notée ε_i.
- Endomorphisme : f notée u ; vecteurs v_i notés e_i.
- Nombre de valeurs propres distinctes : p, k notés r.
- Dimension de F : r (L5), m (L3) notés dim F ; homothétie h de rapport k notée h_λ ; « réflexion » r (L7) notée symétrie s.
- R117 : matrice M notée A.
- R121, deuxième preuve : n_i (nombre d'occurrences de λ_i sur la diagonale) noté α_i, pour ne pas le confondre d'avance avec m_{λ_i}.

## Erreurs et incohérences
ERREUR | R131 | preuves/IV.tex | L3 p.23 | « F et G deux sous-espaces vectoriels de G » | « de E » | F ⊕ G = E sur la même ligne
ERREUR | R131 | preuves/IV.tex | L3 p.23 | B_G = (g_{m+1}, …, g_m) (recopié avec m = dim F) | B_G = (g_{m+1}, …, g_n) | dim G = n − m
ERREUR | R131 | preuves/IV.tex | L3 p.23 | x_G ∈ F | x_G ∈ G | p projecteur sur F parallèlement à G
ERREUR | R143 | exemples/IV.tex | L3 p.25 | passage au troisième déterminant sans opération indiquée | ajouter C_2 ← C_2 + C_3 | la deuxième colonne devient (−2, 0, X)
ERREUR | R114 | preuves/IV.tex | L7 p.11 | la réciproque ne traite que l'endomorphisme canoniquement associé à A | pour u de matrice A dans une base B, prendre pour Y_i les coordonnées dans B des vecteurs propres | l'énoncé (L7 p.10) porte sur toute base B

## Relance R301 à R317 (compléments L9 et L10)
- R302 (L9 p.21) : énoncé complété (E de dimension finie, sous-espaces stables F_i, somme non nécessairement directe), d'après la remarque et l'exemple 31 ; sous-espaces notés F_1, …, F_r (source : E_1, …, E_p).
- R303 (L9 p.21) : f notée u, matrice variable M, hyperplan H noté F, droite D notée G.
- R304 (L9 p.22 et p.33) : ajoutée comme « Troisième preuve » du théorème R121 (argument différent des deux premières) ; le principe de démonstration de la source n'est pas répété.
- R307 (L9 p.20-21) : k annoncé comme paramètre complexe ; base canonique notée ε_i ; matrice par blocs laissée sans nom (M dans la source).
- R309 (L9 p.33) : seule la partie « sous-espaces de dimension 1 » est démontrée ; l'argument de diagonalisabilité est celui de R124, non répété.
- R314 : preuve placée sous la propriété R135 (étiquette de preuve R135) ; version endomorphisme ajoutée en remarque à côté de R135.
- R315 : énoncé sous la forme « si A est diagonalisable, alors A = λI_n ».
- R316 (L10 p.9) : renvoi textuel à la partie V pour les matrices nilpotentes, sans numéro (R330, non ouvert).
- R317 (L9 p.19) : vecteurs U, V renommés Y_1, Y_2.
- Aucune erreur de source repérée dans R301 à R317.

## Partie IX

# Signalements : partie IX (R346 à R442)

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R353 | corps/IX.tex | L10 p.2 | « dont on note u_A l'endomorphisme canoniquement » (φ_A dans la source) | « dont on note u_A l'endomorphisme canoniquement associé » | la phrase suivante dit « canoniquement associé à A^T »
ERREUR | R373 | corps/IX.tex | L10 p.19 | « morphisme de groupes de (O_n(ℝ),×) sur (ℝ*,×) » | « de (O_n(ℝ),×) dans (ℝ*,×) » | det ne prend que les valeurs ±1 sur O_n(ℝ) (L10 p.4)
ERREUR | R411 | preuves/IX.tex | L10 p.22 | « donc (x ∣ (u*∘u)(y) − y) = 0, ce qui prouve (x ∣ (u*∘u)(y) − y) = 0 puis (u*∘u)(y) = y » | supprimer la répétition : « donc (x ∣ (u*∘u)(y) − y) = 0 pour tout x, ce qui prouve (u*∘u)(y) = y » | la même égalité est écrite deux fois
ERREUR | R422 | preuves/IX.tex | L10 p.23 | « Soit M = (a c ; b d) ∈ O_2(ℝ) » puis « A = … » | « Soit A = (a c ; b d) ∈ O_2(ℝ) » | la suite de la preuve et l'énoncé nomment la matrice A
ERREUR | R436 | preuves/IX.tex | L10 p.25 | « La matrice Mat_B(u) est alors une matrice de O_2(ℝ) » et « Mat_B(u) est de la forme R(θ) » | Mat_B(u_Π) aux deux endroits | 𝓑 est une base orthonormée du plan Π et l'induit u_Π vient d'être introduit
ERREUR | R438 | preuves/IX.tex | L10 p.25 | « (p,q,ℓ) = 1,2,0) » | « (p,q,ℓ) = (1,2,0) » | parenthèse ouvrante manquante

## Énoncés complétés ou réorganisés
- Cadre de la partie (L10 p.1) : E euclidien, n ≥ 1, F et G sous-espaces (decisions.md §7).
- R346 (L9 p.25) : mis sous forme de propriété (u trigonalisable ⟹ base orthonormée de trigonalisation triangulaire supérieure), d'après la dernière phrase de l'exemple 39.
- R347 (L10 p.1) : ajout de a = Σ φ(e_i) e_i dans l'énoncé (tiré de la preuve).
- R405 (L10 p.11) : définition et caractérisation spectrale séparées (la seconde vient de R404).
- R411 (L10 p.12) : base orthonormée fixée avant les cinq assertions.
- R416, preuve (L10 p.23) : ajout de « Soit 𝓑 une base orthonormée de E » (nécessaire, contexte des propositions 26 et 28).
- R419, preuve (L10 p.23) : ajout de « Notons F le sous-espace… ».
- R421 (L10 p.13) : conclusion « s est une symétrie orthogonale » placée en tête de l'exemple.
- R441 (L10 p.17) : « une telle isométrie » remplacé par la référence explicite à la forme matricielle de R438.
- R395 : version « matrice symétrique réelle » ajoutée sans mention HP (étiquette R395m), déduite par R384 (decisions.md).
- Étiquettes supplémentaires : R395m, R405s, R423m, R428m (énoncés scindés pour placer la mention HP ou séparer définition et propriété).

## Changements de notation
- P redevient une matrice de passage orthogonale (annoncé).
- φ_A → u_A (R353) ; u' → u_{G^⊥} (R397) ; ũ → u_Π (R436) ; isomorphisme φ → Ψ (R425).
- 𝓒 = (f_i) → 𝓑' = (e_i') (R346) ; produit mixte [x_1,…,x_n] ; vecteurs propres Y_1, Y_2, Y_3 (R400) ; base canonique ε_i (R408) ; x, Ax → Y, AY (R405).
- Polynômes P_1,…,P_r → P_1,…,P_m, annoncé (R393) ; indice de sommation k → i ; la matrice (cos θ sin θ ; sin θ −cos θ) n'est plus nommée S(θ) (R436).
- Tailles de blocs p, q, nombre ℓ de blocs de rotation, droite Δ et plan Π (annoncés).

## Contradictions
- Aucune nouvelle dans la partie IX. « Positive / directe » et « autoadjoint / symétrique » : les deux vocabulaires donnés.

## À vérifier
- Renvois vers d'autres parties : \ref{e:R67}, \ref{e:R137}, \ref{e:R318} (étiquettes non vérifiées, fichiers des autres parties non ouverts).
- L10 p.9 : la « Remarque » (symétrie = condition suffisante de diagonalisabilité) et l'« Attention » (matrice complexe symétrique (i 1 ; 1 −i) non diagonalisable) n'ont pas de ligne dans la partie IX : non retranscrites ici, à vérifier dans IV.C.3.
- Au programme PT (section B, d) mais sans ligne dans la partie IX : orientation d'une droite ou d'un plan, rotation d'axe orienté et d'angle donnés, détermination de l'axe et de l'angle d'une rotation.
- attendus.tex : parenthèse isolée de l'extraction du PDF retirée après « A = PDP^{-1} » ; l'extrait « A - Structure préhilbertienne (rappels) » n'est pas recopié (autre section).

## Figures
- Aucune figure à extraire (L10 p.1 : médaillon décoratif, non reproduit).

## Exercices sans correction
- Aucun parmi les lignes de la partie.

## Partie V

# Signalements : partie V

## Contradictions
- C2 (R147) : « triangulaire » (L3, L5, L8 ; version du programme) dans la définition ; version « triangulaire supérieure » (L4) en remarque. R148 : définition avec « triangulaire », même remarque.
- C1 : R150, R156, R163 utilisent det(XI_n − A) ; rien à convertir.

## Énoncés complétés
- R154 (L3:p17) : « de dimension finie » ajouté (L4, L5, L8 ; la trigonalisabilité est définie en dimension finie).
- R157 (L3:p17, L5:p7, L4:p10) : λ_i « valeurs propres distinctes » et m_i leur multiplicité précisés (contexte de L3).
- R158 (L4:p10) : λ_i « comptées avec multiplicité » (diagonale de la trigonalisation, L4:p9). Pas de preuve séparée : la justification de L4 est une incise, gardée dans l'énoncé.
- R165 (L4:p11) : E non nul et indice = plus petit entier p ≥ 1 (la source écrit ensuite p ∈ ℕ*).
- R168 (L4:p12) : « x tel que u^(n−1)(x) ≠ 0_E » ajouté (vecteur de la preuve de L4:p11).
- R169 (L4:p12) : « en particulier χ_u = X^n » ajouté (preuve de L4).
- R147 à R170 : cadre commun « E de dimension finie n ≥ 1, u endomorphisme de E » (L8:p6).

## Changements de notation
- M → A, M' → A' (L4) ; X → Y, X_i → Y_i pour les colonnes ; β → μ (L8, méthode 3.8) ; e_2 → ε_2 et B_0 → 𝓑_0 (L3:p24) ; n_i, p → m_i, r (L8, L3) ; coefficients λ_i de la combinaison linéaire → a_i (L4:p11).
- Annoncé en V.C : p indice de nilpotence, N matrice nilpotente.

## Points à vérifier par le chef
- R171 (preuve de R170, citée par le tableau et decisions.md) n'est pas dans passages/V.md : la preuve de L2:p6 est rédigée ici sous l'étiquette pr:R170, sans balise R171. Si une autre partie écrit R171, supprimer le doublon.
- R162 renvoie à \pageref{ex:R141} (partie IV) : vérifier que cette étiquette existe.
- R167 : la remarque de L2:p6 (majoration retrouvée par Cayley-Hamilton) est mise en « Deuxième preuve (hors programme PTSI et PT) ».

## Passages incomplets, exercices sans correction
- R160 (L4:p11) : racine triple avec dim E_λ = 1 annoncée « en fin de chapitre » mais non traitée.
- R159 (L4:p10) : « on peut toujours choisir e_2 » n'est pas justifié.
- R166 (L4:p11) : la question sur l'indice de nilpotence, non corrigée, est écartée.
- L5:p8 exercice 9 (nilpotent : trace et déterminant), joint aux sources de R169, sans correction : non repris. Les exercices 6 et 7 de L4 et l'exercice 10 de L5 ne figurent pas dans mes lignes.

## Figures
Aucune.

## Erreurs
ERREUR | R153 | preuves/V.tex | L4:p9 | P'^{-1}AP' (P'^{-1}MP' dans la source) | P'^{-1}A'P' | le bloc est A', et T = P'^{-1}A'P'
ERREUR | R157 | corps/V.tex | L3:p17 | « si χ_u est scindé » dans la version matricielle | χ_A | la propriété porte sur A et la formule écrite est celle de χ_A
ERREUR | R160 | corps/V.tex | L4:p11 | cas racine triple, dim E_λ = 2 : diagonale λ_1, λ_2, λ_2 | diagonale λ, λ, λ | la racine est triple, notée λ
ERREUR | R65 | exemples/V.tex | L3:p24 | « ou (I_3 − A)Y = 0 » | (−I_3 − A)Y = 0 | la matrice calculée juste après est −I_3 − A
ERREUR | R65 | exemples/V.tex | L3:p24 | « donc −1 n'est pas valeur propre » | −1 est valeur propre | la suite trouve dim E_{−1}(A) = 1
ERREUR | R65 | exemples/V.tex | L3:p24 | 4 triple ⇒ A semblable à 4I_3 | 4 triple donnerait tr(A) = 12, or tr(A) = 7 | un polynôme caractéristique (X−4)^3 n'impose pas A semblable à 4I_3
ERREUR | R164 | exemples/V.tex | L3:p25 | « soit une base de ℝ^3 » (signalé sous R163 dans le tableau) | base de ℝ^2 | les vecteurs ont deux composantes

## Complément R318 à R330 (relance)
- C2 (R318, R319) : L9 définit « trigonalisable » avec « triangulaire supérieure » ; R319 (base renversée) montre l'équivalence avec la version du programme.
- Énoncé complété : R323 (L9:p27), F ≠ {0_E} ajouté (R9 : l'induit n'est considéré que sur F non nul).
- Énoncé complété : R318 (L9:p24), « B base de E » précisé ; R327 (L9:p3), « E de dimension quelconque » (cadre différent de celui de la partie) précisé ; R322, A dans M_n(K) (L9:p24).
- Changements de notation : R325, vecteurs u, v, w → Y_1, Y_2, Y_3 ; colonne X → Y ; coefficients α, β, γ → a, b, c. R326, bloc A → A' ; taille p du bloc λI → q = dim E_λ(u), annoncé (p est l'indice de nilpotence).
- R320 : la preuve modèle (R114, partie IV) n'est pas dans mes passages ; rédigée comme un renvoi à R114, conformément à la source.
- R328 : la preuve de L9 utilise « un polynôme annulateur scindé entraîne trigonalisable » (partie VII ou VIII), cité sans numéro.
- À vérifier : les étiquettes e:R73, e:R107, e:R114, e:R135 (autres parties) citées dans preuves/V.tex existent bien.
- Aucune nouvelle erreur, figure ni exercice écarté.

## Partie VI

# Signalements : partie VI

## Erreurs et incohérences (recopiées telles quelles, à corriger par l'agent 3b)
ERREUR | R172 | preuves/VI.tex | L3:p17 | propriété énoncée dans Mp(K) avec P ∈ GL_p, preuve avec P ∈ GL_n | même taille partout | disparaît avec le renommage (taille n, exposant k) : rien à changer dans le cours
ERREUR | R174 | exemples/VI.tex | L3:p26 | relation 1C1−2C2+1C3=0 et E_5(A)=Vect(1,−2,1) | 1C1+2C2+1C3=0 et Vect(1,2,1) | les colonnes de 5I_3−A vérifient C1+2C2+C3=0 ; le produit final emploie 2
ERREUR | R174 | exemples/VI.tex | L3:p26 | P a pour troisième colonne (1,−2,1) | (1,2,1) | la ligne de calcul de A^n emploie (1,2,1)
ERREUR | R174 | exemples/VI.tex | L3:p26 | P^(-1) = 1/(−2) (−2, 1, −1 ; −2, 0, −2 ; −1, −1, 1) = 1/2 (2, −1, 1 ; −2, 0, 2 ; 1, 1, −1) | P^(-1) = 1/2 (1, −1, 1 ; −2, 0, 2 ; 1, 1, −1) | inverse de la matrice P corrigée ; les deux écritures de la source ne sont pas égales entre elles
ERREUR | R174 | exemples/VI.tex | L3:p26 | troisième ligne de PD^k : (5^k, 3^k, 5^k) | (3^k, 3^k, 5^k) | produit de P par D^k
ERREUR | R174 | exemples/VI.tex | L3:p26 | résultat : coefficient (1,1) 2×3+5^k et coefficient (3,1) −3+5^k | 3^k+5^k et 5^k−3^k | exposants oubliés
ERREUR | R176 | exemples/VI.tex | L3:p27 | dernière matrice : coefficient (1,3) vide, coefficient (3,3) égal à 0 | supprimer cette matrice, ou coefficient (1,3) = k2^(k−1)+k(k−1)2^(k−3) et (3,3) = 2^k | matrice précédente
ERREUR | R177 | preuves/VI.tex | L4:p13 | « A admet deux racines simples », « A admet une racine double » | χ_A admet… (ou A admet deux valeurs propres) | une matrice n'a pas de racines
ERREUR | R180 | preuves/VI.tex | L4:p14 | λ_1, …, λ_n | λ_1, …, λ_p | la matrice diagonale va jusqu'à λ_p
ERREUR | R182 | preuves/VI.tex | L4:p15 | C_i ∈ ℝ dans la preuve (C_i ∈ 𝕂 dans l'énoncé source) | C_i ∈ ℂ | A ∈ M_n(ℂ)
ERREUR | R182 | preuves/VI.tex | L4:p15 | preuve avec P ∈ GL_n(𝕂), énoncé avec A ∈ M_n(ℂ) | P ∈ GL_n(ℂ) | même mélange 𝕂 / ℝ / ℂ
ERREUR | R185 | corps/VI.tex | L4:p16 | Y = (y, y', …, y^(n−1)) alors que l'inconnue est x | Y = (x, x', …, x^(n−1)) | équation écrite en x
ERREUR | R186 | preuves/VI.tex | L4:p17 | « donc y(t) = (c_1t+c_2)e^(λt) » (écrit z(t) après renommage) | z_1(t) | la ligne précédente porte sur y_1 (z_1 dans le cours)

## Énoncés complétés ou composés
- R172 (L3:p17, L4:p12, L5:p7) : cadre A ∈ M_n(𝕂), k ∈ ℕ, colonnes de P vecteurs propres (L4) ; « même base que A » (L5).
- R177 (L4:p13) : a, b réels, suite réelle, équation caractéristique r^2 = ar+b écrite, racine double non nulle, racines complexes précisées « non réelles » (contexte de la preuve).
- R180 (L4:p14) : énoncé composé à partir du texte : matrice A, χ_A, hypothèse de p valeurs propres simples dans 𝕂, conclusion « base ».
- R181 (L4:p15) : mise sous forme de définition.
- R182 (L4:p15) : solutions à valeurs dans ℂ^n, constantes dans ℂ, base de ℂ^n.
- R186 (L4:p16-17) : énoncé composé : a, b, c réels, a ≠ 0, équation ar^2+br+c = 0, solutions réelles, les trois cas tirés de la preuve.

## Preuves
- R172 : deux preuves (récurrence L3 ; produit de k facteurs L6).
- R177 : preuve de L4 écrite pour la relation w_(n+2) = aw_(n+1)+bw_n de l'énoncé (la source traite au_(n+2)+bu_(n+1)+cu_n = 0) ; la phrase finale sur la dimension 2 renvoie au cas p = 2 de R179.
- R180, R186 : preuves tirées du texte qui précède ou suit l'énoncé.
- R185 : aucune preuve dans la source.

## Passages inachevés dans les sources
- R176 (L3:p26) : première piste (conjecture) non terminée, mentionnée sans la compléter ; phrase « N est nilpotente d' » inachevée (le cours écrit « N est nilpotente ») ; terme nul barré dans la somme non recopié (L3:p27).

## Changements de notation
- Puissances : exposant n ou p des sources → k ; indice de sommation K → j.
- Suites : u_n, v_n → w_n, w'_n ; X_n → Y_n ; combinaison λu_n+v_n → z_n = αw_n+w'_n ; E_p → 𝒮_p ; φ → Ψ ; constantes complexes α, β du cas complexe → γ, δ, et constantes réelles A, B → α, β.
- Méthode R178 : a, b, c désignent les coefficients de la forme générale (annoncé dans le cours), différente de la forme du théorème R177.
- Systèmes : X(t), x_i → Y(t), y_i ; Y = P^(-1)X → Z = P^(-1)Y ; vecteurs propres X_i → Y_i. L'inconnue scalaire x est conservée.

## Divers
- Aucune figure.
- Aucune mention hors programme dans la partie VI (decisions.md).
- Exercices 8 et 9 de L4 (p.15-16), sans correction, présents dans les pages mais dans aucune ligne de la partie : non repris.

## Partie VII

# Signalements : partie VII

## Erreurs et incohérences

ERREUR | R204 | preuves/VII.tex | L2 p.3 | « ∃(U,V) ∈ 𝕂[X] » (noté (A,B) dans la source) | « ∃(U,V) ∈ 𝕂[X]² » | un couple de polynômes appartient à 𝕂[X]²
ERREUR | R211 | preuves/VII.tex | L2 p.3 | « ∃(Q,R) ∈ 𝕂[X] » (deuxième preuve) | « ∃(Q,R) ∈ 𝕂[X]² » | même glissement que R204
ERREUR | R217 | preuves/VII.tex | L2 p.4 | « ∃(Q,R) ∈ 𝕂[X] » | « ∃(Q,R) ∈ 𝕂[X]² » | même glissement que R204
ERREUR | R205 | preuves/VII.tex | L1 p.8 | « Soit x est vecteur propre » | « Soit x un vecteur propre » | faute de rédaction
ERREUR | R220 | preuves/VII.tex | L2 p.6 | deuxième preuve : « π_u | (X−λ_1)^{m_1}×⋯×(X−λ_r)^{m_r} » sans hypothèse | supposer χ_u scindé (déjà ajouté dans le titre de la preuve, decisions.md §5) | cette écriture n'est justifiée que si χ_u est scindé
ERREUR | R333 | preuves/VII.tex | L9 p.34 | « ((u−λ_1 id_E)∘⋯∘(u−λ_n id_E))(u) = 0 » | « (u−λ_1 id_E)∘⋯∘(u−λ_n id_E) = 0 » | le membre de gauche est déjà un endomorphisme, et la ligne conclut χ_u(u) = 0

## Contradictions et conventions

- C1 (signe) : R209, R210, R224 : calculs de det(A − XI_n) gardés tels quels, puis χ_A = (−1)^n det(A − XI_n). R221 : le « ± » de L1 p.11 est supprimé (χ_A = det(XI_n − A)). R208, première preuve : le « ± » de la source est conservé (compatible avec les deux conventions).
- C6 (R211) : énoncé pour tout u (L1) ; remarque sur l'hypothèse « u non nul » de L2.

## Énoncés complétés

- R187 (L1 p.1, L2 p.1) : cadre (E, u, A, P) explicité.
- R198 (L2 p.2) : E de dimension finie et base 𝓑 explicités pour « M représente u ».
- R203 (L2 p.3) : « de degré au plus n² » ajouté à l'énoncé (remarque qui suit la preuve).
- R208, R211, R212, R219, R220 (L1 p.8-11, L2 p.3-6) : E de dimension finie (contexte des sources).
- R211 : π_u est lui-même annulateur (L1) ; « non nul » précisé pour les polynômes annulateurs comparés en degré.
- R216 (L2 p.4) : conclusion écrite π_A = π_B.
- R217 (L2 p.4) : « u non nul » ajouté (la preuve commence par « pour u non nul » ; 7.9 de L2 le suppose).
- R218 (L2 p.4) : E de dimension finie, F ≠ {0_E} (decisions.md §5).
- R221 (L1 p.11) : λ_i deux à deux distincts, m_i ≥ 1 (déjà dans L1), quantificateur sur i.

## Changements de notation

- f → u ; μ_f, μ_A → π_u, π_A ; matrice de passage S (annoncé dans l'introduction de la partie).
- Bézout : (A,B) → (U,V) ; pgcd D → Δ (D est la matrice diagonale).
- Quotient de la division euclidienne B → H (R213, R211 première preuve, R220 première preuve).
- M → A ; matrice de l'induit notée A_F ; dimension de F dans les preuves de R208 : q (au lieu de p).
- Preuves de R208 : vecteurs v_k → b_k ; coefficients λ_k → a_k ; R203 et R217 : λ_k → a_k.
- R195 : f, g → v, w. R188 : K_n[u] → 𝕂_k[u]. R223 : matrices nommées A_1, A_2, A_3.
- R332 : vecteurs propres X_0, X_1, X_2 → Y_0, Y_1, Y_2 (X est réservé à l'indéterminée).

## Preuves ajoutées (relance R331 à R334)

- R333 : troisième preuve du théorème R208 (trigonalisation) ; la « autre démonstration » de L9 p.34 reprend l'idée de la preuve déjà rédigée et n'est pas répétée.
- R334 : troisième preuve du théorème R220 (argument différent de la réciproque de L1), valable en dimension quelconque dès que π_u existe.

## Renvois vers d'autres parties

- R171 renvoie à `\ref{e:R170}` (énoncé rédigé hors partie VII) : vérifier que l'étiquette existe ; il est cité comme « résultat ».
- R208 : la divisibilité χ_{u_F} | χ_u (III.D.3) est citée sans numéro (étiquette inconnue).

## Figures, exercices écartés, passages illisibles

Aucun.

## Partie VIII

# Signalements : partie VIII

## Erreurs et incohérences
ERREUR | R251 | corps/VIII.tex | L2 p.13 | dans Mat(u), premier coefficient sur-diagonal ε_{i,1} | ε_{1,1} | la liste qui suit la matrice est ε_{1,1},…,ε_{r,m_r−1}

## Énoncés complétés
- R228 (L1 p.12-13, L2 p.8) : ajout « E de dimension finie » (contexte : K^n, matrices, polynôme minimal) ; énoncé mixte en trois assertions équivalentes ; définition de « scindé à racines simples » reprise de L1.
- R231 (L1 p.13, L2 p.8) : « F ≠ {0_E} » (L2) et E de dimension finie.
- R233 à R236, R238, R239, R242, R243, R248, R249 (L2 p.9-13) : ajout « E de dimension finie » (contexte : χ_u, matrices, dim E).
- R248 (L2 p.12) : valeurs propres distinctes et multiplicités explicitées (contexte p.12).

## Points à vérifier
- R236 (L2 p.9) : l'énoncé est gardé sans hypothèse « χ_u scindé », mais la preuve (χ_v = (X−λ)^{dim F_λ} parce que λ est la seule valeur propre de v) s'appuie sur le contexte « χ_u scindé ».
- R240 (L2 p.10) : la preuve commune de L2 s'arrête à la nilpotence de u_i − λ_i id ; le choix d'une base de F_i rendant T_i triangulaire n'y est pas détaillé (recopié tel quel).
- R228, deuxième preuve (L1 p.12) : le renvoi de L1 à « exemple 12 » et « à faire en exercice » (matrices semblables) n'est pas repris.
- R226, R243 : « par récurrence » sans détail dans la source ; pas de preuve ni de renvoi.
- R233 : pas de preuve détaillée dans la source (« On en déduit ») ; pas de renvoi.
- R246 : pas de preuve dans la source. L'énoncé est scindé en définition (étiquette e:R246) et proposition (étiquette e:R246b).
- R249, R250 : δ_i = λ_i id et ν_i = u_i − δ_i explicités dans la preuve (contexte p.12).
- R251 : les coefficients ε_{i,j} de la source sont conservés ; ε_i désigne par ailleurs la base canonique (notations.md) ; renommer si gênant.
- Passages : la proposition 7.28 de L2 (stabilité de Ker P(u) par v si u et v commutent) n'est pas dans les lignes de la partie VIII ; la preuve de R242 et la méthode R244 utilisent la stabilité sans renvoi.

## Exercices et questions écartés
- R245 (L2 p.12) : la question « Et pour λ = 0 ? » n'a pas de réponse : écartée.

## Changements de notation
- Bézout : A, B → U, V (R225).
- Polynôme minimal : μ_A, μ_f → π_A, π_u (R228, R230, R232).
- Matrice M → A (R237, R240) ; matrice de passage P → S (R242).
- R228 deuxième preuve : vecteur v → colonne Y.
- R236 : p = dim F_λ supprimé, on écrit dim F_λ(u).
- R243 : nombre d'endomorphismes p → q.
- R248 : φ → Φ ; matrices U, V de la source écrites Mat_B(u), Mat_B(v) (U, V sont les polynômes de Bézout).
- R239, R249 : d, n, d_i, n_i → δ, ν, δ_i, ν_i ; dim(E) → n dans ν^n et exp(ν).
- R230 : calcul de det(A − XI_3) conservé, puis χ_A = (−1)^3 det(A − XI_3) (décision C1).
- R237 : vecteurs (0,1,0,0), etc. écrits ε_2, ε_3, ε_4.

## Figures
FIGURE | corps/VIII.tex | R241 | VIII.C.2 | après le théorème R240 (et son renvoi à la preuve) | L2 p.10 (même schéma p.12) | schéma du bloc triangulaire T_i : λ_i sur la diagonale, triangle grisé au-dessus, rien en dessous

## Relance : lignes R335 à R345

### Énoncés complétés
- R338 (L9 p.23-24) : ajout des tailles A ∈ M_p(K), B ∈ M_{n−p}(K), C ∈ M_{p,n−p}(K), 1 ≤ p ≤ n−1 (contexte : « A ∈ M_p(K) », matrice triangulaire par blocs carrée).
- R341 (L9 p.29) : E de dimension finie n (contexte p.24 : début de la section IV de L9).
- R342 (L9 p.30) : χ_u scindé rappelé dans la remarque.

### Points à vérifier
- R343 (L9 p.35) : même argument que la preuve de L2 (R236 : χ_u = produit des χ des induits, χ de l'induit sur F_λ égal à (X−λ)^{dim F_λ}) ; non répétée, balise ajoutée à côté de R236. Différences de détail non reprises : L9 utilise la décomposition complète en tous les F_λ (au lieu de F_λ ⊕ Ker Q(u)) et la nilpotence de u_λ − λ id (au lieu de l'unicité de la valeur propre).
- R340 : la preuve établit (i) ⟺ (iii) ; l'équivalence avec (ii) (corollaire 40 de L9) n'y est pas démontrée à part. Elle complète le point « R233 : pas de preuve détaillée » ci-dessus, qui n'est plus d'actualité.
- R335, R336, R341 : preuves de résultats d'autres parties (R50, R313, R169), citées « Résultat n » faute de connaître la nature de l'énoncé ; références à e:R50, e:R169, e:R208, e:R313, e:R226 non vérifiées (autres fichiers non ouverts). R341 : l'énoncé prouvé est la proposition 41 de L9, à comparer à la formulation de R169.
- R345 : l'unicité, renvoyée par L9 à l'exercice 3.35, n'est pas reprise (elle figure dans la preuve de R249).
- R337 : la ligne « généralise R99 » n'est pas mentionnée dans le cours.

### Changements de notation
- R335 : p valeurs propres → r.
- R337 : ordre N → q ; S_n → 𝔖_n (S_n désigne les matrices symétriques) ; base (e_j) → (ε_j) ; Id → id.
- R338, R339 : transposée en ^⊤ ; p est la taille du bloc A (changement local).
- R340 : polynôme Π → P ; matrices de passage P, Q → S, S'.
- R344 : matrice de passage P → S ; inconnue X → Y.
- R345 : d, n → δ, ν.

## Partie conversion_L1

# Conversion L1 (ch_polyendo.pdf, pages 1-14)

- Pages relues en image : 1-7, 9, 11-14. Pages 8 et 10 : texte extrait remis en forme, contrôlé sur planche.
- Pages illisibles : aucune.
- Figures : aucune.

ERREUR | E1 | (à définir) | L1 p.3-4 | « la rotation r_θ … La matrice de f dans cette base » | « La matrice de r_θ dans cette base » | l'endomorphisme de l'exemple 5 est nommé r_θ, f n'y est pas défini
ERREUR | E2 | (à définir) | L1 p.8 | « Soit x est vecteur propre de f » | « Soit x un vecteur propre de f » | phrase incorrecte (preuve de la proposition 3)

## Partie conversion_L10

# Signalements de conversion — L10 (endo euclidien .pdf, p. 1-25)

## Pages illisibles
Aucune.

## Figures
- L10 p.1 : médaillon décoratif (disque gris) portant le numéro de chapitre « 4 » (aucun contenu mathématique).

## Erreurs ou incohérences de la source (recopiées telles quelles)
ERREUR | — | — | L10 p.2 | « dont on note φ_A l'endomorphisme canoniquement » | « l'endomorphisme canoniquement associé » | la suite de la même remarque dit « canoniquement associé à A^T »
ERREUR | — | — | L10 p.6 | « L'endomorphisme canoniquement associée » | « associé » | accord avec « endomorphisme »
ERREUR | — | — | L10 p.25 | démonstration du théorème 42 : « La matrice Mat_B(u) est alors une matrice de O_2(R) » (et « Mat_B(u) est de la forme R(θ) »), B base de P | Mat_B(ũ) | B est une base orthonormée de P et ũ l'induit sur P
ERREUR | — | — | L10 p.25 | « Si (p,q,r) = 1,2,0) » | « (p,q,r) = (1,2,0) » | parenthèse manquante

## Remarques
- Les démonstrations sont regroupées à la fin (p. 18-25) ; les renvois « page 1xx » sont les numéros imprimés (page imprimée 158 + n − 1 = page n du PDF ; 175-182 = p. 18-25).
- Les repères « Exo 4.x » en marge renvoient à des exercices absents des pages utiles.

## Partie conversion_L2

# Signalements de conversion : L2 (reduction2.pdf, p. 1-13)

## Pages illisibles
Aucune.

## Figures
- L2 p. 10 : schéma de la matrice T_i triangulaire supérieure (triangle grisé, λ_i sur la diagonale), Théorème 7.27.
- L2 p. 12 : même schéma de T_i, début de la partie IV.

## Erreurs ou incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L2 p.13 | première ligne de la grande matrice Mat(u) : ε_{i,1} | ε_{1,1} | la légende de la même matrice écrit ε_{1,1},…,ε_{r,m_r−1}

## Choix de transcription
- En-têtes et pieds de page (nom de l'auteur, établissement) non recopiés.

## Partie conversion_L3

# Signalements — conversion L3 (réduction des endomorphismes et matrices 1 .pdf)

## Figures
- [FIGURE p.1] page de couverture : fond rose uni avec une bande plus foncée (décorative).
- [FIGURE p.19] schéma de la projection sur F parallèlement à G (F = Im p, G = Ker p, 0_E, x, x_F, x_G).

## Remarques
- p. 5-18 : démonstrations à trous remplies (police différente), absentes du texte extrait ; retranscrites d'après l'image.
- p. 19-27 : corrections manuscrites des exemples (annotations roses signalées « (rose) »).
- p. 3-4 : « Tout développement sur les polynômes d'endomorphisme est hors programme » et « La démonstration est hors programme » (trigonalisation) figurent dans l'extrait de programme de la source.
- Pas de correction dans la source pour les exemples 1.3.4 et 2.2.3 ; 1.4.5 : sous-espaces propres non calculés ; 2.2.2 : diagonalisation (P, D) non effectuée.
- Aucune page illisible.

## Erreurs / incohérences (recopiées telles quelles)
ERREUR | R1 | - | L3 p.6 | or u = id_E ∈ L(E) | or u − λid_E ∈ L(E) | la ligne précédente : Ker(u − λid_E)
ERREUR | R2 | - | L3 p.6 | … = α·λx + β·λx' = x·(αx+βx') | = λ(αx+βx') | on veut αx+βx' ∈ E_λ
ERREUR | R3 | - | L3 p.7 | ⟺ E_λ(u) = (0_E) | E_λ(u) ≠ {0_E} | énoncé de la conséquence immédiate
ERREUR | R4 | - | L3 p.8 | O_{n−k} ; A ∈ M_{n−k,k}(K) | O_{n−k,k} ; A ∈ M_{k,n−k}(K) | tailles des blocs (cf. p.11 : A ∈ M_{p,n−p})
ERREUR | R5 | - | L3 p.11 | bloc X − λ dans le déterminant | (X − λ)I_p | taille du bloc
ERREUR | R6 | - | L3 p.11 | k ∈ [[1;,n]] | [[1;n]] | virgule parasite
ERREUR | R7 | - | L3 p.12 | λ id_E − u)(x) = 0_E | (λ id_E − u)(x) = 0_E | parenthèse manquante
ERREUR | R8 | - | L3 p.17 | χ_u scindé (propriété sur les matrices) | χ_A | la ligne suivante écrit χ_A
ERREUR | R9 | - | L3 p.17 | P ∈ GL_n(K) dans la démonstration | GL_p(K) | l'énoncé dit GL_p(K)
ERREUR | R10 | - | L3 p.19 | Sp(u) = {0;1} (et Sp(u) ailleurs p.19) | Sp(p), Sp(h) | endomorphisme étudié
ERREUR | R11 | - | L3 p.19 | alors λx = λx × λx | λx = λ²x | ligne suivante (λ − λ²)x = 0
ERREUR | R12 | - | L3 p.19 | ∀x∈F, p(x) = λx | p(x) = x | E_1(p) = F
ERREUR | R13 | - | L3 p.20 | E_λ(d) = 1 | dim E_λ(d) = 1 | E_λ(d) = Vect(t ↦ e^{λt})
ERREUR | R14 | - | L3 p.23 | m_{−1}(h)=2, m_1(h)=1 | m_1(h)=2, m_{−1}(h)=1 | χ = (X−1)²(X+1)
ERREUR | R15 | - | L3 p.23 | F et G deux sev de G | sev de E | F ⊕ G = E
ERREUR | R16 | - | L3 p.23 | sous x_G : « ∈ F » | ∈ G | x_G ∈ G
ERREUR | R17 | - | L3 p.23 | B_G = (g_{m+1}, …, g_m) | (g_{m+1}, …, g_n) | dim G = n − m
ERREUR | R18 | - | L3 p.24 | (1I_3 − A)X = 0 | (−1I_3 − A)X = 0 | on résout AX = −X
ERREUR | R19 | - | L3 p.24 | donc −1 n'est pas valeur propre | −1 est valeur propre | E_{−1}(A) = Vect(−3,−1,2) ensuite
ERREUR | R20 | - | L3 p.25 | passage à la 3e matrice |X −2 1; 0 0 4−X; −2 X X−3| sans opération indiquée | opération C2 ← C2 + C3 à indiquer | colonnes de la matrice précédente
ERREUR | R21 | - | L3 p.25 | base de R^3 | base de R^2 | A ∈ M_2
ERREUR | R22 | - | L3 p.26 | 1C1 − 2C2 + 1C3 = 0, E_5 = Vect(1,−2,1), P avec −2 | 1C1 + 2C2 + 1C3 = 0, E_5 = Vect(1,2,1) | matrice 5I_3 − A ; la ligne A^n utilise 2
ERREUR | R23 | - | L3 p.26 | produit PD^n : 3e ligne (5^n 3^n 5^n) | (3^n 3^n 5^n) | 3e ligne de P = (1 1 1)
ERREUR | R24 | - | L3 p.26 | résultat A^n : « 2×3+5^n » et « −3+5^n » (exposant n absent sur 3) | 2×3^n+5^n ; −3^n+5^n | autres coefficients en 3^n
ERREUR | R25 | - | L3 p.27 | dernière matrice inachevée et coefficient (3,3) = 0 | 2^n | matrice précédente

## Partie conversion_L4

# Signalements de conversion — L4

## Figures
- L4 p.1 : portrait photographique de Camille Jordan (décoratif).

## Pages illisibles
Aucune.

## Erreurs ou incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L4 p.3 (Exemple 2) | E_λ(ψ) = Ker(ϕ − λ id_E) | Ker(ψ − λ id_E) | l'exemple porte sur ψ
ERREUR | - | - | L4 p.4 (dém. 6.8) | déterminant : avant-dernier terme de la dernière ligne « m_{n,n−1} » | −m_{n,n−1} | tous les autres coefficients hors diagonale portent le signe moins
ERREUR | - | - | L4 p.6 (dém. 6.16) | « χ_M = » | χ_u | aucune matrice M n'est introduite ; la conclusion porte sur χ_u
ERREUR | - | - | L4 p.6 (dém. 6.17) | « En vertu du lemme précédent » | en vertu de la proposition 6.16 | le résultat précédent est une proposition, aucun lemme
ERREUR | - | - | L4 p.9 (dém. 6.27) | P^{-1}MP : bloc « P'^{-1}MP' » | P'^{-1}M'P' | T = P'^{-1}M'P' juste au-dessus
ERREUR | - | - | L4 p.11 (λ racine triple, dim E_λ = 2) | diagonale (λ1, λ2, λ2) | (λ, λ, λ) | λ est racine triple
ERREUR | - | - | L4 p.11 (déf. 6.29) | « il existe k ∈ N tel que u^k = 0 … le plus petit de ces entiers p » | le plus petit de ces entiers k | variable k dans la phrase précédente
ERREUR | - | - | L4 p.13 (th. 6.32) | « Si l'équation possède … » sans équation énoncée | préciser l'équation caractéristique r² = a r + b | relation u_{n+2} = a u_{n+1} + b u_n ; aucune équation écrite
ERREUR | - | - | L4 p.14 | « λ1, …, λn ∈ K » | λ1, …, λp | A ∈ M_p(K) et p valeurs propres
ERREUR | - | - | L4 p.15 | y_i(t) = C_i e^{λ_i t} « avec C_i ∈ R » | C_i ∈ K | A ∈ M_n(K) ; le th. 6.34 écrit C_i ∈ K
ERREUR | - | - | L4 p.16 | équation en x, vecteur X = (y, y', …, y^{(n−1)}) | (x, x', …, x^{(n−1)}) | l'inconnue de l'équation est x
ERREUR | - | - | L4 p.17 (cas iii) | « donc y(t) = (c1 t + c2) e^{λt} » | y_1(t) | on résout l'équation en y_1

## Partie conversion_L5

# Signalements de conversion L5

- Pages relues en image : 3, 4, 5, 6, 8 (pages 1, 2, 7 vues en planche).
- Figures : aucune (le panneau d'attention « ! » de la p. 4 est un pictogramme, noté « ⚠ » dans le texte).
- Pages illisibles : aucune.

## Partie conversion_L6

# Conversion L6 (13 pages)

- Pages relues en image : 1 à 13 (formules et matrices abîmées par l'extraction sur tout le document).
- Pages illisibles : aucune.
- Figures : aucune.
- p. 13 : le bloc final « Auteurs du chapitre » (noms de personnes) n'est pas recopié (règle de confidentialité du dépôt).

ERREUR | - | - | L6 p.7-8 | « Si une matrice A ∈ M_n(K) admet n valeurs propres » (somme = tr A, produit = det A) | préciser « n valeurs propres comptées avec multiplicité » | p.8, exemple 12 : χ_A(X) = (−1)^n (X−λ_1)…(X−λ_n)

## Partie conversion_L7

# Signalements de conversion, L7

Aucune figure, aucune page illisible.

ERREUR | L7 | - | L7 p.8 (Exemple 8) | « une symétrie, c’est-à-dire un endomorphisme qui vérifie f² = −f » | une symétrie vérifie f² = id ; renommer l'objet (ou revoir l'hypothèse) | les calculs de l'exemple utilisent bien f² = −f
ERREUR | L7 | - | L7 p.5 (preuve du théorème 1) | « la famille de n − 1 vecteurs (λ1 − λr)v1, …, (λr−1 − λr)vr−1 » | famille de r − 1 vecteurs | la récurrence porte sur r (p.4)
ERREUR | L7 | - | L7 p.12 (après la proposition 6) | « les deux exemples précédents (la projection et la symétrie) » | la projection et la réflexion | l'Exemple 12 (p.11) est intitulé « Réflexion »

## Partie conversion_L8

# Conversion L8 (réduction des endomorphismes et matrices 6.pdf, p. 1-15)

- Scan : les 15 pages ont été transcrites depuis l'image. Aucune page illisible.
- Figures : aucune (le mot « Méthodes » en filigrane vertical est décoratif).
- Les « exercice 3.x » cités dans les « Mise en œuvre » ne figurent pas dans ces 15 pages.
- ERREUR | R1 | — | L8 p.10 | « On établir ensuite que les vecteurs » (Méthode 3.4) | « On établit ensuite » | faute de conjugaison
- ERREUR | R2 | — | L8 p.14 | « (théorème 3.15) » (Exemple 3.8, (i)) | « proposition 3.15 » | p.5 : l'énoncé 3.15 est une « Proposition »

## Partie conversion_L9

# Conversion L9 (réduction .pdf, p. 1-35)

- Pages relues en image et retranscrites : 1 à 35 (formules abîmées à l'extraction). Aucune page illisible.
- Figures : aucune (la pastille du numéro de chapitre p. 1, les crochets d'exemples et les étiquettes « Exo » en marge sont décoratifs ; les étiquettes sont transcrites [Exo x.y]).
- En-têtes et numéros de page imprimés non transcrits (page PDF 1 = chapitre 3 d'un livre, pages imprimées jusqu'à 126). Renvois internes « page N » conservés : ils désignent les pages imprimées.

ERREUR | - | - | L9 p.12 | α = a0 + a1λ + … + a2λ^(n−2) + a(n−1)λ^(n−1) − λ^n | a(n−2)λ^(n−2) au lieu de a2λ^(n−2) | suite des indices de α et matrice compagnon (a(n−2) en avant-dernière ligne)
ERREUR | - | - | L9 p.34 | ((u−λ1 Id)∘…∘(u−λn Id))(u) = 0 | (u−λ1 Id)∘…∘(u−λn Id) = 0 | la composée est déjà un endomorphisme en u ; la ligne conclut χu(u) = 0
ERREUR | - | - | L9 p.11 | « car il n'ont pas d'expression aussi simple » | « car ils n'ont pas » | accord (coquille, transcrite telle quelle)
ERREUR | - | - | L9 p.35 | « il existe une matrice P tel que » | « telle que » | accord (coquille, transcrite telle quelle)

## Partie lecteur

# Signalements du lecteur

Les numéros R1 à R25 des lignes ERREUR de `conversion_L3.md` sont ceux de la conversion, pas ceux du tableau. Les erreurs sont reprises ici avec les bons numéros : seule cette liste fait foi. La colonne fichier est à compléter à la rédaction (dossier indiqué).

## Erreurs des sources
ERREUR | R10 | exemples/I.tex | L1 p.4 | La matrice de f dans cette base | La matrice de r_θ dans cette base | l'endomorphisme s'appelle r_θ
ERREUR | R205 | preuves/VII.tex | L1 p.8 | Soit x est vecteur propre de f | Soit x un vecteur propre de f | phrase incorrecte
ERREUR | R204 | preuves/VII.tex | L2 p.3 | ∃(A,B) ∈ K[X] (de même (Q,R) p.3-4) | ∈ K[X]^2 | il s'agit de couples
ERREUR | R211 | corps/VII.tex | L2 p.3 | un unique polynôme unitaire qui divise tous les polynômes annulateurs | un unique polynôme annulateur unitaire qui divise… | le polynôme 1 divise aussi tout ; la preuve choisit un annulateur
ERREUR | R220 | preuves/VII.tex | L2 p.6 | π_u divise le produit des (X-λ_i)^(m_i) | ajouter « lorsque χ_u est scindé » | seulement vrai si χ_u est scindé
ERREUR | R251 | corps/VIII.tex | L2 p.13 | première ligne : ε_(i,1) | ε_(1,1) | légende de la même matrice
ERREUR | R20 | corps/II.tex | L3 p.5 | tout vecteur de Vect(x) est un vecteur propre | tout vecteur non nul de Vect(x) | un vecteur propre est non nul (même page) ; L7 p.1 : α non nul
ERREUR | R28 | preuves/II.tex | L3 p.6 | or u = id_E ∈ L(E) | or u - λ id_E ∈ L(E) | ligne précédente
ERREUR | R28 | preuves/II.tex | L3 p.6 | = x·(αx + βx') | = λ·(αx + βx') | but du calcul
ERREUR | R32 | preuves/II.tex | L3 p.7 | E_λ(u) = (0_E) | E_λ(u) ≠ {0_E} | énoncé
ERREUR | R43 | corps/II.tex | L3 p.8 | bloc O_(n-k) ; A ∈ M_(n-k,k)(K) | O_(n-k,k) ; A ∈ M_(k,n-k)(K) | tailles des blocs, L3 p.11
ERREUR | R108 | preuves/III.tex | L3 p.11 | bloc X - λ | (X - λ)I_p | taille du bloc
ERREUR | R104 | corps/III.tex | L3 p.11 | k ∈ [[1;,n]] | k ∈ [[1;n]] | virgule en trop
ERREUR | R66 | corps/III.tex | L3 p.12 | λ id_E - u)(x) = 0_E | (λ id_E - u)(x) = 0_E | parenthèse manquante
ERREUR | R55 | corps/II.tex | L3 p.12 | L'ensemble des vecteurs propres de A associés à λ est appelé sous-espace propre | cet ensemble réuni avec la colonne nulle | formule E_λ(A) = Ker(λI_n - A) à la ligne suivante
ERREUR | R157 | corps/V.tex | L3 p.17 | χ_u scindé (énoncé sur A) | χ_A scindé | ligne suivante
ERREUR | R172 | preuves/VI.tex | L3 p.17 | P ∈ GL_n(K) | P ∈ GL_p(K) | énoncé (taille p, exposant n)
ERREUR | R45 | preuves/II.tex | L3 p.19 | Sp(u) = {0;1} et Sp(u) = {K} (homothétie) | Sp(p), Sp(h) | endomorphismes étudiés
ERREUR | R45 | preuves/II.tex | L3 p.19 | λx = λx × λx | λx = λ^2 x | ligne suivante
ERREUR | R45 | preuves/II.tex | L3 p.19 | ∀x ∈ F, p(x) = λx | p(x) = 1x | E_1(p) = F
ERREUR | R26 | exemples/II.tex | L3 p.20 | E_λ(d) = 1 | dim E_λ(d) = 1 | E_λ(d) est une droite
ERREUR | R78 | exemples/III.tex | L3 p.21 | χ_u(X) | χ_f(X) | endomorphisme f
ERREUR | R79 | exemples/III.tex | L3 p.21 | χ_u(X) | χ_g(X) | endomorphisme g
ERREUR | R110 | exemples/III.tex | L3 p.23 | m_(-1)(h) = 2, m_1(h) = 1 | m_1(h) = 2, m_(-1)(h) = 1 | χ = (X-1)^2 (X+1)
ERREUR | R131 | preuves/IV.tex | L3 p.23 | F et G deux sev de G | de E | F ⊕ G = E
ERREUR | R131 | preuves/IV.tex | L3 p.23 | sous x_G : ∈ F ; B_G = (g_(m+1), …, g_m) | ∈ G ; (g_(m+1), …, g_n) | dim G = n - m
ERREUR | R65 | exemples/V.tex | L3 p.24 | (1I_3 - A)X = 0 | (-1I_3 - A)X = 0 | on résout AX = -X
ERREUR | R65 | exemples/V.tex | L3 p.24 | donc -1 n'est pas valeur propre | donc -1 est valeur propre | E_(-1)(A) = Vect(-3,-1,2) ensuite
ERREUR | R143 | exemples/IV.tex | L3 p.25 | passage à la 3e matrice sans opération | C_2 ← C_2 + C_3 | colonnes de la matrice précédente
ERREUR | R164 | exemples/V.tex | L3 p.25 | une base de R^3 | une base de R^2 | A est de taille 2
ERREUR | R174 | exemples/VI.tex | L3 p.26 | 1C_1 - 2C_2 + 1C_3 = 0, E_5(A) = Vect(1,-2,1), P avec -2 | 1C_1 + 2C_2 + 1C_3 = 0, Vect(1,2,1), P avec 2 | colonnes de 5I_3 - A ; le calcul de A^n utilise 2
ERREUR | R174 | exemples/VI.tex | L3 p.26 | P^(-1) = 1/2 (2 -1 1 ; -2 0 2 ; 1 1 -1), et matrice intermédiaire | 1/2 (1 -1 1 ; -2 0 2 ; 1 1 -1), matrice intermédiaire (-1 1 -1 ; 2 0 -2 ; -1 -1 1) avec le facteur 1/(-2) | PP^(-1) = I_3 avec P = (1 0 1 ; 0 1 2 ; 1 1 1)
ERREUR | R174 | exemples/VI.tex | L3 p.26 | 3e ligne de PD^n : 5^n, 3^n, 5^n | 3^n, 3^n, 5^n | 3e ligne de P : 1 1 1
ERREUR | R174 | exemples/VI.tex | L3 p.26 | A^n : coefficient (1,1) 2×3 + 5^n ; (3,1) -3 + 5^n | 3^n + 5^n ; -3^n + 5^n (la correction 2×3^n + 5^n de la conversion est fausse) | A^0 = I_3 et A^1 = A
ERREUR | R176 | exemples/VI.tex | L3 p.27 | dernière matrice inachevée, coefficient (3,3) = 0 | matrice précédente, coefficient (3,3) = 2^n | matrice écrite juste avant
ERREUR | R26 | exemples/II.tex | L4 p.3 | E_λ(ψ) = Ker(ϕ - λ id_E) | Ker(ψ - λ id_E) | endomorphisme ψ
ERREUR | R69 | preuves/III.tex | L4 p.4 | coefficient m_(n,n-1) | -m_(n,n-1) | matrice XI_n - M
ERREUR | R95 | preuves/III.tex | L4 p.5 | χ_u | χ_M | énoncé sur la matrice M
ERREUR | R100 | corps/III.tex | L4 p.5 | multiplicité p : P = (X-α)^p Q ; P(α) = … = P^(p-1)(α) = 0 | ajouter Q(α) ≠ 0 ; ajouter P^(p)(α) ≠ 0 | sinon la multiplicité est seulement au moins p ; L5 p.3 écrit Q(λ) ≠ 0
ERREUR | R153 | preuves/V.tex | L4 p.9 | bloc P'^(-1) M P' | P'^(-1) M' P' | T = P'^(-1) M' P' plus haut
ERREUR | R160 | methodes/V.tex | L4 p.11 | racine triple, dim E_λ = 2 : diagonale λ_1, λ_2, λ_2 | diagonale λ, λ, λ | λ est racine triple
ERREUR | R180 | preuves/VI.tex | L4 p.14 | λ_1, …, λ_n ∈ K | λ_1, …, λ_p | matrice de taille p
ERREUR | R182 | corps/VI.tex | L4 p.15 | C_i ∈ R, puis C_i ∈ K, pour A ∈ M_n(C) | C_i ∈ C | A est complexe
ERREUR | R185 | corps/VI.tex | L4 p.16 | équation en x, colonne (y, y', …, y^(n-1)) | colonne (x, x', …, x^(n-1)) | même fonction inconnue
ERREUR | R186 | preuves/VI.tex | L4 p.17 | donc y(t) = (c_1 t + c_2) e^(λt) | y_1(t) = … | équation en y_1
ERREUR | R50 | preuves/II.tex | L7 p.5 | famille de n - 1 vecteurs | famille de r - 1 vecteurs | la famille va de 1 à r - 1
ERREUR | R48 | exemples/III.tex | L7 p.8 | f une symétrie, c'est-à-dire un endomorphisme qui vérifie f^2 = -f | f un endomorphisme qui vérifie f^2 = -f | une symétrie vérifie s^2 = id (L8 p.5) ; tout le calcul utilise f^2 = -f
ERREUR | R38 | methodes/II.tex | L8 p.10 | On établir ensuite | On établit ensuite | faute de frappe

## Passages incomplets
- R160 : L4 p.11, cas d'une racine triple avec dim E_λ = 1 annoncé « en fin de chapitre », non traité dans la source.
- R176 : L3 p.26, première piste (conjecture sur T^n) inachevée.
- R226, R243 : preuve seulement annoncée « par récurrence » (L2 p.7 et p.11).
- R177 : L4 p.13, la forme (α + nβ)λ^n suppose λ ≠ 0 ; cette hypothèse n'est pas écrite.

## Passages illisibles
Aucun.

## Figures à extraire
FIGURE | corps/II.tex | R46 | II.B.4 | après l'énoncé sur les projecteurs (R45) | L3 p.19 | Projection sur F = Im p parallèlement à G = Ker p, vecteur x et composantes x_F, x_G
FIGURE | corps/VIII.tex | R241 | VIII.C.2 | après la version matricielle (R240) | L2 p.10 (même schéma p.12) | Bloc triangulaire supérieur T_i, λ_i sur la diagonale
(Portrait de Camille Jordan, L4 p.1, et couverture, L3 p.1 : décoratifs, non repris.)

## Exercices sans correction écartés
- L1 p.3 : mini-exercices 1, 2, 3 et 5 (calculs de P(A) et P(f), inverse, puissances nulles)
- L1 p.5-6 : mini-exercices 1 à 3 (sous-espaces stables)
- L1 p.9 : mini-exercices 1 à 3 (Cayley-Hamilton, polynôme annulateur)
- L1 p.13 : mini-exercice 3 (polynômes minimaux de quatre matrices)
- L2 p.2 : exercices 1 (sous-algèbres engendrées) et 2 (P(M) diagonalisable) ; l'exercice 3 est couvert par R200
- L2 p.3-4 : exercices 4 (polynôme annulateur d'une matrice triangulaire), 5, 6 et 7 (polynômes minimaux)
- L2 p.5 : exercice 8 (matrice de 1)
- L2 p.7 : exercices 9 (équation différentielle d'ordre 3), 10 (A^3 = -A), 11 (projecteurs polynômes en u)
- L2 p.8 : exercices 12, 13 (sous-groupe fini de GL_n(C)) et 14 (sous-espaces stables)
- L2 p.10 : exercice 15 (sous-espaces propres et caractéristiques confondus)
- L2 p.11-13 : exercices 16 (GL_n et GL_p isomorphes), 17 (commutant et K[u]), 18 (M^k tend vers 0) ; p.12 : question « Et pour λ = 0 ? »
- L3 p.7 : exemple 1.3.4 (φ(P) = XP')
- L3 p.11 : question sur quatre polynômes scindés ou non ; exemple 1.4.5, question sur les sous-espaces propres
- L3 p.16 : exemple 2.2.2, question « diagonaliser A » ; exemple 2.2.3 (valeurs propres de tête)
- L4 p.5 : exercice 2 (sommes par colonne égales)
- L4 p.6 : exercice 3 (polynômes caractéristiques de 2A, A^(-1), Com(A))
- L4 p.8 : exercices 4 (projecteur spectral) et 5 (matrice compagnon) ; diagonalisation effective de A et C (exemples)
- L4 p.11-12 : exercices 6 (réduire une matrice 3×3) et 7 (trigonaliser) ; question sur l'indice de nilpotence
- L4 p.15-16 : exercices 8 (deux systèmes différentiels) et 9 (solutions bornées)
- L5 p.1-2 : exercices 1 (valeurs propres de f^2) et 2 (P ↦ XP')
- L5 p.4 : exercice 4, question 3 (suites u_n, v_n, w_n) ; exercice 5 (matrices semblables)
- L5 p.5-6 : exercices 6 (endomorphisme de M_n(R)), 7 et 8 (matrices J et K, diagonalisations)
- L5 p.8 : exercices 9 (trace et déterminant d'un nilpotent) et 10 (trigonaliser quatre matrices)
- L6 p.4 : mini-exercices 1, 2, 3 et 5 ; le 4 est couvert par R53
- L6 p.10 : mini-exercices 1 à 4 (polynômes caractéristiques)
- L6 p.13 : mini-exercices 1 à 4 (diagonalisations, trace et déterminant, matrice triangulaire à diagonale de 1)
- L7 p.6 : mini-exercices 2 et 3 (vrai ou faux) ; le 5 est couvert par R45
- L7 p.10 : mini-exercices 2 et 3 ; le 1 est couvert par R90
- L7 p.15 : base de vecteurs propres de la permutation circulaire
- L7 p.18 : mini-exercice 1 (racine double), mini-exercices 2 et 3 (deux matrices)

# Complément : sources L9 et L10

## Erreurs des sources
ERREUR | R293 | corps/III.tex | L9 p.6 | matrice par blocs annoncée comme A - λI_n mais écrite « A = » | A - λI_n = | phrase juste avant
ERREUR | R291 | preuves/III.tex | L9 p.12 | α = a_0 + a_1 λ + … + a_2 λ^(n-2) + a_(n-1) λ^(n-1) - λ^n | a_(n-2) λ^(n-2) | coefficients de la dernière colonne ; résultat final
ERREUR | R333 | preuves/VII.tex | L9 p.34 | ((u - λ_1 id)∘…∘(u - λ_n id))(u) = 0 | (u - λ_1 id)∘…∘(u - λ_n id) = 0 | c'est la composée qui est nulle, d'après la ligne précédente
ERREUR | R353 | corps/IX.tex | L10 p.2 | l'endomorphisme canoniquement | l'endomorphisme canoniquement associé | fin de la même phrase
ERREUR | R422 | preuves/IX.tex | L10 p.23 | Soit M = (a c ; b d), puis A = … | même lettre A partout | énoncé sur A
ERREUR | R436 | preuves/IX.tex | L10 p.25 | matrice Mat_𝓑(u), 𝓑 base du plan stable (deux fois) | matrice de l'endomorphisme induit ũ | 𝓑 est une base du plan, pas de E
ERREUR | R438 | preuves/IX.tex | L10 p.25 | Si (p,q,r) = 1,2,0) | (p,q,r) = (1,2,0) | parenthèse manquante

## Passages incomplets
- R263 : L9 p.2, réciproque renvoyée à un exercice d'un autre chapitre (2.15), sans preuve.
- R345 : L9 p.31, unicité de la décomposition renvoyée à l'exercice 3.35, absent de la source ; elle est prouvée dans R249.
- R271, R321 : L9 p.8 et p.26, « en adaptant la démonstration », non détaillé.
- R364 : L10 p.3, résultat donné sans détail.
- R385 : L10 p.7, contre-exemple annoncé (« facile à trouver ») mais non donné.
- R333 : la seconde démonstration de L9 p.34 cite des exemples d'un autre chapitre (33 et 40), absents des sources.
- L9 et L10 renvoient dans la marge à des exercices (Exo 3.x, 4.x) dont ni l'énoncé ni la solution ne figurent dans les sources : non repris.

## Passages illisibles
Aucun.

## Figures à extraire
Aucune (L10 p.1 : médaillon décoratif, non repris).

## Exercices sans correction écartés
Aucun dans L9 et L10.

## Énoncés complétés
Voir decisions.md, partie 7.

## À faire hors du périmètre du lecteur
- latex/attendus.tex ne contient pas encore les attendus de la section « Isométries d'un espace euclidien » (partie IX).
- Preuves à comparer avec l'existant avant de les ajouter (sources L1, L2, L3, L4, L6, L7 non relues) : R265, R291, R304, R334, R343.

