# Signalements : partie I

## Contradictions traitées
- C1 (R2) : corps K. Cadre K = R ou C ; la version « corps quelconque » (L3 p.1) est mentionnée en une phrase.
- C2 (R27) : sens de « matrice élémentaire ». E_{i,j} retenu ; courte mention de l'autre vocabulaire (L3).

## Énoncés complétés ou précisés
- R1, L1 p.1 / L2 p.2-3 : (n,p) dans (N*)^2 ajouté dans la définition (L1 p.1, L2 p.3).
- R13, L2 p.3 ; R16, R17, L1 p.1 et L3 p.2-3 : cadre « Soit A dans M_{n,p}(K) » explicité (texte voisin).
- R22, L3 p.3 : neutre écrit des deux côtés, A+0 = 0+A = A (L2 p.4).
- R24, L2 p.4 : « Soient ℓ dans N*, A_k dans M_{n,p}(K) » (texte de la remarque).
- R45, L2 p.7 : tailles explicites (A, B de taille (n,p), C de taille (p,q), et cas symétrique) au lieu de « sous réserve d'existence », déduites de la preuve L2 p.26.
- R48, L1 p.2 / L3 p.5 : tailles explicites A 0_{p,q} = 0_{n,q} et 0_{q,n} A = 0_{q,p}, déduites de la définition du produit.
- R49, L2 p.7 : tailles (n,p) et (p,q) explicites (preuve L2 p.26).
- R50, L2 p.7 : tailles explicites (preuve L2 p.27).

## Exemples et exercices sans correction
- R56 (L2 p.17) : simple constat (« on retrouve ainsi »), sans développement.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/I.tex | R28 | I.B.3 Combinaisons linéaires et matrices élémentaires | après le vocabulaire sur « matrice élémentaire » (suite de la définition de E_{i,j}) | L2 p.4 | Schéma de la matrice élémentaire E_{i,j}
FIGURE FAITE (TikZ) | corps/I.tex | R32 | I.C.1 Définition du produit | après la phrase « Dans ce calcul interviennent les coefficients de la i-ème ligne de A et ceux de la j-ème colonne de B. » | L1 p.5 (sinon L2 p.5 ou L3 p.4) | Disposition pratique du produit ligne-colonne
FIGURE FAITE (TikZ) | exemples/I.tex | R34 | I.C.1 Définition du produit (Annexe B) | à la fin de l'exemple « Produit de deux matrices, étape par étape » | L3 p.4 | Trois dispositions du même produit

## Notations et rédaction
- α, β (L3) renommés λ, μ (R20, R22, R23) ; dans R23, « nA » (n occurrences) devient « mA » car n désigne le nombre de lignes.
- c_{ij}, x_{ik}, y_{lj} (L3) écrits [C]_{i,j}, [AB]_{i,k}, [BC]_{l,j} (R33, R34, R47).
- R35 : les vecteurs u, v et leurs coefficients (longueur n) deviennent les matrices A, B et la longueur p (u désigne une application linéaire).
- R38 : exposant p noté m.
- R49 (preuve) : indices (a,b) et indice de somme c (L2 p.26) renommés (s,t) et h, pour ne pas confondre avec les coefficients.
- R52 : la colonne Γ à coefficients γ (L1 p.5) est notée X à coefficients μ ; la ligne Λ est conservée (annoncée par « On note »). La notation ^T y est utilisée avant sa définition (I.D) : renvoi ajouté dans le texte.
- R55 : la notation Diag est glosée dans la méthode (définie plus loin, partie III).
- R50 (preuve) : « proposition 4 de la page 669 » remplacé par un renvoi à la proposition R49.
- R33 : renvoi aux exercices de L1 omis (D6).
- attendus.tex : défauts de conversion du programme rétablis (« si n ⩾ 2 », X_0+Y, δ_{i,j}, A^⊤, L(E,F), marques « F » retirées, pieds de page omis).

## Erreurs des sources
ERREUR | R47 | preuves/I.tex | L2 p.26 | « [A(BC)]_{i,j} = … = somme pour ℓ de 1 à q, somme pour k de 1 à q » | la première somme porte sur ℓ de 1 à p | ligne précédente : somme pour ℓ de 1 à p de a_{i,ℓ}[BC]_{ℓ,j}

## Exercices sans correction écartés
- R23 (L3 p.3) : sommes et scalaires.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R38 (L3 p.8) : produits et puissances.

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R13, R14, R15.
