# Signalements : systemes_lineaires

## Partie I

# Signalements — partie I (agent 3)

25 lignes traitées (R1 à R25).

## Énoncés complétés
- R1 | latex/corps/I.tex | L3 p.4 (Définition 1) | « nombres réels donnés » remplacé par « éléments de 𝕂 donnés », ajout de « Soit p ∈ ℕ* » | cadre 𝕂 d'après la remarque de L3 p.4-5, L1 p.11, L2 p.1 et décision D1.
- R4 | latex/corps/I.tex | L1 p.11, L2 p.1, L3 p.5 | ajout de « Soit n, p ∈ ℕ* » | L3 p.5 (« Soit n ⩾ 1 ») et contexte (n équations, p inconnues).
- R8 | latex/corps/I.tex | L3 p.5 (Définition 3) | « nombres réels » remplacé par 𝕂 ; solution notée (x_1, …, x_p) au lieu de (s_1, …, s_p) | cadre 𝕂 (L1, L2) ; notations.md.
- R16 | latex/corps/I.tex | L1 p.11 | hypothèses « (S) de coefficients (a_{i,j}) et de second membre (b_1, …, b_n) » explicitées avant les notations A, X, B | contexte de L1.
- R19 | latex/corps/I.tex | L1 p.12 | énoncé écrit en équivalence ⟺ (« si, et seulement si ») comme dans L1 | la version du programme ne donne que « si ».

## Changements de notation locaux
- I.C.1 : lettres sans indices a, b, e, c, d, f (droites) et a, b, c, d, a′, b′, c′, d′ (plans), annoncées par « Dans la suite, on note… ».
- (S_0) au lieu de (S_o) (L2) ; 𝒮 et 𝒮_0 au lieu de S, S_0 (L1) ; solution (x_1, …, x_p) au lieu de (s_1, …, s_p) (L3).

## Contradictions
Aucune dans la partie I.

## Passages illisibles / exemples sans correction
Aucun. (Les mini-exercices de L3 des p.4 et p.6 ne sont pas dans les lignes de la partie I.)

## Figures à extraire
FIGURE | corps/I.tex | R21 | I.C.1 | juste après la remarque sur les droites du plan (liste des trois cas, R20) | L3 p.2 | Deux droites D_1 et D_2 du plan (Oxy) : sécantes (gauche), parallèles (centre), confondues D_1 = D_2 (droite).

## ERREUR
Aucune erreur repérée dans les passages de la partie I.

## Autres remarques
- Aucune preuve dans les sources pour les lignes de la partie I : `preuves/I.tex` ne contient qu'un commentaire.
- R12 (solution triviale) : justification donnée en une phrase dans les sources, recopiée dans l'énoncé, pas de principe ni de renvoi.
- R24 : la méthode est décrite brièvement dans le corps (encadré) et rédigée en méthode M dans l'Annexe C.
- `attendus.tex` : composé à partir de la section c) du programme (travail/programme_chapitre.md, lue en partie) ; à compléter par les parties suivantes si besoin.

## Partie II

# Signalements — partie II

ERREUR | R32 | preuves/II.tex | L1:p12 | « X_0 ∈ M_{n,1}(𝕂) » et « pour tout X ∈ M_{n,1}(𝕂) » (recopié tel quel) | M_{p,1}(𝕂) (X a p lignes) | « Démonstration. Il s'agit de prouver que si X_1 ∈ M_{n,1}(IK) … »

ÉNONCÉS COMPLÉTÉS
- R27 | L2:p3 (Prop. 5.5), L3:p6 (Th. 1) | ajout : cadre « (S) de n équations à p inconnues à coefficients dans 𝕂 » | L3 est écrit pour ℝ, transposé à 𝕂 (décision D1) ; fusion des deux sources, aucune preuve dans les sources (L3 renvoie au chapitre « Matrices »), donc ni principe ni renvoi.
- R30 | L2:p3 (Prop. 5.6) | ajout : « 𝒮_0 ⊂ 𝕂^p », 𝕂 pour λ, système (S_0) nommé | précisions déduites du contexte (x ∈ 𝕂^p). Aucune preuve dans les sources.
- R31 | L1:p12 (Prop. 11), L2:p3 (Prop. 5.7) | énoncé mixte : écriture matricielle AX = B (L1), hypothèse « compatible » (L2), équivalence explicite (L2) ; ∀X ∈ M_{p,1}(𝕂) ajouté | L1 n'écrit pas « compatible » (impliqué par l'existence de X_1) ; décision D2.

