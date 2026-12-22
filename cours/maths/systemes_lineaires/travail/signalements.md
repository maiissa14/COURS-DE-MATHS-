# Signalements : systemes_lineaires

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
FIGURE | corps/IV.tex | R103 | IV.C.1 | après l'énoncé des trois cas (R102) | L3 p.2 | Droites sécantes, parallèles, confondues

## Exercices sans correction et manques
- Sans correction dans les sources : R26, R32, R37, R48, R52, R64, R67, R68, R86, R89, R93.
- Sans exemple dans les sources : méthode R111 (intersection d'une droite et d'un plan).
- Énoncés sans preuve dans les sources : R25, R35, R45, R53, R65, R69, R75, R76, R78, R79, R82.
- Passages illisibles : aucun.

