# Programme du chapitre : polynômes (niveau 1, PTSI)

Section recopiée telle quelle de `sources/maths/programme_1.md` (pages 21 et 22 du PDF). Caractères abîmés par l'extraction : « ° » = signe moins, « 7! » = flèche « associe », « Æ » = α.

```text
Polynômes
L’objectif de cette section est d’étudier les propriétés de base des polynômes et de les exploiter pour la résolution de
problèmes portant sur les équations algébriques et les fonctions numériques.
 On présente la décomposition en éléments simples des fonctions rationnelles, uniquement dans des situations simples.
L’objectif est de présenter aux étudiants un outil qui leur permette de mener à bien des calculs d’intégration, de dérivation,
de somme, etc.
Le programme se limite aux polynômes à coefficients dans K où K désigne R ou C.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Ensemble des polynômes à une indéterminée

Ensemble K[X ].                                                    La construction de K[X ] est hors programme.
Combinaison linéaire et produit de polynômes, formule
du binôme.
Degré, coefficient dominant, polynôme unitaire.                    Ensemble Kn [X ] des polynômes de degré au plus n.
Degré d’une somme, d’un produit.                                   Le produit de deux polynômes non nuls est non nul.
Composition.

b) Divisibilité et division euclidienne

Divisibilité dans K[X ], diviseurs, multiples.
Théorème de la division euclidienne.                               Algorithme de la division euclidienne.

c) Fonctions polynomiales et racines

Fonction polynomiale associée à un polynôme. Racine                Lien avec l’introduction aux équations algébriques de la
(ou zéro) d’un polynôme, caractérisation en termes de              section « Nombres complexes ».
divisibilité.                                                      Méthode de Horner pour l’évaluation polynomiale.
Le nombre de racines d’un polynôme non nul est majoré              Détermination d’un polynôme par la fonction polyno-
par son degré.                                                     miale associée.
Multiplicité d’une racine.
Polynôme scindé.
Expressions de la somme et du produit des racines d’un             Les fonctions symétriques élémentaires sont hors pro-
polynôme scindé en fonction de ses coefficients.                   gramme.

© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                     Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                       20/31

<!-- p. 22 -->
C ONTENUS                                                C APACITÉS & C OMMENTAIRES
d) Dérivation

Dérivée formelle d’un polynôme.                                    Pour K = R, lien avec la dérivée de la fonction polyno-
                                                                   miale associée.
Opérations sur les polynômes dérivés : combinaison li-
néaire, produit. Formule de Leibniz.
Formule de Taylor polynomiale.
Caractérisation de la multiplicité d’une racine par les
polynômes dérivés successifs.

e) Polynômes irréductibles de C[X ] et R[X ]

Théorème de d’Alembert-Gauss.                                      La démonstration est hors programme.
Polynômes irréductibles de C[X ]. Théorème de décom-               Factorisation de X n ° 1 dans C[X ].
position en facteurs irréductibles dans C[X ].
Polynômes irréductibles de R[X ]. Théorème de décom-               Deux racines complexes conjuguées d’un polynôme
position en facteurs irréductibles dans R[X ].                     de R[X ] ont même multiplicité.

f ) Décomposition en éléments simples de certaines fonctions rationnelles

Expression de la décomposition en éléments simples                 La démonstration est hors programme.
sur C et R des fonctions rationnelles à pôles simples.             Dans le cas où le dénominateur possède une racine mul-
                                                                   tiple ou un facteur irréductible de degré 2, la forme cher-
                                                                   chée doit être fournie.
                                                                   Application au calcul de primitives, de dérivées k-ièmes.

```

## Autres mentions

Mots-clés cherchés : polynôme, racine, division euclidienne, factorisation, binôme, Taylor, interpolation, Lagrange, annulateur, irréductible, valuation, multiplicité, intègre.

**p. 8 — Ensembles de nombres usuels**
```text
Entiers naturels, divisibilité dans N, diviseurs, multiples.
Théorème de la division euclidienne.
```

**p. 8 — Calcul algébrique**
```text
Factorisation de a n ° b n par a ° b.
```

**p. 8 — Calcul algébrique, coefficients binomiaux et formule du binôme**
```text
                                                                                 !      triangulaires.
                                                                               n
Rappels sur la factorielle, les coefficients binomiaux.            Convention      = 0 pour k < 0 et k > n.
                                                                               k
Formule du binôme dans R.
```

**p. 10 — Nombres complexes : équations algébriques, racines n-ièmes**
```text
e) Équations algébriques

Pour P fonction polynomiale à coefficients complexes
admettant a pour racine, factorisation de P (z) par z ° a.
Résolution des équations du second degré dans C.                   Calcul des racines carrées d’un nombre complexe donné
Somme et produit des racines.                                      sous forme algébrique.

f ) Racines n-ièmes

Description des racines n-ièmes de l’unité, d’un nombre            Notation Un .
complexe non nul donné sous forme trigonométrique.                 Représentation géométrique.

```

**p. 13 — Équations différentielles, second membre polynôme**
```text
Description de l’ensemble des solutions de l’équation              Les étudiants doivent savoir déterminer une solution
à partir d’une solution particulière et des solutions de           particulière dans le cas d’un second membre polynôme,
l’équation homogène associée.                                      de la forme x 7! Ae∏x avec (A, ∏) 2 C2 , x 7! B cos(!x) et
                                                                   x 7! B sin(!x) avec (B, !) 2 R2 .
Existence et unicité de la solution d’un problème de Cau-          La démonstration de ce résultat est hors programme.
```

**p. 19 — Analyse asymptotique**
```text
Formule de Taylor-Young : pour f de classe C n , dévelop-
pement limité à l’ordre n en 0 de h 7! f (a + h).
```

**p. 23 — Espaces vectoriels, familles de polynômes**
```text
                                                                        Liberté d’une famille de polynômes à degrés distincts.
Base, coordonnées.                                                      Bases canoniques de Kn , Mn,p (K), Kn [X ]. Bases de poly-
                                                                        nômes à degrés échelonnés dans Kn [X ].

```

**p. 27 — Intégration**
```text
e) Inégalité de Taylor-Lagrange

Inégalité de Taylor-Lagrange.                                      La formule de Taylor avec reste intégral n’est pas exigible.
                                                                   L’égalité de Taylor-Lagrange est hors programme.
                                                                   On souligne la différence de nature entre la formule de
                                                                   Taylor-Young (locale) et l’inégalité de Taylor-Lagrange
                                                                   (globale).
```

Aucune mention dans le programme de : interpolation de Lagrange, polynôme annulateur, valuation, anneau intègre, morphisme d'anneaux, corps fini (seule « Lagrange » apparaît, dans l'inégalité de Taylor-Lagrange).