CHANGEMENT DE NOTATION / IDENTIFICATION
- II.C : phrase ajoutée « on identifie une p-liste de 𝕂^p et la colonne correspondante de M_{p,1}(𝕂) » pour passer de L2 (p-listes, II.B) à L1 (colonnes, II.C). Non présente telle quelle dans les sources.
- Renommages : X_1 → X_0, H → Y, S → 𝒮, (S_o) → (S_0) (notations.md).

EXEMPLES SANS CORRECTION
- R29 | exemples/II.tex | mini-exercices 1 à 4 de L3:p6 : aucune correction dans la source.

FIGURES : aucune.
PASSAGES ILLISIBLES : aucun.
CONTRADICTIONS : aucune.

## Partie III

# Signalements — partie III

ERREUR | R39 | corps/III.tex | L2:p2 (Th. 5.2) | « tous les coefficients diagonaux de (T) sont non nuls » | « de (S) » | le théorème porte sur le système (S)
ERREUR | R43 | corps/III.tex | L2:p2 (vocabulaire) | « r s'appelle le rang du système (E) » | « du système (S) » | le système échelonné étudié est (S)

CONTRADICTION TRAITÉE
- C1 | R41, R42 | corps/III.tex | deux définitions de « échelonné » gardées (titres distincts) + remarque « le programme officiel est silencieux ».

ÉNONCÉS COMPLÉTÉS
- R33 | L2:p1 (Th.-déf. 5.1), L3:p7 (§ 3.2) | cadre « (S) de n équations à p inconnues sur 𝕂, lignes L_1…L_n » ; λ ∈ 𝕂 (L3 écrit pour ℝ, D1) ; noms échange / dilatation / transvection | noms du programme et de L1 ; aucune condition i ≠ j ajoutée pour l'échange (absente des sources).
- R34 | L1:p12 (Prop. 12), L2:p1, L3:p7 | cadre sur 𝕂, « (S′) équivalent, c'est-à-dire même ensemble de solutions » | rappel de la définition d'équivalence (L2:p1).
- R36 | L2:p4 | « avec un coefficient non nul », forme αL_i + Σ_{j≠i} λ_j L_j, α ≠ 0 | la source dit seulement « pourvu que L_i figure dans cette combinaison » ; avec un coefficient nul le système ne serait pas équivalent ; déduit des opérations élémentaires combinées (dilatation puis transvections).
- R38 | L2:p2 | condition du triangulaire inférieur « a_{i,j} = 0 dès que i < j » | « de façon analogue » dans la source.
- R42 | L3:p6 | cadre « (S) de n équations à p inconnues sur 𝕂 » | décision D1 / énoncé à compléter.
- R43, R46 | L2:p2 | renvoi explicite à la définition R41 (« écrit sous la forme de la définition… ») | le vocabulaire et le théorème 5.3 ne valent que pour la forme de L2.
- R47 | L2:p5 | rédaction en liste numérotée du texte de la méthode 5.2 ; renvoi à la méthode de remontée (R40).

OBSERVATION (non corrigée) : R42, lue à la lettre, n'admet pas deux lignes entièrement nulles à gauche (« croît strictement ») alors que R41 admet plusieurs équations 0 = b_i ; aucun exemple de L3 ne traite ce cas.

CHANGEMENTS DE NOTATION : λ_i, λ_j (L2) et µ (L1) → λ ; (S̃) → (S′) ; (S_o) → (S_0) ; solutions des exemples notées 𝒮_1, 𝒮_2, 𝒮_3 (S_i dans L2 désigne aussi les systèmes ; ici 𝒮 pour les ensembles de solutions, comme notations.md).

