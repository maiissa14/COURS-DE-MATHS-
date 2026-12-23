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
