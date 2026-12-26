# Bilan : déterminants

264 notions, dont 89 hors programme ; 27 figures.

Contrôle réussi.

## Erreurs de maths corrigées : 16

- R10, L4 p.6 : $A'=(C_1\cdots C_i\cdots C_j\cdots C_n)$ → $A'=(C_1\cdots C_j\cdots C_i\cdots C_n)$ (les colonnes sont échangées)
- R10, L4 p.6 : encore grâce à (i) → grâce à (ii) (les deux termes nuls ont deux colonnes identiques)
- R18, L3 p.12 : $d_2$ : échange $C_1\leftrightarrow C_3$ sans signe → signe moins dès l'échange (un échange change le signe)
- R18, L3 p.12 : $\det(C_n)=1$, puis $-1$ si $n=2k+1$ et $1$ si $n=2k$ → $\det(C_n)=(-1)^{n(n-1)/2}$, soit $(-1)^k$ si $n=2k$ ou $n=2k+1$ (il faut $k$ échanges de colonnes)
- R19, L4 p.8 : développement de $\det A$ sans les coefficients $a_{n,r}$, $a_{n,s}$ (deux formules) → coefficients rétablis, avec $a_{n,r}=a_{n,s}$ (oubli)
- R22, L2 p.12 : $f(\lambda A+\mu A')$ → $f$ de la matrice de colonnes $(\lambda a+\mu a', \lambda b+\mu b')$ et $(c,d)$ (la seconde colonne de $\lambda A+\mu A'$ est multipliée par $\lambda+\mu$)
- R26, L2 p.12 : $f(\lambda A+\mu A')$ → $f(\lambda C_1+\mu C'_1\ C_2\ C_3)$ (les autres colonnes de $\lambda A+\mu A'$ sont multipliées par $\lambda+\mu$)
- R111, L3 p.13 : développement suivant $C_2$ avec des mineurs mal transcrits → $5\times3+3\times3=24$ avec les bons mineurs (recalcul)
- R111, L3 p.14 : $8\times(1.5-1.2)$ → $8\times(15-12)$ ($5\times3-4\times3=15-12$)
- R122, L3 p.13 : $C_1\leftarrow-\frac{c}{d}C_2$ et matrice en $a+2b$, $c+2d$ → $C_1\leftarrow C_1-\frac{c}{d}C_2$ et matrice en $a-\frac{c}{d}b$, $c-\frac{c}{d}d$ (opération et matrice intermédiaire fausses)
- R148, L4 p.19 : la renumérotation n'a pas d'impact sur les mineurs → elle ne les change qu'au signe près (permuter des lignes peut changer le signe)
- R196, L5 p.12 : $L_2\leftarrow L_2-L_1$ → $L_i\leftarrow L_i-L_1$ pour $i$ de $2$ à $n$ (toutes ces lignes sont modifiées)
- R209, L9 p.24 : $c_j$ restreint à $A_i$ → $c_j$ restreint à $A_j$ (indice)
- R211, L9 p.5 : orbite de $3$ : $5\mapsto1$ → $5\mapsto3$ ($\sigma(5)=3$)
- R217, L9 p.25 : produit sur $i\in[1,x]$ → produit sur $i$ de $1$ à $r$ ($x$ au lieu de $r$)
- R224, L5 p.4 : permutation paire, signature $1$ → permutation impaire, signature $-1$ ($(-1)^2(-1)^3=-1$)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 7

- R14 — exemples/I.tex — L4 p.5 — 1 0 - 4 — 10-4
- R169 — preuves/IV.tex — L5 p.6 — B''' — B''
- R201 — corps/V.tex — L9 p.3 — est appelée transposition — est une transposition
- R202 — corps/V.tex — L9 p.3 — cycles identiques juxtaposés sans séparateur — ajout de virgules
- R212 — preuves/V.tex — L9 p.24 — $(a_1\ a_2 \cdots , a_p)$ et crochet ouvrant mal fermé de l'ensemble $[1,n]$ — virgule et crochet corrigés
- R216 — exemples/V.tex — L6 p.2 — barre verticale et tableau parasites autour de l'égalité — égalité seule
- R255 — preuves/VI.tex — L5 p.7 — t(AB) — det(AB)

## Erreurs des sources absentes du cours : 32

- R12 — L3 p.4 — « linéarité par rapport à la première ligne » au lieu de colonne (décision D5)
- R12 — L3 p.4 — λC_i+μC_i écrit sans prime : la version correcte de L4 p.5 est utilisée
- R17 — L3 p.5 — « λ1 λn » et matrices 3×3 avec λ_n : écriture générale reprise de L2 p.2
- R19 — L4 p.8 — det A_{1,2} au lieu de det A_{n,2} : la formule correcte est donnée juste au-dessus
- R35 — L4 p.3 — matrice de (v1, v2') avec b au lieu de c en position (2,1) (décision D4)
- R53 — L3 p.5 — somme sans k ≠ j et « = » écrit à la place de « + » ; la version correcte de la même source et de L7 est utilisée
- R53 — L4 p.5 — somme sur j de 1 à n sans exclure j = i ; la version avec indice exclu (L3, L7) est utilisée
- R55 — L4 p.6 — A' écrite comme A au lieu d'avoir C_j et C_i échangés ; version correcte de L5 utilisée
- R55 — L4 p.6 — les déterminants nuls attribués à la propriété (i) au lieu du caractère alterné
- R61 — L3 p.6 — opération écrite avec a_{i,j} et égalité finale avec I_n ; preuve de L4 retenue
- R61 — L4 p.7 — « soustrait la colonne multipliée par −a_{1j} » ; décision D7 appliquée
- R66 — L2 p.13 — « det A(lambda M + mu N) » ; la combinaison ne porte que sur la première colonne, version de L5 utilisée
- R86 — L1 p.3 — le signe est inclus dans le mineur ; convention D11 retenue : mineur sans signe, cofacteur avec signe, formules de L1 réécrites
- R87 — L3 p.8 — premier signe + placé en haut à droite ; D12 : en haut à gauche
- R93 — L9 p.29 — dernier vecteur de D_{i,j} noté e_j ; D13 : e_i, conforme à L2
- R104 — L1 p.6 — déterminant triangulaire par blocs donné comme produit des coefficients diagonaux ; D14 : produit des déterminants des blocs diagonaux
- R108 — L1 p.7 — « ces manipulations changent les coefficients mais le déterminant reste identique », sans restriction ; restreint à l'ajout d'une combinaison des autres rangées
- R117 — L3 p.12 — C3 remplacée par 3C3 + 2C2 sans diviser par 3 ; D16 : C3 ← C3 + (2/3)C2, valeur -9
- R129 — L3 p.11 — det(C_n) = -1 si n impair, 1 si n pair ; contradiction C1 : présentée seulement comme erreur à éviter
- R149 — L4 p.19 — vj défini pour j de 1 à n ; D18 : j de 1 à p
- R156 — L3 p.9 — vecteurs transcrits comme fractions 1/2 ; colonnes (1,2) et (-1,2) reprises d'après la matrice de la même source
- R162 — L3 p.13 — famille transcrite (μ, ν, ω) ; (u, v, w) repris d'après la définition de la même source
- R163 — L3 p.9 — vecteurs tronqués à deux composantes ; trois composantes reprises de L3 p.13
- R179 — L3 p.14 — calcul intermédiaire transcrit avec un coefficient -1 et E = M_2(18) ; version correcte de la même source reprise
- R184 — L5 p.13 — égalité écrite à la place de « différent de » (décision D21)
- R194 — L5 p.11 — P dans GL_n(C) remplacé par GL_n(K) (décision D22)
- R205 — L9 p.4 — produit écrit jusqu'à n : borne r retenue (décision D25, présente dans la source à la ligne suivante)
- R241 — L5 p.3 — signes de la seconde permutation rétablis (-, +, -) dans exemples/VI.tex, comme le prévoit la décision
- R262 — L5 p.8 — produit a_{1,1} … a_{n,n} repris de L6
- R245 — L5 p.5 — forme n-linéaire alternée reprise de L9
- R234 — L9 p.26 — étiquettes (*) rétablies dans la relation de la preuve
- R237 — L9 p.9 — le principe de la source suppose à tort u_i = u_j ; principe rédigé sans cette hypothèse

## Contradictions entre sources : 5

- R129 — L3 p.12, L1 p.10 — C1 : -1 si n impair et 1 si n pair ; (-1)^{n(n-1)/2} — L1, car le déterminant vaut -1 pour n = 2 et 1 pour n = 5
- R104 — L1 p.6, L5 p.8, L6 p.4, L7 p.4 — C2 : produit des coefficients diagonaux ; produit des déterminants des blocs — L5, L6, L7 ; contre-exemple à L1 : un seul bloc de lignes (0,1) et (1,0)
- R184 — L5 p.13, L5 p.7, L1 p.3 — C3 : égalité écrite pour det(lambda u + mu v) ; différent en général — différent en général ; contre-exemple u = v = Id en dimension 2
- R93 — L9 p.29, L2 p.14 — C4 : dernier vecteur e_j ; dernier vecteur e_i — L2, car la colonne j est remplacée par e_i
- R87 — L3 p.8, L4 p.13, L1 p.6 — C5 : premier signe + en haut à droite ; en haut à gauche — L4 et L1 ; en taille 2, le signe en haut à droite est -

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 70

- R10 — preuves/I.tex — L3 p.5 — sens antisymétrique donc nul sur deux colonnes égales, absent de L4 — argument B = A de L3, écrit pour f
- R16 — preuves/I.tex — L4 p.6 — cas n = 1 non couvert par l'argument des deux colonnes — det(0) = 0 par linéarité
- R19 — preuves/I.tex — L4 p.8 — linéarité pour les colonnes k < n (« similaire ») — calcul complet
- R19 — preuves/I.tex — L4 p.8 — antisymétrie non justifiée à partir de la nullité sur deux colonnes égales — renvoi à la proposition R10
- R19 — preuves/I.tex — L4 p.8 — preuve faite seulement pour i = n — cas d'une ligne i quelconque pour (i), (ii), (iii)
- R22 — preuves/I.tex — L2 p.12 — linéarité par rapport à la seconde colonne (« de même ») — calcul
- R24 — exemples/I.tex — L3 p.12 — valeur finale non calculée — -2
- R26 — preuves/I.tex — L2 p.12 — linéarité des colonnes 2 et 3 (« de même ») — facteurs concernés dans les six produits
- R26 — preuves/I.tex — L2 p.12 — antisymétrie pour les échanges 1-3 et 2-3 (« de même ») — calcul des deux cas
- R35 — preuves/I.tex — L4 p.3 — cas a = 0 non traité — rectangle obtenu avec v2' horizontal
- R40 — preuves/I.tex — L6 p.2 — preuve non écrite — produit vectoriel en coordonnées puis produit scalaire
- R41 — preuves/I.tex — L4 p.4 — cas de la dimension 3 « de façon analogue » — réduction à un pavé par opérations sur les vecteurs
- R42 — corps/I.tex — L3 p.8 — développement selon la première colonne non écrit — les trois termes
- R59 — preuves/II.tex — L3 p.5 — calcul arrêté après le premier facteur lambda — chaîne complète jusqu'à lambda^n det(A)
- R60 — corps/II.tex — L1 p.3 — contre-exemple demandé par le plan — A = B = I_2 : det(A+B) = 4 et det(A) + det(B) = 2
- R61 — preuves/II.tex — L4 p.7 — étape k remplacée par « l'on continue ainsi » — étape générale : factoriser a_{k,k} puis C_j ← C_j − a_{k,j}C_k
- R61 — preuves/II.tex — L4 p.7 — cas triangulaire inférieur dit « identique » — même procédé en partant de la dernière colonne
- R63 — preuves/II.tex — L4 p.10 — det(AE) = det(A)det(E) « conséquence immédiate » — AE est la matrice transformée, effet de chaque opération
- R66 — preuves/II.tex — L2 p.13 — linéarité et antisymétrie sur les autres colonnes « de même » — argument pour la colonne k et pour l'échange de C_k et C_l
- R67 — preuves/II.tex — L4 p.11 — hypothèse X non nul oubliée — X non nul tel que BX = 0
- R66 — preuves/II.tex — L5 p.7 — caractère alterné et conclusion par proportionnalité absents du dossier — AC_k = AC_l, puis phi proportionnelle à det avec phi(B_n) = det(A)
- R69 — preuves/II.tex — L2 p.5 — « récurrence immédiate » — récurrence écrite
- R72 — preuves/II.tex — L7 p.4 — aucune preuve, demandée par le plan — les deux sens par R51, R50 et R70
- R75 — preuves/II.tex — L7 p.2 — vérification directe demandée par le plan — produit de A par la formule égal à I_2
- R78 — exemples/II.tex — L3 p.13 — calcul du déterminant renvoyé à l'exemple 1.3.2, absent du dossier — opérations sur les colonnes, det(A) = −9
- R81 — corps/II.tex — L7 p.5 — contre-exemple demandé par le plan — I_2 et la matrice de lignes (1,1), (0,1)
- R82 — preuves/II.tex — L9 p.16 — preuve arrêtée à « il existe lambda tel que » — évaluation sur la base canonique, lambda = 1
- R90 — preuves/III.tex — L2 p.14 — valeur de phi(I_{n-1}) renvoyée à un exemple du manuel non fourni — retrait à la dernière colonne d'une combinaison des autres pour obtenir I_n
- R92 — preuves/III.tex — L2 p.7 — « le résultat est alors immédiat par récurrence » — récurrence rédigée, initialisation en taille 1 comprise
- R94 — preuves/III.tex — L5 p.9 — « même chose sur les lignes » pour la formule suivant une ligne — application de la formule à la transposée
- R104 — preuves/III.tex — L6 p.4 — déterminants des deux facteurs non calculés — développements successifs suivant la première colonne puis la dernière ligne
- R104 — preuves/III.tex — L6 p.4 — « la propriété se généralise par récurrence » — récurrence sur le nombre de blocs
- R105 — corps/III.tex — L6 p.4 — aucune justification de la non-égalité (contre-exemple demandé par le dossier) — matrice antidiagonale de taille 4 (exemple de L3 et L1) découpée en blocs 2x2
- R100 — exemples/III.tex — L6 p.5 — calcul du déterminant après développement — développement du déterminant de taille 3 jusqu'à -48
- R101 — exemples/III.tex — L6 p.5 — degré au plus 3 affirmé sans justification — argument par la formule de la taille 3
- R107 — exemples/III.tex — L6 p.4 — valeur finale non calculée — (-2)(-20)(8) = 320
- R111 — exemples/III.tex — L3 p.14 — matrice obtenue après C2 ← C2 - C3 illisible dans la source — matrice de taille 4 écrite
- R114 — exemples/III.tex — L1 p.8 — opération L3 ← L3 + L2 non indiquée — opération ajoutée
- R115 — exemples/III.tex — L3 p.11 — valeur du déterminant non calculée — développement suivant C3, valeur -11
- R117 — exemples/III.tex — L3 p.12 — opération C2 ← C2 + 2C1 non indiquée — opération ajoutée
- R119 — exemples/III.tex — L5 p.9 — opération L3 ← L3 - 4L1 non indiquée — opération ajoutée
- R120 — exemples/III.tex — L6 p.5 — « par opérations successives, on trouve -36 » — opérations et développements détaillés
- R124 — exemples/III.tex — L5 p.9 — opération L3 ← L3 - L1 non indiquée — opération ajoutée
- R127 — exemples/III.tex — L1 p.9 — « tous calculs faits » pour résoudre la récurrence — racines, forme générale et calcul des constantes
- R128 — exemples/III.tex — L5 p.10 — développement donnant la récurrence non écrit — mineurs des deux coefficients de la première colonne
- R129 — exemples/III.tex — L1 p.9 — « on vérifierait » que f est à valeurs dans E et linéaire — calcul de f(P)
- R129 — exemples/III.tex — L1 p.10 — fin de l'itération « de fil en aiguille » — somme des exposants et D_1 = 1
- R136 — exemples/III.tex — L5 p.10 — « vérifiez de tête » — les neuf cofacteurs
- R137 — exemples/III.tex — L6 p.5 — « essayez de la calculer de tête » — les neuf cofacteurs
- R138 — preuves/III.tex — L9 p.31 — « de manière analogue » pour Com(A)^T A — démonstration par les développements suivant les colonnes
- R149 — corps/III.tex — L4 p.18 — hypothèse A non nulle oubliée — ajoutée dans l'énoncé
- R149 — preuves/III.tex — L4 p.18 — preuve annoncée en section 5.6 mais non rédigée — déduction à partir du théorème sur les familles libres
- R151 — preuves/III.tex — L4 p.19 — cas A nulle non traité — les deux rangs sont nuls
- R157 — preuves/IV.tex — L2 p.9 — propriétés reprises de celles des matrices sans preuve écrite — preuve par les colonnes de la matrice de la famille
- R164 — exemples/IV.tex — L4 p.18 — équivalence a^3 + b^3 = 0 ssi a = -b laissée en exercice — démonstration par injectivité de t ↦ t^3 sur R
- R169 — preuves/IV.tex — L5 p.6 — existence d'au moins deux classes non montrée — la base (-e_1, e_2, …, e_n) n'a pas l'orientation de B
- R189 — corps/IV.tex — L6 p.6 — synthèse sans renvois aux preuves — renvois vers R186, R70, R158, R174
- R191 — exemples/IV.tex — L1 p.9 — vérification que f est un endomorphisme de R_n[X] non faite — calcul de f(P) sur les coefficients et linéarité
- R192 — exemples/IV.tex — L8 p.6 — nature de a, b, c non précisée — a, b, c réels
- R196 — exemples/IV.tex — L5 p.12 — hypothèse manquante pour sp(J) = {0, n} — lorsque n ⩾ 2
- R198 — preuves/V.tex — L9 p.2 — preuve renvoyée à une page absente — groupe, cardinal n! par choix successifs, deux transpositions qui ne commutent pas
- R212 — preuves/V.tex — L9 p.24 — récurrence descendante annoncée et non faite — initialisation, hérédité et rang 1
- R217 — preuves/V.tex — L9 p.25 — exercice 26.4 absent, cas b fixe — (a b)c1 = (a x1 ... xp b)
- R217 — preuves/V.tex — L9 p.25 — exercice 26.4 absent, cas a et b dans le même cycle — scission du cycle en deux orbites
- R222 — preuves/V.tex — L9 p.6 — corollaire annoncé « aisément » sans preuve — morphisme et signature de chaque cycle
- R241 — exemples/VI.tex — L5 p.3 — signes manquants pour la seconde permutation — signes successifs -, +, - et résultat -φ(e1,e2,e3,e4)
- R242 — preuves/VI.tex — L9 p.9 — récurrence annoncée et non faite — initialisation et hérédité sur le nombre de transpositions
- R244 — preuves/VI.tex — L5 p.5 — multilinéarité laissée au lecteur — calcul de la linéarité par rapport à la j-ème variable
- R256 — preuves/VI.tex — L9 p.28 — « clairement une forme n-linéaire alternée » — justification de la multilinéarité et du caractère alterné
- R264 — preuves/VI.tex — L5 p.8 — « le cas général s'en déduit par récurrence » — récurrence sur le nombre de blocs

## Passages illisibles ou incomplets : 0

## Exercices sans correction écartés : 5

- L3.1 — programme officiel recopié
- L4.11,L4.39,L4.53,L4.70 — exercices sans corrigé
- L4.27 — exercices sans corrigé, résultats déjà dans le cours
- L6.1 — citation sans contenu mathématique
- L6.47,L7.5,L7.10,L7.19,L7.22,L7.26,L7.28,L7.33,L7.38,L7.41 — exercice sans corrigé

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 7

- determinant-2-p1-1.jpg : portrait d'un mathématicien
- determinants-3-p1-1.jpg : bandeau de couverture
- determinants-6-p1-1.jpg : puce de titre
- determinants-6-p3-1.jpg : puce de titre
- determinants-6-p10-1.jpg : puce de titre
- determinants-6-p11-1.jpg : puce de titre
- determinants-10-p2-2.jpg : étiquette de renvoi à un exercice

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/4 - Algèbre/42. Déterminants.pdf
