# Signalements — partie I

## Contradictions
Aucune contradiction Cn dans la partie I.

## Erreurs de source (recopiées telles quelles dans le cours)
ERREUR | R58 | corps/I.tex | L4 p.5 | « l'aire orientée du parallélépipède » | « le volume orienté du parallélépipède » | phrase suivante (parallélépipède « aplati ») et notation du volume
ERREUR | R70 | corps/I.tex | L4 p.5 | base de ℝ³ si et seulement si det(u, v) ≠ 0 | det(u, v, w) ≠ 0 | première phrase du même théorème
ERREUR | R21 | preuves/I.tex | L5 p.3 | det(u, v') = det (a 0 ; b d−(b/a)c) | det (a 0 ; c d−(b/a)c) | colonnes u = (a, c) et v' = (0, d−(b/a)c)
ERREUR | R41 | preuves/I.tex | L1 p.12 | φ(λA+μB), où B ne diffère de A que par la première colonne | φ de la matrice de première colonne λ(a,c)+μ(a′,c′), la seconde restant (b,d) | λA+μB multiplie aussi la seconde colonne par λ+μ ; la conclusion porte sur la linéarité par colonne
ERREUR | R78 | preuves/I.tex | L1 p.12 | φ(λA+μB), même écriture à l'ordre 3 | φ de la matrice de première colonne λC₁+μC₁′, les autres colonnes inchangées | le calcul développé ne change que la première colonne
ERREUR | R67 | exemples/I.tex | L8 p.3 | « volume du parallélogramme » | « volume du parallélépipède » | trois vecteurs AB, AC, AD et un volume

## Points à vérifier
- R21 (L5 p.3) : la preuve ne traite que le cas a ≠ 0 (le cas a = 0 manque) ; dimension 3 « de façon analogue ». Recopiée telle quelle.
- R86 (L1 p.4) : le renvoi interne « formule de la proposition 3 » est remplacé par la référence à la formule à six termes.
- R58 : la source note le volume algébrique par une lettre surlignée ; le cours l'écrit en toutes lettres.

## Énoncés complétés
- R17 | L4 p.2, L7 p.1 | ajout : « Soient u et v deux vecteurs du plan » | cadre de la définition du déterminant.
- R59 | L4 p.5, L7 p.2 | ajout : « Soient u, v, w trois vecteurs de l'espace » ; lien explicite entre volume nul et det nul | phrases voisines des deux sources.
- R69 | L4 p.5, L7 p.2 | ajout : application (u,v,w) ↦ det(u,v,w) sur les vecteurs de l'espace | contexte.
- R44 | L4 p.4 | ajout : a, b, c, d ∈ 𝕂 | définition de la matrice d'ordre 2.
- R98 | L6 p.1 | ajout : B base du plan (resp. de l'espace), quantification des vecteurs | construction de L6.
- R100, R101 | L6 p.1 | ajout : B base du plan (resp. de l'espace) | idem.
- R102 | L6 p.1 | ajout : B base directe | les unités d'aire et de volume de L6 sont des bases directes.
- R35, R70 | L2 p.4 | ajout : B base canonique et quantification des vecteurs | L2 p.4.
- R52 | L3 p.13 | la correction cite « exemple 1.3.3 » : seule la conclusion est reprise.

## Changements de notation
- Vecteurs v₁, v₂, v₃ (L5), x₁, x₂, x₃ (L2), u, v, w (L4, L6) : u⃗, v⃗, w⃗.
- Disposition (a c ; b d) de L1 ramenée à (a b ; c d).
- Base (i, j, k) notée (ı⃗, ȷ⃗, k⃗) ; angle φ de L4 noté α ; application f de L1 notée φ ; matrice A′ notée B.
- Lettres a…i de L8 (ordre 3) remplacées par a_{i,j}.

## Figures à extraire
FIGURE | corps/I.tex | R2 | I.A.1 | encadré « Un peu d'histoire » | L2 p.1 | Portrait d'Alexandre Vandermonde (non faite : portrait, impossible en TikZ)
FIGURE | corps/I.tex | R4 | I.A.1 | encadré « Note historique » | L4 p.1 | Portrait de Jérôme Cardan (non faite : portrait, impossible en TikZ)
FIGURE FAITE (TikZ) | corps/I.tex | R22 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L4 p.2 | Parallélogramme et hauteur $h$, avec $\sin\theta=h/\|\vec u\|$
FIGURE FAITE (TikZ) | corps/I.tex | R23 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L2 p.4 | Parallélogrammes d'aires algébriques $+\mathcal A$ et $-\mathcal A$
FIGURE FAITE (TikZ) | corps/I.tex | R24 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L7 p.1 | Parallélogramme engendré par $\vec u$ et $\vec v$
FIGURE FAITE (TikZ) | corps/I.tex | R25 | I.B.2 | énoncé « Aire géométrique du parallélogramme » | L8 p.2 | Aire du parallélogramme dans un repère : valeur absolue du déterminant
FIGURE FAITE (TikZ) | corps/I.tex | R26 | I.B.2 | énoncé « Aire géométrique du parallélogramme » | L5 p.2 | Parallélogramme engendré par deux vecteurs dans un repère
FIGURE FAITE (TikZ) | corps/I.tex | R42 | I.B.5 | énoncé « Déterminant d'une matrice d'ordre 2 » | L5 p.1 | Diagonales d'une matrice d'ordre 2
FIGURE FAITE (TikZ) | corps/I.tex | R64 | I.C.2 | énoncé « Parallélépipède défini par trois vecteurs » | L5 p.3 | Parallélépipède engendré par $\vec u,\vec v,\vec w$
FIGURE FAITE (TikZ) | corps/I.tex | R62 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L4 p.5 | Parallélépipède avec normale $\vec n$, hauteur $h$ et angle $\alpha$, $\cos\alpha=h/\|\vec w\|$
FIGURE FAITE (TikZ) | corps/I.tex | R63 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L2 p.4 | Parallélépipède de volume algébrique positif
FIGURE FAITE (TikZ) | corps/I.tex | R65 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L7 p.2 | Parallélépipède engendré par $\vec u,\vec v,\vec w$
FIGURE FAITE (TikZ) | corps/I.tex | R66 | I.C.2 | énoncé « Volume géométrique du parallélépipède » | L8 p.3 | Volume du parallélépipède : valeur absolue du déterminant
FIGURE FAITE (TikZ) | corps/I.tex | R92 | I.D.1 | énoncé « Unité d'aire orientée, unité de volume orienté » | L6 p.1 | Unités d'aire et de volume orientés
FIGURE FAITE (TikZ) | preuves/I.tex | R27 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …la matrice $\begin{pmatrix}a&0\\0&d\end{pmatrix}$ vaut $ad$. » | L5 p.3 | Rectangle de côtés $a$ et $d$ dans un repère
FIGURE FAITE (TikZ) | preuves/I.tex | R28 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …ngle et qu'on l'avait collé à la place d'un autre triangle). » | L5 p.3 | Transformation d'un parallélogramme en un parallélogramme de même aire
FIGURE FAITE (TikZ) | preuves/I.tex | R29 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …a&0\\0&d-\frac bac\end{pmatrix}=ad-bc=\det(\vec u,\vec v).\] » | L5 p.4 | Parallélogramme ramené à un rectangle
FIGURE FAITE (TikZ) | exemples/I.tex | R83 | Annexe B, partie I | exemple « Calcul par la règle de Sarrus » | L5 p.2 | Règle de Sarrus appliquée à l'exemple, diagonales tracées
FIGURE FAITE (TikZ) | exemples/I.tex | R96 | Annexe B, partie I | exemple « Aires orientées de quatre parallélogrammes » | L6 p.6 | Quatre parallélogrammes quadrillés et leurs déterminants
FIGURE FAITE (TikZ) | exemples/I.tex | R103 | Annexe B, partie I | exemple « Calculs d'aires et de volumes orientés » | L6 p.1 | Trois dessins illustrant la multilinéarité
FIGURE FAITE (TikZ) | methodes/I.tex | R81 | I.C.5 (Annexe C) | méthode « règle de Sarrus » | L1 p.4 | Schéma de la règle de Sarrus, lignes recopiées
FIGURE FAITE (TikZ) | methodes/I.tex | R82 | I.C.5 (Annexe C) | méthode « règle de Sarrus » | L5 p.2 | Schéma de la règle de Sarrus, colonnes recopiées

## Exercices sans correction écartés
- R31 (L8 p.2) : aire et angle orienté.
- R32 (L5 p.4) : aire du parallélogramme (7,3), (1,4).
- R53 (L5 p.4) : déterminants, matrices numériques 2×2.
- R67 (L8 p.3) : volume et distance d'un point à un plan.
- R68 (L5 p.4) : volume d'un parallélépipède.
- R89 (L5 p.4) : déterminants, matrices d'ordre 3.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R54 (L5 p.4) : déterminants, matrices littérales 2×2.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R99.
