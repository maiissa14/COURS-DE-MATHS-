# Signalements : partie IX (sphères)

## Contradictions traitées
- C5 (R393, R394), rayon d'une sphère : R > 0 (L5 p.18, L7 p.12) ou R ≥ 0 (L3 p.19, L7 p.13). Les deux définitions sont gardées, avec une remarque ; le programme ne tranche pas.

## Énoncés complétés
- R404, sphère de diamètre [AB] (L3 p.19, L6 p.4, L7 p.13) : ajout « A et B distincts » ; décision de lecture (un diamètre suppose deux points distincts).
- R399, forme développée (L3 p.19, L5 p.18) : précisé « a, b, c, d réels » et les valeurs des coefficients, reprises de L5 p.18.
- R411, plan tangent en A (L3 p.24) : ajout R > 0, pour que le vecteur AΩ soit non nul (il est dit vecteur normal) ; L5 p.18 définit la sphère avec R > 0.
- R412, caractérisation du plan tangent (L3 p.24) : même ajout R > 0, même justification.
- R416, intersection de deux sphères : la remarque tirée de L6 p.4 précise « cercle (pour deux sphères non confondues) », à cause du cas des sphères confondues traité par L5 p.19.

## Lignes sans mention hors programme (au programme)
- R396, boule de centre Ω et de rayon R.
- R397, inéquation cartésienne d'une boule.

## Changements de notation
- Équation développée : x² + y² + z² + ax + by + cz + d = 0 ; la discussion de L5 (coefficients -2a, -2b, -2c) est réécrite avec x_Ω, y_Ω, z_Ω.
- Centre A (L5) noté Ω ; rayons r_1, r_2 (L5) notés R_1, R_2 ; distance des centres d (L5) notée δ ; rayon du cercle d'intersection r (L7) noté R'.
- Point de tangence M (L7) noté A ; distances d_a, d_b (L7) notées d(Ω, P_a), d(Ω, D_b).
- R415 : droites D, D' et points A, A' (L6) notés D_1, D_2 et A_1, A_2 ; rayon r noté R.

## Passages illisibles et exercices sans correction
- Aucun passage illisible ; aucun exercice écarté.
- R415 : exemple sans calcul numérique (démarche seule).
- Renvoi « Exo 17.10 » (L5 p.19) non recopié.

## Figures à extraire
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R395 | IX.A.1 Sphère et boule | après la remarque sur les deux définitions de la sphère | L3 p.19 | sphère de centre Ω et de rayon R, point M
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R407 | IX.B.1 Sphère et plan | après le renvoi à la preuve de la proposition « Intersection d'une sphère et d'un plan » | L5 p.18 | coupe d'une sphère S de centre Ω par un plan P
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R413 | IX.B.2 Plan tangent à une sphère | après le corollaire « Caractérisation du plan tangent en un point » | L3 p.24 | sphère de centre Ω et plan tangent en A

## Erreurs repérées
ERREUR | R393 | corps/IX.tex | L7 p.12 | Soient Ω un point du plan... l'ensemble des points M du plan | Soient Ω un point de l'espace... l'ensemble des points M de l'espace | titre « Sphère » et proposition 16.24
ERREUR | R408 | methodes/IX.tex | L7 p.24 | coupe la sphère S en en un cercle | coupe la sphère S en un cercle | mot répété
ERREUR | R409 | exemples/IX.tex | L7 p.25 | quotient de la norme de AΩ ∧ u par la norme de u, suivi d'une parenthèse fermante isolée | supprimer la parenthèse isolée | aucune parenthèse ouvrante correspondante
