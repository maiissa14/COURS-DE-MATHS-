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
