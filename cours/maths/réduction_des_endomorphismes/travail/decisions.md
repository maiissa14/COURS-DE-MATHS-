# Décisions

## Contradictions
- **C1. Signe du polynôme caractéristique.** L1 (p9-10), L2 (p4), L3 (p2-3), L6 (p1-2) : det(X I_n - A), unitaire. L4 (p5), L5 (p7) : det(A - X I_n), de coefficient dominant (-1)^n. Version du programme officiel (PT) : det(x I_n - A), unitaire. Décision : χ désigne partout det(X I_n - A) ; la seconde convention est donnée en II.B.2 avec la mention de la version officielle et le lien det(A - X I_n) = (-1)^n χ_A(X) (L4 p5). Dans les exemples et preuves de L4 et L5, écrire « det(A - X I_n) » en toutes lettres, sans la noter χ. Lignes : R32, R61, R69, R70, R82 à R85, R89, R91, R96 à R98, R124, R130, R137, R143 à R145.
- **C2. Matrice triangulaire dans la définition de « trigonalisable ».** L2 (p9) : triangulaire supérieure. L1 (p16), L6 (p6) : supérieure ou inférieure. L3 (p7) : triangulaire. Version du programme officiel : « triangulaire », sans préciser. Décision : définition avec « triangulaire (supérieure ou inférieure) », mention de la forme de L2. Lignes : R148, R151.
- **C3. Sous-espace propre E_λ(u).** L1 (p6), L2 (p2), L3 (p2), L6 (p3) : défini seulement si λ est valeur propre. L5 (p3) : défini pour tout λ de K, éventuellement réduit au vecteur nul. Programme silencieux. Décision : définition pour une valeur propre, mention de la version de L5 (l'ensemble E_λ(u) garde un sens pour tout λ). Ligne : R14.
- **C4. Spectre.** L2 (p2) et L3 (p2-3) : en dimension finie. L1 (p5), L5 (p1), L6 (p1) : pour tout endomorphisme (utilisé en dimension infinie dans les exemples). Version du programme officiel : spectre en dimension finie. Décision : définition générale, mention du programme. Ligne : R4.

## Différences de forme (pas de contradiction)
- Endomorphisme diagonalisable : L5 part d'une base de vecteurs propres, les autres d'une matrice diagonale (version du programme). Les deux formes sont reliées par R114.
- Somme directe : L2 par l'unicité pour tout vecteur, L5 par le vecteur nul (version du programme). Reliées par R40.
- Colonnes propres dans K^n (L3, L4) ou dans M_{n,1}(K) (L1, L6) : identifiées.
- Ker(u - λ id) et Ker(λ id - u) : même ensemble.

## Hors programme
Critère retenu : voir « Règle « hors programme » en vigueur » en fin de fichier.
- Hors programme : endomorphismes qui commutent et sous-espaces propres, formule générale des coefficients de χ, matrice compagnon, polynôme caractéristique de l'endomorphisme induit, sous-espace stable d'une matrice réelle, combinaison linéaire de projecteurs, trace des puissances, trigonalisation effective (le programme PT l'exclut), indice de nilpotence et caractérisation des nilpotents, suites récurrentes d'ordre quelconque, systèmes différentiels.
- Non marqués : transposée et spectre, sommes de lignes, matrice de rang 1, unique valeur propre, puissances (applications directes) ; suites récurrentes d'ordre 2, équation différentielle d'ordre 2 à coefficients constants, éléments nilpotents (programme PTSI) ; théorème spectral (programme PT).
- Énoncés au programme dont seule la démonstration ne l'est pas : critère de trigonalisabilité (R154), théorème spectral (R132). Aucune mention à côté du titre.

## Énoncés à compléter
R26 (E non réduit à 0), R27 et R28 (F et G non réduits à 0), R42 (dimension finie), R46 (famille finie), R48 (valeurs propres distinctes), R65 (dimension finie), R91 (multiplicités, χ scindé), R100 (polynôme non constant), R108 (F non réduit à 0), R131 (avec multiplicité), R134 (n au moins 2), R155 (dimension finie), R176 (équation caractéristique, coefficients réels).

## Notations locales
- X est réservé à l'indéterminée : les colonnes propres s'écrivent V.
- P est réservé à la matrice de passage : les polynômes s'écrivent Q.
- V.B : suites notées (y_k), colonnes U_k. V.C : fonctions colonnes U(t) et W(t).

## Autres choix
- Preuves identiques dans plusieurs sources : une seule rédigée, la plus complète. Preuves différentes : « Première preuve », « Deuxième preuve ».
- Les erreurs repérées dans les sources sont indiquées (mot ERREUR) dans la colonne « décision » du tableau ; le fil de rédaction les recopie dans ses signalements au format prévu.
- Page 1 de L1 (couverture) et portrait de L2 p1 : non repris.

## Mise à niveau avec les prompts actuels (23/12/2026)
- Figure R29 (projection sur F parallèlement à G) faite en TikZ. Rien d'autre n'est modifié.

## Règle « hors programme » en vigueur (23/12/2026)
- Elle remplace toute décision antérieure sur ces mentions : mention seulement si l'un des programmes exclut la notion noir sur blanc, ou si elle en découle. Tout le reste : aucune mention, même absent des deux programmes. Aucun contenu retiré.
- Exclusions et notions marquées : caractérisations d'une somme directe de plus de trois sous-espaces (PT) : R41, R42 ; démonstration de « trigonalisable si et seulement si le polynôme caractéristique est scindé » (PT) : R154 ; trigonalisation effective (PT) : R159 à R163, R174, R182.
- Mention retirée le 23/12/2026 (dernière révision) : R97, R98, R108, R165, R167, R168, R169, R170, R178, R179, R180, R181, R183.
