# Notations fixées — Polynômes (PTSI)

Choisies parmi les notations des manuels L1 à L5. Appliquées au corps du cours et aux Annexes A, B, C.

## Objets

| Objet | Notation fixée | Variantes des manuels renommées |
|---|---|---|
| Corps de base (ℝ ou ℂ) | 𝕂 (`\K`) | IK (L1), K |
| Indéterminée | X | T (L5, mention) |
| Ensemble des polynômes | 𝕂[X] | — |
| Polynômes de degré au plus n | 𝕂_n[X] | — |
| Polynômes génériques (opérations, divisibilité) | A, B, C | P, Q, R (L3, L5) dans les propriétés algébriques |
| Polynôme étudié seul (racines, dérivation, factorisation) | P | A (L1) |
| Second polynôme quand P est déjà utilisé | Q | B (L1), O (OCR de L4) |
| Division euclidienne | A = BQ + R : A dividende, B diviseur, Q quotient, R reste | — |
| Cofacteur dans P = (X−α)^m Q | Q (c'est le quotient de P par (X−α)^m) | B (L1) |
| Coefficients de P (ou A), de Q (ou B), du produit | a_k, b_k, c_k | p_k, s_k, q_k (L1, Prop 1 : renommés c_k etc.) |
| Degré (entier) | n (deg P = n) ; m pour un second degré | d (L5), b (L4) |
| Coefficient dominant dans une forme factorisée | a_n | λ (L1, L3), a (L5, L2) |
| Scalaires de 𝕂 dans une combinaison linéaire | λ, μ | — |
| Point d'évaluation, racine | α | a (L1, L3, L4), λ (L5), x_0 (L4, Horner) |
| Racines distinctes | α_1, …, α_p | β_k (L1), λ_i (L5), a_i (L3) |
| Racines comptées avec multiplicité (polynôme scindé de degré n) | α_1, …, α_n | x_i (L2), λ_i (L5) |
| Multiplicités | m_1, …, m_p (m ordre d'une racine) | r_k (L1), k_i (L3), p_i (L2, L4) |
| Ordre (entier) dans « ordre au moins r », dérivées successives | r | p, k (L1, L4) |
| Facteurs irréductibles réels de degré 2 | X² + β_j X + γ_j, j ∈ ⟦1, q⟧, exposants s_j | Q_j (L3) |
| Fonction polynomiale associée (quand on la distingue) | P̃ | P (L1, L3, L4) |
| Dérivées | P′, P″, P^(r) ; convention P^(0) = P | — |
| Fonctions symétriques élémentaires | σ_1, …, σ_n | — |
| Somme et produit (degré 2) | s, p | S, P (L4) renommés s, p |
| Polynômes de Lagrange | L_1, …, L_n ; points x_1, …, x_n ; valeurs y_1, …, y_n | — |
| Fonction rationnelle | f, x ↦ P(x)/Q(x) (dans la partie VI uniquement, voir ci-dessous) | — |
| Partie entière, reste | E, R | — |
| Pôles | α_1, …, α_p | a_i (L2) |
| Coefficients de la DES | λ_k (indicés) ; λ_{k,ℓ} pour un pôle multiple | a_i (L2), a, b, c (exemples, conservés dans les exemples) |
| Matrice carrée (partie VII) | M ∈ ℳ_n(𝕂) | A (L5) — renommée pour ne pas confondre avec le polynôme A |
| Nombre premier, corps fini (partie VII) | p, 𝔽_p | — |
| Polynôme annulateur (partie VII) | Π | Π (L5) |

## Variables muettes

| Usage | Lettre |
|---|---|
| Indice de sommation des coefficients | k |
| Indices secondaires (produit de Cauchy, doubles sommes) | i, j |
| Indice des racines distinctes / des facteurs | k (ou i dans un produit) |
| Indice des facteurs de degré 2 | j |
| Exposant dans les DES générales (λ_{k,ℓ}, a_{j,ℓ}, b_{j,ℓ}) | ℓ |

## Conventions typographiques

- ⟦1, n⟧ (`\intn{1}{n}`), ⩽, ⩾ (redéfinis dans main.tex), deg P écrit `\deg(P)` ou `\deg P` (forme `\deg(P)` retenue).
- Bornes toujours écrites dans les Σ et Π.
- Règle exceptionnelle signalée : dans la partie VI, Q désigne le dénominateur d'une fonction rationnelle (notation de tous les manuels) ; le quotient de la division euclidienne de P par Q y est noté E (partie entière). Signalé dans signalements.md et dans le cours (« Dans cette partie, on note… »).
