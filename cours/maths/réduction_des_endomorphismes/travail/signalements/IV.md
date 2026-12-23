# Signalements : partie IV

## Contradictions
- C2 (R148, R151) : « triangulaire (supérieure ou inférieure) » retenu ; version à matrice triangulaire supérieure mentionnée, ainsi que la formulation du programme (« triangulaire », sans préciser).

## Énoncés complétés
- R155, L1 p17 : « de dimension finie » ajouté (présent dans L6 p6).
- R146, L1 p17 : ajout « les λ_i étant deux à deux distincts » (écriture de χ_u avec les multiplicités).
- R154, L1 p16, L2 p9 : cadre commun u et A, dimension finie n ≥ 1 (contexte des sources).
- R164 à R170, L2 p11-12 : E de dimension finie n ≥ 1 (L2 p11 : « E désigne toujours un espace de dimension finie n » ; p ∈ N*).
- R165 : « plus petit entier ν tel que u^ν = 0 » explicité.
- R169, L2 p12 : hypothèse « x tel que u^(n-1)(x) ≠ 0 » reprise de la preuve ; « si n ≥ 2 » ajouté à la non-diagonalisabilité (pour n = 1, u = 0 ; la matrice affichée avec des 1 suppose n ≥ 2).

## Passages illisibles
- Aucun.

## Exercices sans correction
- R166 : la question sur l'indice de nilpotence, non corrigée, est écartée (seule l'affirmation est gardée).

## Figures
- Aucune.

## Changements de notation
- p (indice de nilpotence) devient ν ; p (nombre de valeurs propres) devient r ; n_i devient m_λ ; Tr devient tr.
- Colonnes X, X_i, C_i deviennent V, V_i ; matrice M devient A (ou B pour la matrice de u dans la preuve de R154) ; blocs ⋆, M' deviennent R, S ; P', T deviennent P_1, T_1 ; matrice M de R169 devient N.
- Méthode 3.8 et exemple 3.9 de L6 : valeur propre β devient μ ; scalaires a, b deviennent α, β. Coefficients λ_i de la combinaison linéaire (preuve de R168) deviennent α_i.
- R158 : « scindé simple » écrit « scindé à racines simples » ; renvoi au « théorème 3.15 » (à lire proposition 3.15) non repris.

## Remarques
- R159 : « on peut toujours choisir e_2 de sorte que la matrice soit (λ 1 ; 0 λ) » est affirmé sans justification dans L2 p10.

## Erreurs
ERREUR | R154 | preuves/IV.tex | L2 p9 | P_1^{-1} B P_1 (bloc inférieur droit du produit par blocs) | P_1^{-1} S P_1 | T_1 = P_1^{-1} S P_1 à la ligne précédente
ERREUR | R146 | corps/IV.tex | L1 p17 | cas matriciel : « On suppose que χ_u est scindé sur K » | χ_A | l'énoncé porte sur la matrice A et écrit ensuite χ_A(X)
ERREUR | R160 | exemples/IV.tex | L1 p25 | « soit une base de R^3 » | base de R^2 | A est de taille 2
ERREUR | R161 | corps/IV.tex | L2 p11 | racine triple et dim E_λ = 2 : diagonale λ_1, λ_2, λ_2 | λ, λ, λ | « λ est racine triple »
ERREUR | R161 | corps/IV.tex | L2 p11 | cas dim E_λ = 1 « sera abordée en fin de chapitre » | supprimer l'annonce (ou traiter le cas) | aucun passage ne traite ce cas

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R154, R159, R160, R161, R162, R163.