EXEMPLES SANS CORRECTION : aucun (R37, R44, R45, R48 corrigés dans les sources).
FIGURES : aucune.
PASSAGES ILLISIBLES : aucun.
NOTE : passages.md contient aussi des extraits d'autres parties (L1:p12 Prop. 11, L1:p28 P_{i,j}A et Prop. 16, L3:p6 Th. 1 et mini-exercices, L2:p4 substitution) : non traités ici, ils relèvent d'autres lignes du tableau.

## Partie IV

# Signalements — partie IV (Algorithme du pivot de Gauss)

Lignes traitées : R49 à R60 (12 lignes).

## ERREUR (recopiées telles quelles dans le cours)
ERREUR | R50 | methodes/IV.tex | L1:p14 | « avec (x_2,…,x_p) solution de (S) » (dernière phrase de l'encadré sur l'ensemble des solutions) | « solution de (Ŝ) » | la phrase précédente et la formule (∗) disent « solution de (Ŝ) » [identification de E4 faite d'après le passage ; à confirmer avec le signalement du lecteur]
ERREUR | R51 | methodes/IV.tex | L2:p6 | « L_i ← L_i − a_{i_1}^{(1)}/a_{1,1}^{(1)} L_1 » | « a_{i,1}^{(1)} » | indice mal écrit (E5)
ERREUR | R55 | methodes/IV.tex | L2:p7 | « (S) » désigne le système échelonné (étapes 1 et 2) | « (S_e) » | (S) est le système de départ (E6)

## Contradictions
Aucune dans cette partie.

## Énoncés complétés
- R49 | L2:p3 | ajout : « Soit (S) … à coefficients dans 𝕂 » (cadre) | corps de base 𝕂 partout (D1).
- R59 | L3:p9 | ajout : cadre (n, p, 𝕂), hypothèse « p > n », et ℝ remplacé par 𝕂 | D1 (L3 écrit pour ℝ, transposé à 𝕂 par sa propre remarque).

## Notes
- R59 : la seule justification des sources est une phrase de L3 p. 9 ; elle est reproduite telle quelle en Annexe A, avec un principe d'une ligne composé à partir d'elle.
- R50 : mention « version du programme » reprise de la colonne « décision » (programme_1.md non relu).
- R55 : renvoi à la méthode R47 par `me:R47` (étiquette supposée ; la méthode R47 est dans la partie III, non relue). À vérifier au contrôle.
- R52 : ajout de « (dans les exemples, ils sont indiqués en gras) » à la place de « ils seront indiqués en gras ici » (L2:p6).
- R57 : renvoi de L1 à l'exercice 19.1 non reproduit (D6).
- R53 : méthode composée à partir de la seule description sur exemple de L3 p. 8-9 ; l'exemple détaillé est R54.

## Exemples sans correction
- R58 (mini-exercices 1 à 5, L3:p9-10) : aucune correction dans la source (D5). Exercices gardés sur ℝ comme dans la source.

## Figures à extraire
Aucune.

## Changements de notation
Annoncés dans le cours (corps/IV.tex, « Dans la suite de cette partie, on note… ») : i_0, ã, b̃, â, b̂, (S̃), (E), (Ŝ) (L1) ; a_{i,j}^{(k)}, b_i^{(k)}, (S^{(k)}), (S_e) (L2, « (E) » de L2 renommé (S_e), D7).

## Partie V

# Signalements — partie V (Systèmes de Cramer)

Lignes traitées : R26, R61 à R67 (8 lignes).

## ERREUR
Aucune.

## Contradictions
Aucune dans cette partie.

## Énoncés complétés
- R64 | L3:p3 | ajout : cadre (a, b, c, d, e, f ∈ 𝕂, ℝ remplacé par 𝕂 selon D1), unicité de la solution précisée ; la phrase « Notez que… » est placée dans une remarque | D1, énoncé à compléter.
- R66 | L3:p3-4 | ajout : cadre (coefficients dans 𝕂), Y renommé B | décision du lecteur.

## Exemples sans correction
- R26 | L3:p4 | mini-exercices sans correction (D5).

## Figures à extraire
Aucune.

## Notes
- R61 : mention de la formulation du programme ajoutée en remarque (D4), à partir de la colonne « décision » (programme non relu).
- R62, R63 : aucune preuve dans les sources ; ni principe ni renvoi.
- R63 : (S_o) de L2 renommé (S_0).
- Changement de notation local annoncé : a, b, c, d, e, f en V.B.
- R65 et R67 : paramètre t réel conservé, comme dans L3.

## Partie VI

# Signalements — partie VI (systèmes à paramètres et applications géométriques)

Lignes traitées : R68 à R78 (11). Aucune contradiction, aucun énoncé complété, aucune preuve (aucune preuve dans les sources de cette partie : `preuves/VI.tex` reste vide).

ERREUR | R71 | exemples/VI.tex | L2 p. 9 | opération annotée « L_1 ↔ L_1 » (troisième ligne de la première équivalence) | « L_3 ↔ L_1 » | l'échange L_1 ↔ L_3 est fait sur la première ligne ; la dernière ligne est l'ancienne L_1 (la source elle-même note « Sic »)

Changement de notation (annoncé dans corps/VI.tex, VI.A) : paramètres réels a, b, c (second membre) et m (coefficients).

Exemples sans correction : aucun.
Figures à extraire : aucune.
Renvois aux méthodes 5.2 et 5.3 de L2 : non reproduits par leur numéro (les méthodes de résolution d'un système échelonné et du pivot de Gauss sont citées par leur nom ; renvois à vérifier par l'agent de contrôle).
Remarque (non certaine, à vérifier) : L2 p. 8, l'annotation « L_3 ← L_3 − 5L_2 » est écrite après la normalisation de L_2 (L_2 ← (1/5)L_2) ; recopiée telle quelle.

## Partie conversion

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

## Partie lecteur

# Signalements — lecteur (maths / systemes_lineaires)

## Erreurs des sources (recopiées telles quelles, correction par l'agent 3b)
ERREUR | R32 | preuves/II.tex | L1 p. 12 | X1 ∈ Mn,1(IK), pour tout X ∈ Mn,1(IK) | M_{p,1}(𝕂) | X a p lignes (p inconnues)
ERREUR | R39 | corps/III.tex | L2 p. 2 | coefficients diagonaux de (T) | (S) | le système de l'énoncé s'appelle (S)
ERREUR | R43 | corps/III.tex | L2 p. 2 | rang du système (E) | (S) | le système défini s'appelle (S)
ERREUR | R50 | methodes/IV.tex | L1 p. 14 | ensemble des p-listes (∗) avec (x2, …, xp) solution de (S) | (Ŝ) | phrase précédente : solution de (Ŝ)
ERREUR | R51 | methodes/IV.tex | L2 p. 6 | a_{i_1}^{(1)} | a_{i,1}^{(1)} | coefficient de x_1 dans la ligne i
ERREUR | R55 | methodes/IV.tex | L2 p. 7 | se ramener … à un système échelonné, (S). On résout alors (S) | système échelonné (S_e) | (S) désigne déjà le système de départ ; L2 p. 6 nomme (E) l'échelonné
ERREUR | R71 | exemples/VI.tex | L2 p. 9 | L1 ↔ L1 (3e ligne) | L3 ↔ L1 | échange de la ligne précédente L1 ↔ L3

## Énoncés à compléter (règle « Énoncés rigoureux »)
- R1 (L3 p. 4) : coefficients dans 𝕂 au lieu de « nombres réels » (remarque de L3 p. 5 et cadre de L1/L2).
- R36 (L2 p. 4) : préciser que le coefficient de L_i dans la combinaison est non nul (déduit des opérations élémentaires combinées).
- R39 (L2 p. 2) : cadre « n équations à n inconnues, triangulaire (supérieur ou inférieur) ».
- R42 (L3 p. 6) : cadre « système de n équations à p inconnues ».
- R64 (L3 p. 3) : cadre (a, b, c, d, e, f ∈ 𝕂) et unicité explicite.

## Figures
FIGURE | corps/I.tex | R21 | I.C.1 | après la remarque sur les trois positions de deux droites | L3 p. 2 | Deux droites du plan : sécantes, parallèles, confondues

## Divers
- Exemples ou exercices sans correction : R26, R29, R58 (mini-exercices de L3).
- Passages illisibles : aucun.

