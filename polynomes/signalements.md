# Signalements — Polynômes (PTSI)

Manuels : L1 = polynômes 1, L2 = polynômes 2, L3 = polynômes 3, L4 = Polynômes 4, L5 = Cours - Polynomes et racines (pages du PDF).

## 1. Contradictions entre manuels (les deux versions sont gardées dans le cours)

1. **Polynôme scindé et polynômes constants.** L1 p14 (Déf. 13, n = 0 permis) : tout constant non nul est scindé. L5 p9 : « non nul » (donc constants non nuls scindés). L3 p8 (Déf. 17.11) : « non constant ». L2 p2 et L4 p14 : « produit de polynômes de degré 1 » sans précision. Désaccord sur le statut des constants non nuls.
2. **Diviseur et polynôme nul.** L4 p8 impose B non nul dans la définition de « B divise A » ; L1 p9, L3 p5, L5 p5 n'imposent rien (0 divise 0).
3. **Degré d'une composée.** L4 p8 : « P et Q non nuls ⇒ deg(P∘Q) = deg P × deg Q » ; L5 p4 : hypothèse « Q non constant ».
4. **Nombre de racines.** L2 p2 (Cor. 16.8) : « si le nombre de racines … est supérieur à n + 1 alors P = 0 » ; L1 p12/p14, L3 p11, L4 p12 : « au moins n + 1 ».
5. **Formule de Taylor et polynôme nul.** L4 p11 : « la formule ne convient pas pour le seul polynôme nul » (hypothèse P ∈ 𝕂_n[X]) ; L1 p18, L5 p4 : valable pour tout P ; L3 p4 : « P de degré n ».
6. **Théorème de d'Alembert-Gauss.** L4 p13 énonce « P ∈ ℂ[X] admet autant de racines que son degré » sans hypothèse de non-nullité ; L1, L2, L3, L5 : polynôme non constant.
7. **Cadre des fonctions rationnelles.** L1 p22 travaille avec des fonctions rationnelles x ↦ P(x)/Q(x) ; L2 p3 avec des fractions rationnelles formelles F = P/Q ∈ 𝕂(X) (forme irréductible, zéros, pôles). Les deux définitions sont gardées.
8. **Définition de l'irréductibilité.** L1 p19 : P = AB ⇒ deg A = 0 ou deg B = 0 ; L3 p5, L4 p9 : seuls diviseurs = constants non nuls et associés (L3 écrit « polynômes constants » sans « non nuls »). Formulations différentes, gardées toutes deux.

## 2. Passages illisibles, incomplets ou incohérents

