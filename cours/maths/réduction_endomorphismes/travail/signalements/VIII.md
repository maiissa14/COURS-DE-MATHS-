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
