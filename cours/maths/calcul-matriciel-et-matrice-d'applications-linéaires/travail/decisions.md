# Décisions du lecteur

Sources : L1 à L6. Niveau 1 : programme officiel PTSI (`programme_chapitre.md`).

## Contradictions entre sources

**C1 : corps de base** (R2, R1).
- L1 p.1, L2 p.2, L4 p.1, L5 p.2 : K désigne R ou C. L3 p.1 : K désigne un corps quelconque (Q, R ou C par exemple).
- Version du programme : « Dans cette section, K désigne R ou C. »
- Décision : cadre du cours K = R ou C ; mentionner en une phrase la version de L3.

**C2 : sens de « matrice élémentaire »** (R27, R67).
- L1 p.1 et L2 p.4 : matrice E_(i,j) dont un seul coefficient vaut 1, les autres 0. L3 p.13-14 : « matrices élémentaires » désigne les matrices d'opérations élémentaires.
- Version du programme : celle de L1 et L2 (« toute matrice est combinaison linéaire de matrices élémentaires »).
- Décision : « matrice élémentaire » = E_(i,j) ; « matrice d'opération élémentaire » pour l'autre objet ; signaler le vocabulaire de L3 par une courte mention.

**C3 : sens du symbole ~** (R73, R74).
- L3 p.14 : A ~ B pour des opérations sur les lignes seulement. L1 p.11 et L4 p.9 : opérations sur les lignes ou les colonnes. L6 p.4 l'emploie pour les colonnes.
- Programme silencieux.
- Décision : deux symboles distincts, voir `notations.md` (~ avec L en indice pour les lignes seules) ; mention du choix dans le cours.

