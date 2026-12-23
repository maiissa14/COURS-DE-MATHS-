# Signalements : partie II

## Contradictions traitées
- C1 (R69, R70, R89, R91, R97) : cours écrit avec det(X I_n - A) (version du programme) ; la convention det(A - X I_n) est mentionnée en II.B.2 avec le lien (-1)^n. Dans les preuves et exemples issus de L4 et L5, « det(A - X I_n) » est écrit en toutes lettres.

## Énoncés complétés
- R53 (L3:p3) : ajout « A dans M_n(K), λ dans Sp(A) » (contexte de la définition 3 de L3).
- R61 (L4:p3, L5:p8) : « D n'a pas d'autre valeur propre » et « e_i base canonique » réunis (L5 exemple 7, L4 exemple 5).
- R62 (L3:p4) : ajout « A dans M_n(K), λ dans K » (contexte).
- R65 (L1:p9) : « E de dimension finie » (titre du paragraphe 1.4 et preuve de L1).
- R75 (L6:p1-2, L4:p5) : « deux à deux distinctes » explicité (L6).
- R88 (L5:p9) : ajout « n non nul » (existence d'un vecteur propre complexe).
- R91 (L4:p7-8, L5:p8, L2:p10) : « comptées avec leur multiplicité, polynôme caractéristique scindé » (L2 p10 : « comptées avec leur multiplicité » ; L4 exemple 12 : factorisation en n facteurs).
- R96 (L3:p4, L1:p17) : « avec leur multiplicité » (remarque L1 p16-17).
- R99 (L5:p12) : « Q non nul » pour la définition de la multiplicité (L5 p13 : « polynôme non nul »).
- R100 (L1:p11, L5:p12-13) : « polynôme non constant », coefficient dominant non nul (L5) ; même condition reportée sur la somme des multiplicités et d'Alembert-Gauss.
- R103, R105, R106, R110 : « E de dimension finie » (chapitre « en dimension finie » des sources) ; R105 : valeurs propres « distinctes » (L1 p11, « p racines distinctes »).
- R107 (L2:p6) : valeurs propres notées λ et son conjugué ; même énoncé.
- R108 (L2:p6) : « F non réduit à 0, E de dimension finie » (preuve par base de F complétée ; chapitre en dimension finie).

## Changements de notation
- Matrice M des sources renommée A (L2, L1 exemples) ; dans R87, M reste la variable de l'application u(M) = TM.
- Colonnes propres X, X_i, Z renommées V, V_i (annoncé dans le cours, II.A.1) ; R88 : parties réelle et imaginaire V', V''.
- Polynômes P renommés Q ; quotient Q_1 ; racine α renommée λ (R99) ; multiplicité d'une racine m(λ) notée m_λ(Q).
- R55 : réel α renommé λ. R58 : vecteur t de L1 renommé x. R78 : vecteur a de L1 supprimé (triplet (x,y,z)).
- Blocs B, C (ou A, B) renommés R, S ; dimension p renommée q ; nombre de valeurs propres p renommé r.
- Tr renommé tr ; i renommé \mathrm{i} ; j (racine cubique de l'unité, R57, R84) conservé. Lettres f, g, h des exemples conservées.

## Choix de rédaction
- R68 placé après R71 (il mentionne les racines de χ_u), sous II.B.3.
- R68 (L1 p12) : parenthèse manquante « λ id - u)(x) » rétablie, comme indiqué dans le tableau.
- R75 : renvoi au résultat R48 de la partie I ; R86 renvoie à la méthode R18 ; R91 renvoie à R146 (partie IV) : références à vérifier à la compilation.
- R97 : forme « première ligne » (R167) et R130 (diagonalisabilité) seulement évoqués par la partie, sans référence numérotée.

## Passages non repris (sans correction dans les sources)
- R79 (L2 p4) : question « Quelle est la matrice de u dans cette base ? » sans réponse, omise.
- R100 (L1 p11) : question « Sur R, que dire de X^2+1, X^2+4X+4, X^4+1, X^4-1 ? » sans réponse, omise.
- R111 (L1 p11, p23) : « déterminer les sous-espaces propres » non corrigé, seule la question des valeurs propres est reprise.
- R73 (L6 p9) : renvoi aux exercices 3.11 à 3.17 de la source, omis.
- R94 (L3 p4) : pictogramme d'avertissement décoratif, rendu par l'encadré « Mise en garde ».

## Figures
Aucune figure à extraire.

## Erreurs et incohérences des sources
ERREUR | R52 | latex/corps/II.tex | L1:p12 | « L'ensemble des vecteurs propres de A associés à λ est appelé sous-espace vectoriel propre » | ajouter la colonne nulle (non repris dans le cours : formulation L6/L3 retenue) | L1 p6 et égalité avec le noyau
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « donc -1 n'est pas valeur propre » | « donc y s'exprime en fonction de z : -1 est bien valeur propre » (supprimer la conclusion) | la suite trouve dim E_{-1}(A) = 1
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « (1I_3 - A)V = 0 » | (-1I_3 - A)V = 0 | la ligne suivante calcule -1I_3 - A
ERREUR | R64 | latex/exemples/II.tex | L1:p24 | « A serait (éventuellement) semblable à 4I_3, c'est-à-dire u = 4 id : impossible » (pour exclure 4 triple) | conclure par la trace seule : 7 = 8 + λ donne λ = -1 différent de 4 | l'argument suppose A diagonalisable
ERREUR | R69 | latex/preuves/II.tex | L2:p4 | dernière ligne du déterminant : « a_{n,n-1} » (m_{n,n-1} dans la source) | -a_{n,n-1} | les autres coefficients hors diagonale de XI_n - A sont précédés du signe moins
ERREUR | R69 | latex/preuves/II.tex | L1:p10 | « + somme des (-1)^{i+n} a_{i,n} Δ_{i,n} » | coefficient -a_{i,n} | la dernière colonne de XI_n - A contient -a_{i,n}
ERREUR | R76 | latex/exemples/II.tex | L1:p21 | « Polynôme caractéristique de u » et « χ_u(X) = (X-2)(X-5)(X+1) » | f et χ_f | l'exemple porte sur f
ERREUR | R77 | latex/exemples/II.tex | L1:p21 | « χ_u(X) = (X-1)(X+i)(X-i) » | χ_g | l'exemple porte sur g
ERREUR | R99 | latex/corps/II.tex | L2:p5 | « λ racine d'ordre de multiplicité m si et seulement si » (i) Q = (X-λ)^m Q_1 ; (ii) Q(λ) = ... = Q^{(m-1)}(λ) = 0 | ajouter Q_1(λ) non nul en (i) et Q^{(m)}(λ) non nul en (ii) (sinon : multiplicité au moins m) | définition « plus grand entier » de L5 p12, rappelée juste avant dans le même encadré
ERREUR | R109 | latex/preuves/II.tex | L1:p11 | bloc supérieur gauche « X - λ » dans le déterminant par blocs | (X - λ)I_q | la matrice de u a pour bloc λI_q
ERREUR | R111 | latex/exemples/II.tex | L1:p23 | « m_{-1}(h) = 2, m_1(h) = 1 » | m_1(h) = 2 et m_{-1}(h) = 1 | χ_h = (X-1)^2 (X+1)

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R88, R89.
