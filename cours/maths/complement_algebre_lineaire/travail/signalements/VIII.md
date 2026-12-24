# Signalements partie VIII (source L6)

## Erreurs de la source (recopiées telles quelles)
ERREUR | R416 | corps/VIII.tex | L6 p21 | « la linéarité de f ↦ P(f) » | « la linéarité de P ↦ P(f) » | preuve p30
ERREUR | R434 | exemples/VIII.tex | L6 p25 | « P(f_A)(e_k) = P(f_A^{k−1}(e_1)) » | « P(f_A)(f_A^{k−1}(e_1)) » | P(f_A) s'applique à un vecteur ; membre suivant du calcul
ERREUR | R435 | preuves/VIII.tex | L6 p25 | « f induit un isomorphisme de 𝕂_{d−1}[X] vers Im φ » | « φ induit » | φ est définie au début de la preuve
ERREUR | R438 | preuves/VIII.tex | L6 p31 | « P annule f, donc PU_2 aussi » | « P(f)(x) = 0_E, donc (PU_2)(f)(x) = 0_E » | on a seulement x ∈ Ker P(f)
ERREUR | R440 | exemples/VIII.tex | L6 p26 | « S = Ker P(T) » | « 𝒮 = Ker P(T) » | l'ensemble est noté 𝒮 dans la même phrase
ERREUR | R424 | exemples/VIII.tex | L6 p23 | « pas de polynôme annulateur de degré au plus n » | « pas de polynôme annulateur non nul de degré au plus n » | la phrase suivante conclut sur les polynômes annulateurs non nuls

## Énoncés complétés (cadre ajouté, sens inchangé)
- R411, R412 (L6 p20) : n ∈ ℕ* écrit dans l'énoncé (contexte de l'exemple 32).
- R413 (L6 p20) : A ∈ M_n(𝕂), définition mise sous la forme « on dit que … lorsque … ».
- R417 (L6 p21) : (P, Q) ∈ 𝕂[X]² quantifiés.
- R419 (L6 p22) : coefficients a_k rappelés dans la définition (preuve de l'exemple 33).
- R438 (L6 p26) : r ∈ ℕ* (récurrence p31).

## Exemples sans correction détaillée
- R403 (L6 p18) : indice de l'endomorphisme nul, affirmé sans justification.
- R430 (L6 p24) : polynôme minimal d'une homothétie, affirmé sans justification.

## Changements de notation
- u → f, Id_E → id_E, π_u → π_f ; polynôme A de L6 p22 → R ; générateur B d'un idéal (p24) → R.
- Vecteur a (exemple 32, p20) → x ; composantes x_1, x_2 (preuve p31) → u_1, u_2 ; fonction f de l'équation différentielle (p26) → y ; endomorphisme associé à A (p24) → f_A.
- Preuve p30 : indices p, q et degrés n, m → i, j et m, ℓ. Définition 7 : degré p → m.
- R431 : p désigne un projecteur (annoncé), et non l'indice de nilpotence.

## Écarts
- Renvois de L6 à ses exercices et à ses pages non repris (D11).
- R400, définition des itérés (III.A.1) et sous-espace cyclique (V.A.1) : renvois écrits en texte, sans \ref.
