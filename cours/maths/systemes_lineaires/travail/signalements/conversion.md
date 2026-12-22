# Signalements — conversion (maths / systemes_lineaires)

- L2 : PDF scanné (aucun texte). Les 11 pages ont été relues en image et transcrites à la main (LaTeX simple). Aucune page illisible.
- L2 p. 2 : le théorème 5.2 écrit « (T) » au lieu de « (S) » ; la définition du rang écrit « (E) » au lieu de « (S) ». Recopié tel quel.
- L2 p. 6 : opération de l'étape 3 écrite avec « a_{i_1}^{(1)} » (probablement a_{i,1}^{(1)}). Recopié tel quel.
- L2 p. 9 : annotation « L1 ↔ L1 » sur la 3e ligne (probablement L3 ↔ L1). Recopié tel quel.
- L1 et L3 : texte extrait automatiquement, aucune page signalée douteuse par le script. Dans L1, certains symboles mathématiques sortent en caractères parasites (ex. « ! » ou « % » pour Σ, « = » à la place de « ≠ » par endroits, « Ŝ » pour le système réduit) ; à garder en tête pour les agents suivants.
- L1 p. 28 : page entière gardée ; seule la proposition 12 relève de la partie II.

## Corrections de symboles

Relecture en image : L1 pages PDF 11, 12, 13, 14, 28 (5 pages) ; L3 pages 1 à 10 (10 pages, fractions, racines, déterminants et accolades du texte extrait étaient aplatis). L2 non relu.

| Fichier | Page | Avant | Après |
|---|---|---|---|
| L1 | 11 | `%` | Σ (somme sur j) |
| L1 | 12 | `!` (×2) | Σ (AX = Σ xj Cj, et la solution) |
| L1 | 12 | `"` … `#` | accolades { X1 + H \| H ∈ S0 } |
| L1 | 13 | `%` dans le texte | (S̃) restitué (système à p − 1 inconnues, 2 occurrences) |
| L1 | 13-14 | `!` | puces ⋆ |
| L1 | 14 | `%` `&` `'` `(` | parenthèses de (∗) |
| L1 | 28 | `"=` | ≠ (3 occurrences) |
| L1 | 28 | `!` | (S̃) (proposition 12, 8 occurrences ; sous-accolades = bi, = bj notées entre parenthèses) |
| L1 | 28 | `&` / `'` `(` | Σ (prop. 16) et ((AB)ᵀ)ᵀ |
| L3 | 1 | `p` au-dessus de `x = y` | x = √y |
| L3 | 2-3 | fractions aplaties (`12 − 23 x`, `25`, `− 21`, `27 x`…) | fractions écrites a/b (ex. 1/2 − (3/2)x, 3/25, 8/25, 17/10 x − 1/10) |
| L3 | 2-3 | `a0 x + b0 y + c 0 z = d 0`, `§ … ª` | a′x + b′y + c′z = d′, accolades d’ensemble |
| L3 | 3 | déterminants et quotients de Cramer aplatis | \|a b; c d\| (lignes séparées par « ; »), quotients explicites |
| L3 | 4 | matrices, A⁻¹, `t 21−1`, `6=` | matrices (a b; c d), 1/(t² − 1), ≠ |
| L3 | 4-5 | mini-exercices et systèmes entrelacés | systèmes { … ; … } séparés |
| L3 | 5 | systèmes des exemples 4, 5 (opérateurs `+ =` décalés) | systèmes réalignés |
| L3 | 6-7 | `6=` (×5), systèmes entrelacés, `− 13 L2`, `14 L3`, `12 L3` | ≠, systèmes séparés, −(1/3)L2, (1/4)L3, (1/2)L3 |
| L3 | 8 | `x1 −2x2 2x4` | x1 − 2x2 + 2x4 = −8 |
| L3 | 9 | mini-exercices 2 entrelacés, `(S 0 )` | systèmes séparés, (S′) |

Note : les accolades de systèmes et les matrices sont écrites en notation linéaire lisible (`{ … ; … }`, `(a b; c d)`) ; elles sont à recomposer en LaTeX à la rédaction. Dans L1 p. 14, « solution de (S) » (dernière phrase de la partie pivot) est bien un (S) dans le manuel : laissé tel quel.

## Reconversion du 22/12/2026
L2 retranscrit en entier depuis les images (11 pages, aucune illisible). L1 et L3 : versions corrigées ci-dessus conservées.

ERREUR | R1 | — | L2 p.1 | « sonts dits équivalents » | sont | coquille
ERREUR | R2 | — | L2 p.2 | « coefficients diagonaux de (T) » | (S) | le système est nommé (S)
ERREUR | R3 | — | L2 p.2 | « rang du système (E) » | (S) | le système est nommé (S)
ERREUR | R4 | — | L2 p.7 | « L3 ← (1/2)(L2 − L3) » puis « L4 ← L4 − 3L2 » | à vérifier | opérations groupées en une seule étape
ERREUR | R5 | — | L2 p.9 | « L1 ↔ L1 » | L3 ↔ L1 | troisième ligne de l'échange
ERREUR | R6 | — | L2 p.11 | « L3 ← L2 − 3L3 » | à vérifier | numérotation des lignes après l'échange