1. L5 p11, exemple « X³ − 3X + 4 » : la démonstration parle des relations coefficients-racines « du polynôme X³ − 2X + 5 » alors que l'énoncé porte sur X³ − 3X + 4 (les valeurs σ₂ = −3, σ₃ = −4 correspondent à X³ − 3X + 4). Retranscrit tel quel.
2. L3 p10, exemple 17.1 : le tableau de la division donne le quotient 2X² + 3X − 1, mais la conclusion écrit « Q = 2X³ + 3X − 1 » (deux fois). Retranscrit tel quel (tableau et conclusion).
3. L3 p5, preuve de la division euclidienne : « des polynômes Q₁, Q₂, R₁ et R₂ de R[X] » (cadre 𝕂[X] partout ailleurs) ; écrit 𝕂[X] par cohérence de notation. L'hérédité applique l'hypothèse « P(n) : polynômes de degré n » à A₁ « de degré ≤ n » : retranscrit sans correction.
4. L5 p9, exemple X³ + 27 : la forme scindée annoncée est « (X − 3)(X − 3e^{iπ/3})(X − 3e^{−iπ/3}) » alors que la démonstration trouve la racine −3 (facteur X + 3 attendu). Retranscrit tel quel.
5. L3 p11, exemple 17.3 : le calcul de P(j) est écrit « 5 + 3α + α² − 2α − 4 = α² + α + 1 = 0 » avec une lettre α non définie (manifestement j) ; écrit avec j (α désigne une racine générique dans le cours).
6. L3 p12, exemple 17.6 : l'angle est noté α (« X² − 2X cos α + 1 ») ; renommé θ (α désigne une racine dans le cours).
7. L2 p4-5 : la division posée de X⁴ − 5X³ + 6X − 2 par X² − 2 est manuscrite (OCR illisible) ; lue à l'image et retranscrite.
8. L3 p12, exemple 17.6 : en plus de θ pour P₃, l'angle de la forme trigonométrique de z dans la factorisation de X⁴ + 1 est noté φ pour ne pas réutiliser θ.
9. L1 p27, Prop. 46 : « R₁, …, R_p des polynômes irréductibles de degré 2 » alors que le produit porte sur j de 1 à q ; retranscrit tel quel (R₁, …, R_p).
10. L1 p27, Prop. 45 : multiplicités notées r₁, …, r_p dans le manuel ; notées m₁, …, m_p (notation du cours pour les multiplicités).
11. L2 p7, exemple X⁴ + X² + 1 : l'appariement des racines retenu par le manuel n'est pas celui des racines conjuguées ; retranscrit tel quel (lu à l'image).
12. Compilation : avertissement de police « Latin Modern Roman, petites capitales indisponibles » (forme TU/LatinModernRoman/m/sc absente de l'installation locale) ; sans incidence sur le texte, dépend de la machine.

## 3. Énoncés complétés selon la RÈGLE N°3

1. Théorème « Divisibilité dans ℂ[X] de polynômes réels » (L5 p6) : ajout de « A ≠ 0 » (la preuve effectue la division euclidienne de B par A).
2. Intégrité (L1 Prop. 9, L4, L5) : énoncé mixte avec l'équivalence « AB = 0 ⟺ (A = 0 ou B = 0) » (L4) et l'implication (L1, L5).
3. Proposition « Factorisation par des racines distinctes » : énoncé mixte de L1 Prop. 15 (implication, p ∈ ℕ*) et L4 (équivalence « ssi »).
4. Théorème « Factorisation par les racines » : énoncé mixte de L1 Prop. 20 (ordres « au moins mᵢ », P quelconque) et L5 (P non nul, multiplicités exactes, conséquence Σmᵢ ≤ deg P).
5. Corollaire « Détermination par la fonction polynomiale » : fusion de L1 Cor. 18 et du théorème d'identification de L5 (injectivité de P ↦ P̃).
6. Relations coefficients-racines : cadre précisé « scindé sur 𝕂 » (L4) au lieu de « ∈ ℂ[X] » (L5).
7. Caractérisation de la multiplicité : énoncé mixte L1 Cor. 36 / L2 16.7 / L3 17.9 (trois assertions équivalentes) / L4 / L5 (r ∈ ℕ, P non nul).
8. Dérivée d'une composée (L3, L5) et dérivée formelle : aucune hypothèse ajoutée.

## 4. Exemples sans correction dans les manuels

Les exemples ci-dessous sont retranscrits sans solution, comme dans les manuels (aucune correction inventée) :
1. L4 p12 : « deg P ≤ 4 et P admet 0, 1, 6, 7, 12 pour racines, donc P = 0 » : conclusion donnée sans rédaction.
2. L5 p8 : « P(n) = n³ − n² + 1 pour tout n ∈ ℕ, donc P = X³ − X² + 1 » : conclusion donnée sans rédaction.
3. L1 p22 : exemples 17 à 20 (fonctions rationnelles) donnés sans justification (constats).
4. L1 p25, remarque sur Q′/Q dans le cas scindé général : renvoyée à un exercice du manuel, non corrigé dans le cours.
5. L5 p13 : « M³ − 2M² − I₃ = 0 après calcul » et « X² − tr(M)X + det(M) annule M » : vérifications laissées au lecteur dans le manuel.

## 5. Changements de notation

1. Partie VI : Q désigne le dénominateur d'une fonction rationnelle (notation commune aux manuels), alors qu'ailleurs Q désigne le quotient d'une division euclidienne ; le quotient de P par Q y est E. Indiqué dans le cours.
2. Partie VII : la matrice notée A dans L5 est notée M (A désigne un polynôme dans le reste du cours).

## 6. Figures

Toutes les figures ont pu être écrites en LaTeX (aucun renvoi « figure non reproduite ») :
1. Divisions euclidiennes posées (L1 p10, L2 p5, L3 p10) : tableaux (array).
2. Tableaux de Horner (L4 p6, p10) : tableaux.
3. Graphe de l'interpolation de Lagrange de x ↦ sin(xπ/2) (L5 p12) : redessiné en TikZ/pgfplots (Figure 1).
4. L1 Ex. 13 (degré 1 ⇒ irréductible) : présenté comme Propriété avec sa preuve, la proposition 42 du manuel s'y référant.

## 7. Écarts avec le style de main.tex (main.tex prioritaire, conservé)

1. main.tex place un \clearpage après les attendus et entre chaque partie du corps : le prompt interdit les sauts de page dans le corps (sauf titre, sommaire, annexes). Le style de main.tex est conservé.
2. main.tex numérote les définitions, théorèmes, propositions, corollaires, lemmes, propriétés avec un compteur commun (conforme au prompt) et les méthodes avec un compteur M séparé (conforme).
3. main.tex est en 10 pt avec en-tête « Chapitre : Polynômes » à gauche et le nom de l'auteur à droite : conservé tel quel.
4. Les annexes de main.tex sont des \section* ajoutées au sommaire avec des sous-titres « Partie … — … » au niveau subsection : conservé.

## 8. Contenus hors programme PTSI (gardés, règle d'exhaustivité)

- Construction de 𝕂[X] (L1 p3, L5 p1) ; valuation (L4) ; relations coefficients-racines de degré 3 et générales (L4 p14 « hors programme », L5) ; interpolation de Lagrange (L5) ; polynômes annulateurs d'une matrice et 𝔽_p[X] (L5, partie VII) ; théorèmes généraux de DES (L1 p27, « hors programme »).