**C4 : matrice nilpotente et indice de nilpotence** (R97, R98).
- L1 p.6 : N est nilpotente d'ordre p lorsque N^p = 0 et N^(p-1) est non nulle, et « il est clair que p est au moins égal à 2 ». L2 p.15-16 : A est nilpotente s'il existe k entier naturel non nul tel que A^k = 0 ; la matrice nulle est alors nilpotente d'indice 1. L3 p.7 : il existe k dans N tel que N^k = 0.
- Programme silencieux sur la définition (il cite seulement des « exemples d'éléments nilpotents »).
- Décision : définition de L2 ; donner la version de L1 par une courte mention ; l'affirmation « p au moins égal à 2 » de L1 est signalée comme ERREUR (elle exclut la matrice nulle).

**C5 : scalaire d'une dilatation, indices d'une opération élémentaire** (R64, R67).
- L1 p.2 : matrice de dilatation définie pour tout scalaire (0 compris) et sans imposer i différent de j pour la transvection et la permutation. L2 p.9-10 et L3 p.11, 13 : scalaire non nul et i différent de j.
- Version du programme : scalaire non nul (« Compléments de calcul algébrique », L_i <- λL_i avec λ non nul) ; silencieux sur les indices.
- Décision : énoncé de L2 (nécessaire pour l'inversibilité) ; courte mention de la version de L1.

**C6 : système de Cramer** (R150, R152).
- L1 p.4 : le fait que (S) soit de Cramer équivaut à A inversible est un théorème (« de Cramer » signifie donc : une unique solution). L2 p.21 et L5 p.19 : « de Cramer » est défini par « la matrice A est inversible ».
- Version du programme : celle de L2 et L5 (A carrée et inversible).
- Décision : définition de L2 ; le théorème garde l'équivalence entre A inversible et l'existence d'une unique solution pour tout second membre ; courte mention de la version de L1.

**C7 : forme échelonnée pour le calcul du rang** (R75, R292).
- L3 p.14 : une matrice est échelonnée lorsque le nombre de zéros en début de ligne croît strictement ; les pivots ne sont pas forcément sur la diagonale. L4 p.9 : la « réduite de Gauss » a ses r pivots a_(1,1), …, a_(r,r) sur la diagonale, obtenue « sur les lignes (ou sur les colonnes) ». Cette forme peut demander aussi des échanges de colonnes. L6 p.2-3 : version par colonnes, compatible avec L3.
- Programme silencieux sur la forme échelonnée.
- Décision : définition de L3 ; la méthode du rang garde la forme de L4, avec une courte mention de cette différence.

## Autres décisions

**D1 : calcul de l'inverse.** Les deux méthodes du programme (système, opérations élémentaires) sont en IV.C.1 et IV.C.2 ; la relation polynomiale est gardée en IV.C.3 (hors programme PTSI et PT).

**D2 : inversibilité à gauche ou à droite.** L1 l'utilise dès le calcul matriciel, le programme la place avec les applications linéaires. L'énoncé est donné en IV.B.4 (R160), ses preuves en VII.C.2 (R279, R280) : à annoncer dans le cours.

**D3 : définition du rang d'une matrice.** L4 et L5 : rang de l'application canoniquement associée. L6 : rang des vecteurs colonnes. Définitions équivalentes, pas une contradiction : celle de L5 est la définition du cours (R256), celle de L6 est donnée comme définition équivalente (R257), l'égalité est énoncée en VII.B.4 (R267).

**D4 : partie V.** Rang d'une famille, construction d'une application linéaire et théorème du rang (L6 p.1-12) relèvent d'une autre section du programme PTSI (« Espaces vectoriels et applications linéaires ») : ils sont au programme, donc sans mention hors programme.

**D5 : systèmes linéaires.** La partie « systèmes linéaires » de L2 est écartée (demande de l'utilisatrice). Les passages de L1, L3, L4 et L5 sur l'écriture matricielle et le lien avec le rang sont gardés (II.C et VII.E).

**D6 : exercices.** Les mini-exercices de L3 et L6 sans correction sont écartés (R23, R144, R168, R176, R301, R321) ou réduits aux questions dont la réponse est dans les sources ou le cours (R38, R128, R202, R229). Les renvois « Mise en œuvre : exercice… » de L1 et L4 et les renvois à des pages ou exercices de L2 et L5 visent des textes absents : à omettre.

**D7 : exposants.** L'exposant d'une puissance est noté m partout, car p désigne le nombre de colonnes. Les suites de matrices colonnes sont donc notées U_m.

**D8 : décomposition symétrique et antisymétrique.** La source nomme A la partie antisymétrique et la matrice de départ M : la partie antisymétrique est renommée A'.

**D9 : preuves par simple renvoi.** Binôme et factorisation de A^m - B^m : les sources renvoient au cas réel. Ne rien inventer ; reproduire ce renvoi et le signaler.

**D10 : couverture.** Le script cite L2 p.1 et L5 p.1 : ce sont des sommaires, sans notion.

## Énoncés à compléter (règle « Énoncés rigoureux »)

- R45, R48, R49, R50 : les sources disent « pourvu que les produits soient définis » ; écrire les tailles explicitement (déduites des preuves de L2 p.26-27).
- R154 : préciser A dans M_n(K) (déduit du théorème 3 de L3 p.17).
- R145 : énoncer la simplification à gauche et à droite (L2 p.19) avec la matrice à simplifier inversible.
- R286 : la somme porte sur les indices j différents de i (déduit de l'opération élémentaire de la même page).
- R177 : placer l'hypothèse « a_0 non nul » dans l'énoncé (L1 p.10).

## Erreurs des sources

### Correspondance avec `signalements/conversion.md`
Les numéros R1 à R18 de `conversion.md` ne sont PAS ceux du tableau. Lignes du tableau concernées, dans l'ordre :
R1 : R102 ; R2 : R105 ; R3 : R171 ; R4 : R179 ; R5 : R114 ; R6 : R173 ; R7 : R47 ; R8 : R213 ; R9 : R262 ; R10 : R216 ; R11 : R225 ; R12 : R247 ; R13 : R185 ; R14 : R293 ; R15 : R328 ; R16 et R17 : R268 ; R18 : R189.

### Erreurs supplémentaires vues à la lecture
Numéros du tableau. Le fichier `.tex` est celui de la place indiquée.
ERREUR | R92 | exemples/III.tex | L2 p.17 | « la matrice CL appartient à M_1(K) » | « la matrice LC appartient à M_1(K) » | C est une colonne et L une ligne ; la ligne précédente isole LC
ERREUR | R247 | exemples/VI.tex | L4 p.7 | produit de M^(-1) par la colonne (a, b, c) | colonne (c, b, a) | la base est (1, X, X²) et P = aX² + bX + c
ERREUR | R247 | exemples/VI.tex | L4 p.7 | f^(-1)(aX²+bX+c) = (a+b-2c)X² + (2a-b+2c)X - (2a-b-c) | ajouter le facteur 1/3 devant l'expression | M^(-1) porte le facteur 1/3 sur la même page
ERREUR | R98 | corps/III.tex | L1 p.6 | « Il est clair que p est un entier au moins égal à 2 » | p au moins égal à 1, et p au moins égal à 2 si N est non nulle | la matrice nulle vérifie N^1 = 0 et N^0 = I_n (voir C4)
ERREUR | R262 | preuves/VII.tex | L5 p.9 | « Notons u l'endomorphisme canoniquement associé à A » | « l'application linéaire canoniquement associée à A » | A est de taille (n,p)
ERREUR | R189 | preuves/V.tex | L6 p.7 | « Si (x_1,…,x_n) (resp. y = (y_1,…,y_n)) » | « Si x = (x_1,…,x_n) (resp. y = …) » | parallèle avec y
ERREUR | R242 | exemples/VI.tex | L6 p.16 | « Soit r_θ la matrice de la rotation d'angle θ » | « Soit r_θ la rotation d'angle θ » | la phrase suivante parle de la matrice de r_θ

## Figures (faites en TikZ, `latex/figures/`)
R28 (L2:p4), R32 (L1:p5,L2:p5,L3:p4), R68 (L2:p10), R158 (L2:p30), R211 (L4:p4), R212 (L4:p4), R217 (L4:p6) (et l'exemple 5 de L3, R34, qui contient les trois dispositions du produit, L3 p.4).

## Mise à niveau avec les prompts actuels (23/12/2026)
- Règle appliquée : la mention « (hors programme PTSI et PT) » est portée seulement si la notion est absente des deux programmes.
- Mention retirée (programme PT, « Trace ») : .
- Mention réécrite : .
- Exercices sans correction : corrigé cherché dans tous les manuels du dépôt ; écartés, complétés ou réduits, voir `signalements/` et `recoupement.md`.

## Règle « hors programme » précisée (23/12/2026)
- Sans mention : ce qui est écrit dans un programme, ce qui en découle directement, et les cas douteux. Avec mention : ce qu'un programme exclut noir sur blanc, et ce qui a son propre nom ou théorème sans figurer dans aucun programme.
- Mention retirée : R13, R14, R15, R95, R102, R107, R108, R109, R110, R146, R177, R178, R291, R297, R313, R315, R323.
- Doute entre « découle du programme » et « hors programme », donc sans mention : R13, R14, R15 (matrice extraite), R291, R323.
