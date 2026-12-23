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
