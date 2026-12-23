# Corrections

Fichiers relatifs à `latex/`. Les lignes ERREUR en double entre fichiers de signalements sont regroupées.

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R13 | preuves/I.tex | L1 p6 | or u = id_E ∈ L(E) | or u − λ id_E ∈ L(E) | la ligne précédente écrit Ker(u − λ id_E) |
| 2 | R13 | preuves/I.tex | L1 p6 | … = x·(αx+βx') | … = λ·(αx+βx') | étape précédente α·λx + β·λx' |
| 3 | R15 | preuves/I.tex | L1 p7 | ⟺ E_λ(u) = (0_E) | ⟺ E_λ(u) ≠ {0_E} | contredit l'énoncé prouvé |
| 4 | R23 | corps/I.tex | L1 p8 (et p11) | O_{n−q} ; R ∈ M_{n−q,q}(K) | O_{n−q,q} ; R ∈ M_{q,n−q}(K) (mention ajoutée) | λI_q est carré d'ordre q |
| 5 | R26 | preuves/I.tex | L1 p19 | donc hx = λx ; Sp(u) (2 fois) ; u(x) = κx | donc κx = λx ; Sp(h) ; h(x) = κx | l'endomorphisme étudié est h, de rapport κ |
| 6 | R27 | preuves/I.tex | L1 p19 | λx = λx × λx | λx = λ²x | ligne suivante (λ − λ²)x = 0_E |
| 7 | R27 | preuves/I.tex | L1 p19 | ∀x ∈ F, p(x) = λx ; Sp(u) (2 fois) | ∀x ∈ F, p(x) = x ; Sp(p) | p est la projection sur F |
| 8 | R32 | exemples/I.tex | L5 p8 | une symétrie, c'est-à-dire un endomorphisme qui vérifie u² = −u | un endomorphisme qui vérifie u² = −u (mention ajoutée) | une symétrie vérifie s² = id (L6 p5) |
| 9 | R35 | exemples/I.tex | L1 p20 | E_λ(∂) = 1 | dim E_λ(∂) = 1 | E_λ(∂) est un espace vectoriel |
| 10 | R35 | exemples/I.tex | L2 p3 | Ker(φ − λ id_E) | Ker(∂ − λ id_E) | l'exemple porte sur la dérivation (ψ dans L2), pas sur φ |
| 11 | R36 | exemples/I.tex | L1 p20-21 | méthode 3, sous d ≠ 0 : « ⟺ λ = 0 et deg Q = 0 ⟺ λ = 0 et Q = a_0 » | d a_d = 0 impossible : aucune solution pour d ≠ 0 ; les solutions sont les constantes (d = 0), avec λ = 0 | a_d ≠ 0 |
| 12 | R45 | preuves/I.tex | L5 p5 | famille de n−1 vecteurs | famille de r−1 vecteurs | la récurrence porte sur r |
| 13 | R64 | exemples/II.tex | L1 p24 | (1I_3 − A)V = 0 | (−1I_3 − A)V = 0 | la ligne suivante calcule −1I_3 − A |
| 14 | R64 | exemples/II.tex | L1 p24 | donc −1 n'est pas valeur propre | donc −1 est bien valeur propre | la trace donne λ = −1 et la suite trouve dim E_{−1}(A) = 1 |
| 15 | R69 | preuves/II.tex | L2 p4 | dernière ligne du déterminant : a_{n,n−1} | −a_{n,n−1} | déterminant de XI_n − A |
| 16 | R69 | preuves/II.tex | L1 p10 | somme des (−1)^{i+n} a_{i,n} Δ_{i,n} | somme des (−1)^{i+n} (−a_{i,n}) Δ_{i,n} | la dernière colonne contient −a_{i,n} |
| 17 | R76 | exemples/II.tex | L1 p21 | polynôme caractéristique de u ; χ_u (conclusion) | de f ; χ_f | l'exemple porte sur f |
| 18 | R77 | exemples/II.tex | L1 p21 | χ_u(X) = (X−1)(X+i)(X−i) | χ_g(X) = … | l'exemple porte sur g |
| 19 | R99 | corps/II.tex | L2 p5 (définition L5 p12) | (i) Q = (X−λ)^m Q_1 ; (ii) Q(λ) = … = Q^{(m−1)}(λ) = 0 | (i) … et Q_1(λ) ≠ 0 ; (ii) … et Q^{(m)}(λ) ≠ 0 (mention ajoutée) | multiplicité définie dans le même encadré comme le plus grand entier ; sinon on n'a que « au moins m » |
| 20 | R109 | preuves/II.tex | L1 p11 | bloc X − λ | (X − λ)I_q | la matrice de u a pour bloc λI_q |
| 21 | R111 | exemples/II.tex | L1 p23 | m_{−1}(h) = 2, m_1(h) = 1 | m_1(h) = 2, m_{−1}(h) = 1 | χ_h = (X−1)²(X+1) |
| 22 | R121 | preuves/III.tex | L1 p23 | F et G sous-espaces vectoriels de G | de E | F ⊕ G = E |
| 23 | R121 | preuves/III.tex | L1 p23 | B_G = (g_{q+1}, …, g_q) | (g_{q+1}, …, g_n) | dim G = n − q |
| 24 | R141 | exemples/III.tex | L1 p25 | passage au 3e déterminant sans opération indiquée | opération C_2 ← C_2 + C_3 indiquée | le 3e déterminant s'obtient par cette opération, avant le développement selon ℓ2 |
| 25 | R146 | corps/IV.tex | L1 p17 | cas matriciel : χ_u est scindé sur K | χ_A est scindé sur K (mention ajoutée) | l'énoncé porte sur A et écrit χ_A(X) |
| 26 | R154 | preuves/IV.tex | L2 p9 | P_1^{−1} B P_1 | P_1^{−1} S P_1 | T_1 = P_1^{−1} S P_1 |
| 27 | R160 | exemples/IV.tex | L1 p25 | base de R³ | base de R² | A est de taille 2 |
| 28 | R161 | corps/IV.tex | L2 p11 | racine triple, dim E_λ = 2 : diagonale λ_1, λ_2, λ_2 | λ, λ, λ (mention ajoutée) | λ est racine triple |
| 29 | R161 | corps/IV.tex | L2 p11 | plus délicate et sera abordée en fin de chapitre | plus délicate (mention ajoutée) | renvoi vers un passage inexistant (signalé par la rédaction) |
| 30 | R167 | preuves/V.tex | L2 p14 | λ_1, …, λ_n ∈ K | λ_1, …, λ_ℓ ∈ K | la matrice diagonale est de taille ℓ |
| 31 | R173 | exemples/V.tex | L1 p26 | C_1 − 2C_2 + C_3 = 0 ; E_5(A) = Vect(1, −2, 1) ; 3e colonne de P : (1, −2, 1) | C_1 + 2C_2 + C_3 = 0 ; Vect(1, 2, 1) ; (1, 2, 1) | (5I_3 − A)(1,2,1) = 0 ; la suite du calcul utilise 2 |
| 32 | R173 | exemples/V.tex | L1 p26 | première ligne de 2P^{−1} : (2, −1, 1) (3 occurrences) | (1, −1, 1) | A^0 = I_3 |
| 33 | R173 | exemples/V.tex | L1 p26 | dernière ligne de PD^k : (5^k, 3^k, 5^k) | (3^k, 3^k, 5^k) | produit P D^k |
| 34 | R173 | exemples/V.tex | L1 p26 | A^k, coefficient (1,1) : 2×3 + 5^k | 3^k + 5^k | k = 0 : I_3 ; k = 1 : A |
| 35 | R173 | exemples/V.tex | L1 p26 | A^k, coefficient (3,1) : −3 + 5^k | −3^k + 5^k | k = 0 : I_3 ; k = 1 : A |
| 36 | R175 | exemples/V.tex | L1 p27 | dernière matrice : (1,3) vide, (3,3) = 0 | (1,3) = k2^{k−1} + k(k−1)/2 · 2^{k−2} ; (3,3) = 2^k | matrice précédente |
| 37 | R176 | preuves/V.tex | L2 p13 | A admet deux racines simples | A admet deux valeurs propres simples | ce sont les racines de χ_A |
| 38 | R183 | corps/V.tex | L2 p16 | U = (y, y', …, y^{(n−1)}) | U = (x, x', …, x^{(n−1)}) (mention ajoutée) | l'équation porte sur x |
| 39 | R184 | preuves/V.tex | L2 p17 | donc y(t) = (γ_1 t + γ_2)e^{λt} | donc w_1(t) = … | système en w_1, w_2 |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R7 | corps/I.tex | L1 p5 | tout vecteur de Vect(x) est un vecteur propre | inchangé | non recopié (version de L5 retenue, correcte). Correction proposée : « tout vecteur non nul » |
| 2 | R52 | corps/II.tex | L1 p12 | l'ensemble des vecteurs propres… est appelé sous-espace propre | inchangé | non repris (formulation L6/L3 retenue, correcte) |
| 3 | R64 | exemples/II.tex | L1 p24 | A serait (éventuellement) semblable à 4I_3 : impossible | inchangé | il faudrait réécrire l'argument (il suppose A diagonalisable), pas une correction minimale ; la conclusion est juste. Correction proposée : la trace donne λ = −1 ≠ 4 |
| 4 | R176 | corps/V.tex, preuves/V.tex | L2 p13 | racine double λ, sans condition | inchangé | ajouter une hypothèse changerait l'énoncé, et aucune source ne la donne. Correction proposée : supposer c ≠ 0 (λ ≠ 0) ; pour b = c = 0 la formule est fausse |
| 5 | R173 | exemples/V.tex | L1 p26 | P^{−1} = 1/(−2) · [(−2, −(−1), −1) ; (−2, 0, −2) ; (−1, −1, 1)] | inchangé | repéré pendant la correction, sans ligne ERREUR : cette matrice intermédiaire ne donne pas la forme 1/2 qui suit. Correction proposée : [(−1, −(−1), −1) ; (2, 0, −2) ; (−1, −1, 1)] |
| 6 | R1 | methodes/I.tex | L6 p10 | On établir ensuite | inchangé | déjà écrit « on établit » dans le cours |
| 7 | — | preuve par récurrence | L1 p9 | Alors (x_1+…+x_{m+1}) = 0_E | inchangé | passage non recopié dans le cours |
| 8 | — | — | L1 p11 | k ∈ ⟦1; , n⟧ | inchangé | passage non présent dans le cours |
| 9 | — | corps/II.tex | L1 p12 | parenthèse manquante | inchangé | déjà correct dans le cours |
| 10 | — | corps/I.tex, preuves/I.tex | L1 p8 | « ce qu'appartient à » | inchangé | déjà reformulé correctement |
| 11 | — | — | L1 p17 | GL_p puis GL_n | inchangé | notation non présente dans le cours |
| 12 | — | exemples/II.tex | L1 p22 | expression répétée deux fois | inchangé | répétition absente du cours |
| 13 | — | — | L2 p6 | χ_M au lieu de χ_u | inchangé | passage non présent dans le cours |
| 14 | — | corps/IV.tex | L2 p11 | indice de nilpotence : « entiers p » au lieu de k | inchangé | déjà correct (ν) |
| 15 | — | corps/V.tex | L2 p13 | théorème 6.32 : « l'équation » non définie | inchangé | l'énoncé du cours définit l'équation caractéristique |
| 16 | — | corps/V.tex, preuves/V.tex | L2 p15 | C_i ∈ R puis C_i ∈ K | inchangé | déjà cohérent (γ_i ∈ K) |
