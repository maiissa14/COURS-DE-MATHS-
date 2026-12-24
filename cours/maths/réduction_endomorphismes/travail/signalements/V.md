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
