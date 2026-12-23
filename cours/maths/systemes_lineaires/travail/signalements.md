# Signalements : systemes_lineaires

## Partie I

# Signalements : partie I

## Énoncés complétés
- R2 (L3 p. 4) : coefficients et second membre dans $\mathbb{K}$ (L3 dit « réels » ; L3 p. 5, L1, L2 autorisent $\mathbb{K}$), $p\geqslant1$.
- R6 (L1 p. 11, L2 p. 1, L3 p. 5) : $n\geqslant1$ (L3), $p\geqslant1$, coefficients dans $\mathbb{K}$ (L1, L2).
- R16 (L2 p. 1, L3 p. 6) : deux formulations réunies (aucune solution = ensemble vide).
- R18 (L2 p. 1, L3 p. 5) : « mêmes $p$ inconnues » ajouté (implicite dans la notion d'ensemble de solutions).
- R20 (L1 p. 11) : tailles de $A$, $X$, $B$ précisées d'après la définition du système.
- R27 (L1 p. 12, L2 p. 3) : hypothèse « système compatible » (L2) ; solutions écrites en colonnes (L1).

## Contradictions, figures, passages illisibles
- Aucun dans la partie I.

## Exemples sans correction
- R26 (L3 p. 6, mini-exercice 4) : énoncé seul en Annexe B.

## Notations
- $(\mathcal{S})$, $(\mathcal{S}_0)$, $(S_o)$ → $(S)$, $(S_0)$ ; $S$, $S_0$, $\mathcal{S}_o$ → $\mathcal{S}$, $\mathcal{S}_0$ ; $X_1$, $x^\circ$ → $X_0$ ; $a_{ij}$ → $a_{i,j}$ ; $\lambda\cdot x$ conservé.

## Erreurs des sources
ERREUR | R27 | preuves/I.tex | L1:p12 | $X_0\in\mathcal{M}_{n,1}(\mathbb{K})$ et « pour tout $X\in\mathcal{M}_{n,1}(\mathbb{K})$ » | $\mathcal{M}_{p,1}(\mathbb{K})$ aux deux endroits (et dans « Pour $X\in\dots$ ») | $X$ est la colonne des $p$ inconnues et $A\in\mathcal{M}_{n,p}(\mathbb{K})$

## Partie II

# Signalements : partie II

## Contradiction
- C1 (R38, R39) : deux définitions d'un système échelonné gardées côte à côte en II.C.1, avec la mention que le programme officiel ne fixe pas de définition.

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | R35 | corps/II.tex | L2:p2 | « coefficients diagonaux de (T) » | « de (S) » | le théorème porte sur (S)
ERREUR | R36 | methodes/II.tex | L2:p4 | « Soit (S) est un système triangulaire » | « Soit (S) un système triangulaire » | grammaire
ERREUR | R44 | corps/II.tex | L2:p2 | « rang du système (E) » | « rang du système (S) » | la définition porte sur (S)
ERREUR | R57 | corps/II.tex | L1:p14 | « (x2,…,xp) solution de (S) » | « solution de (Ŝ) » | phrase précédente et justification sur (Ŝ)
ERREUR | R58 | methodes/II.tex | L2:p6 | a^(1)_{i_1} dans la transvection | a^(1)_{i,1} | indice de ligne i et de colonne 1
ERREUR | R63 | exemples/II.tex | L3:p8 | « sur le deuxième ligne » | « sur la deuxième ligne » | grammaire

## Énoncés complétés ou reformulés
- R28 (L1:p28, L2:p1, L3:p7) : ajout « i,j dans [[1,n]], i ≠ j » et regroupement des noms (échange, dilatation, transvection), d'après les trois sources.
- R30 (L2:p4) : « figure » précisé en « figure avec un coefficient non nul » (déduit du th. 5.1).
- R43 (L2:p5) : définition formulée à partir de l'écriture de R38 (équations L1 à Lr, puis Lr+1 à Ln).
- R54 (L3:p8-9) : ajout « par opérations élémentaires sur les lignes » et « qui lui est équivalent » (description de l'algorithme).
- R55 (L1:p13, L2:p6, L3:p8) : définition rédigée en réunissant les trois sources.
- R57 (L1:p13-14) : hypothèses (équivalence avec (E cursif) + (Ŝ), coefficient du pivot non nul) reprises du texte qui précède.
- R62 (L3:p8-9) : étapes tirées de la description faite sur l'exemple.

## Points à connaître
- R39 : la définition ne dit rien des lignes entièrement nulles (énoncé imprécis, gardé tel quel).
- R53 : avec la définition R38, le résultat n'est vrai qu'à permutation près des inconnues (L2:p6) ; énoncé non modifié.
- R69 : déduit de R54 par la source, sans preuve détaillée ; aucune preuve ajoutée.
- Sans preuve dans les sources : R35, R45, R53, R54, R65, R69.

## Changements de notation
- (S tilde) pour le système obtenu par opération élémentaire (L1:p28) devient (S') ; μ (dilatation) devient λ.
- Méthode 5.4 (L2:p7) : le système échelonné (S) devient (E).
- « réels » (L3) devient K dans les énoncés généraux ; les exemples restent sur R.

## Figures
Aucune figure dans les lignes de la partie II.

## Exercices sans correction écartés
- R37 (L3 p.6) : système triangulaire x_i − x_{i+1} = 1.
- R48 (L3 p.9) : trois systèmes échelonnés.
- R52 (L3 p.9) : écrire des systèmes échelonnés 4×5 (HP).
- R64 (L3 p.10) : deux systèmes au pivot de Gauss.
- R67 (L3 p.6) : construire des systèmes 4×3 (0, une infinité, 1 solution).
- R68 (L3 p.6) : trois systèmes à résoudre.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R32 (L3 p.9) : opération inverse. Corrigé trouvé : L1 p.28.

## Partie III

# Signalements : partie III

## Contradictions
Aucune contradiction propre à la partie III.

## Énoncés complétés (cadre ajouté, sens inchangé)
| Rn | source | ajout | justification |
|---|---|---|---|
| R74 | L2:p3 | « Soit (S) un système… », forme « On dit que … lorsque » | règle des énoncés rigoureux |
| R75 | L2:p3 | « linéaires » ; équivalence écrite en deux assertions | titre de la section de L2 (systèmes linéaires) |
| R76 | L2:p3 | « (S_0) le système homogène associé » | notation définie dans L2 (prop. 5.6) |
| R77 | L3:p3 | a,b,c,d ∈ K ; « déterminant de la matrice » | contexte de L3 p. 3-4 |
| R78 | L3:p4 | cadre « a,b,c,d ∈ K » | contexte de L3 |
| R79 | L3:p3-4 | « (S) possède une unique solution » explicité | L3 : « l'unique solution X du système » |
| R82 | L3:p3 | cadre du système (S) annoncé avant | L3 p. 3 |

## Notations changées
- Second membre Y de L3 renommé B.
- « Nombres réels » (L3) généralisé en K pour le système 2×2 (decisions.md). Les exemples gardent t ∈ ℝ.
- Système homogène noté (S_0) au lieu de (S_o) (L2).

## Preuves
- Aucune preuve dans les sources pour R75, R76, R78, R79, R82 : preuves/III.tex ne contient qu'un commentaire, sans principe ni renvoi.

## Figures
Aucune figure à extraire (R86 demande à l'élève de tracer les droites, la source ne fournit pas de tracé).

## Erreurs repérées
Aucune.

## Exercices sans correction écartés
- R86 (L3 p.4) : deux systèmes 2×2 de trois façons + tracé.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R82, R83, R84, R85.

## Partie IV

# Signalements : partie IV

## Contradictions
Aucune.

## Énoncés complétés
- R97 (L2:p10), droite de l'espace : ajout « vecteur directeur non nul » (dit pour la droite du plan et dans la méthode 5.7).
- R102 (L3:p1-2), deux droites : ajout « et distinctes » au cas parallèle (déduit du cas « confondues »).
- R102 (L3:p1), deux droites : ajout « (a,b) ≠ (0,0) et (c,d) ≠ (0,0) » (L3:p1 l'exige de l'équation d'une droite).
- R105 (L3:p2) : « et distincts » est déjà dans la source ; aucune hypothèse ajoutée.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/IV.tex | R103 | IV.C.1 | après la propriété « Intersection de deux droites du plan » (R102) | L3:p2 | trois repères : droites sécantes, parallèles, confondues

## Exemples sans correction
- R111 : la méthode 5.9 n'a aucun exemple dans les sources.

## Preuves
Aucune preuve dans les sources pour la partie IV : preuves/IV.tex ne contient qu'un commentaire. La phrase « en traduisant ces égalités en coordonnées » (R99) reste dans l'énoncé.

## Changements de notation
- R88 : a, b, c désignent les paramètres du second membre (annoncé dans l'exemple).
- IV.B : a, b, c, d, e coefficients d'équations ; A, B, C points (annoncé).
- R102 : D1, D2 (L3) renommées en droites calligraphiées ; c, d coefficients de la seconde droite (annoncé).
- R105 : coefficients primés a', b', c', d' de la source conservés pour le second plan.
- R109 : point A de la source renommé N (A désigne déjà un autre point dans R101) ; « plan P de l’exemple précédent » remplacé par le rappel des trois points, l’exemple précédent de l’annexe étant désormais R108.
- R87, R100, R111 : les renvois « méthode 5.2 » et « méthode 5.3 » de L2 sont remplacés par des renvois aux sous-parties II.C et II.D (les identifiants de ces méthodes ne sont pas dans les fichiers de cette partie).

## Erreurs repérées
ERREUR | R92 | exemples/IV.tex | L2:p9 | troisième ligne du deuxième système annotée « L1 ↔ L1 » | « L3 ↔ L1 » | la première ligne porte « L1 ↔ L3 » : il s'agit de l'échange des lignes 1 et 3

## Exercices sans correction écartés
- R89 (L3 p.4 et p.10) : paramètres au second membre.
- R93 (L3 p.4) : discussion selon t.

## Partie conversion

# Signalements de conversion

L1 (p. 11-14, 28), L2 (p. 1-11) et L3 (p. 1-10) transcrits depuis les images le 22/12/2026. Aucune page illisible.
L1 : les passages hors partie II (début de la partie III p. 14, autres preuves p. 28) sont omis. L3 p. 2 : figure non reproduite (marquée [FIGURE]).

ERREUR | R1 | — | L2 p.1 | « sonts dits équivalents » | sont | coquille
ERREUR | R2 | — | L2 p.2 | « coefficients diagonaux de (T) » | (S) | le système est nommé (S)
ERREUR | R3 | — | L2 p.2 | « rang du système (E) » | (S) | le système est nommé (S)
ERREUR | R4 | — | L2 p.7 | « L3 ← (1/2)(L2 − L3) » puis « L4 ← L4 − 3L2 » | à vérifier | opérations groupées en une seule étape
ERREUR | R5 | — | L2 p.9 | « L1 ↔ L1 » | L3 ↔ L1 | troisième ligne de l'échange
ERREUR | R6 | — | L2 p.11 | « L3 ← L2 − 3L3 » | à vérifier | numérotation des lignes après l'échange
ERREUR | R7 | — | L1 p.14 | « avec (x2,…,xp) solution de (S) » (dernière phrase sur (*)) | (Ŝ) | le système réduit est (Ŝ)
ERREUR | R8 | — | L3 p.8 | « sur le deuxième ligne » | la deuxième ligne | coquille

## Partie lecteur

# Signalements du lecteur

Les numéros Rn sont ceux de `recoupement.md`. Les R1 à R8 de `conversion.md` sont une numérotation propre à la conversion : les erreurs utiles sont reprises ici avec le bon numéro.

## Erreurs des sources
ERREUR | R27 | preuves/I.tex | L1 p.12 | « X_1 ∈ M_{n,1}(K) » et « X ∈ M_{n,1}(K) » (deux fois) | M_{p,1}(K) | X est la colonne des p inconnues (L1 p.11)
ERREUR | R35 | corps/II.tex | L2 p.2 | « coefficients diagonaux de (T) » | (S) | le système est nommé (S) dans l'énoncé
ERREUR | R44 | corps/II.tex | L2 p.2 | « rang du système (E) » | (S) | le système est nommé (S) dans la définition
ERREUR | R57 | preuves/II.tex | L1 p.14 | « avec (x_2,…,x_p) solution de (S) » (phrase sur (*)) | (Ŝ) | phrase précédente : « à chaque solution de (Ŝ) »
ERREUR | R58 | methodes/II.tex | L2 p.6 | numérateur a^{(1)}_{i_1} | a^{(1)}_{i,1} | coefficient de x_1 dans la ligne i
ERREUR | R60 | methodes/II.tex | L2 p.7 | « système échelonné, (S). On résout alors (S) » | (E) | L2 p.6 nomme (E) le système échelonné
ERREUR | R92 | exemples/IV.tex | L2 p.9 | « L_1 ↔ L_1 » (troisième ligne) | L_3 ↔ L_1 | la première ligne porte L_1 ↔ L_3

Coquilles de langue : « sonts dits » (L2 p.1, R18) ; « Soit (S) est un système » (L2 p.4, R36) ; « sur le deuxième ligne » (L3 p.8, R63) ; « infinité de solution » (L3 p.6, R67).
Points marqués « à vérifier » par la conversion et cohérents avec les systèmes affichés, à ne pas corriger : L2 p.7 « L_3 ← (1/2)(L_2 − L_3) » (R61) et L2 p.11 « L_3 ← L_2 − 3L_3 » (R101).

## Contradiction
C1 : deux définitions de « système échelonné » (R38, R39), programme silencieux. Voir `decisions.md`.

## Énoncés imprécis
- R39 : le critère « croît strictement » ne règle pas le cas de plusieurs lignes entièrement nulles (L3 p.6). À recopier tel quel.
- R53 : avec la définition de L2, le théorème suppose une permutation éventuelle des inconnues, admise par la méthode 5.3 (L2 p.6).

## Figure
FIGURE FAITE (TikZ) | corps/IV.tex | R103 | IV.C.1 | après l'énoncé des trois cas (R102) | L3 p.2 | Droites sécantes, parallèles, confondues

## Exercices sans correction et manques
- Sans correction dans les sources : R26 (gardé, l'énoncé donne le résultat), R37, R48, R52, R64, R67, R68, R86, R89, R93 (écartés). R32 : corrigé trouvé, L1 p.28.
- Sans exemple dans les sources : méthode R111 (intersection d'une droite et d'un plan).
- Énoncés sans preuve dans les sources : R25, R35, R45, R53, R65, R69, R75, R76, R78, R79, R82.
- Passages illisibles : aucun.

