# Recoupement : polynômes (niveau 1)

Les preuves vont en Annexe A, les exemples en Annexe B, les méthodes en Annexe C ; la colonne « place » donne le point du plan où se fait le renvoi. « ERREUR » dans « décision » : recopier la source telle quelle et signaler (détail dans `decisions.md`).

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Idée de polynôme formel : distinction entre polynôme et fonction polynomiale ; un polynôme peut s'évaluer en un nombre, une matrice, une fonction | remarque | L1:p1,L2:p2,L5:p5 | I.A.1 | mixte |
| R2 | Polynôme à une indéterminée à coefficients dans K : expression a_0 + a_1 X + … + a_n X^n ; coefficients, indéterminée X, ensemble K[X] | définition | L2:p2,4-5,L3:p1,L4:p1,L5:p5 | I.A.1 | mixte ; version du programme (la construction formelle est à part, R6) ; ERREUR L3 p.1 et L5 p.5 : (a_0,…,a_n) dans K^n pour n+1 coefficients, lire K^(n+1) |
| R3 | X n'est ni un nombre, ni une valeur, ni une variable : on ne dit pas « posons X = 1 » mais « évaluons en 1 » | mise en garde | L1:p2-3,L4:p1 | I.A.1 | mixte |
| R4 | Polynômes à plusieurs indéterminées, exemple X^2 + 3XYZ + 5X^2 Y | remarque | L5:p5 | I.A.1 | HP PT/PTSI ; garder L5 |
| R5 | Écriture somme de k=0 à +infini des a_k X^k : somme en fait finie (les coefficients sont nuls à partir d'un certain rang) | remarque | L1:p2,L2:p4-5 | I.A.1 | mixte |
| R6 | Construction formelle : polynôme = suite presque nulle d'éléments de K (nulle à partir d'un certain rang) | définition | L1:p1,L2:p3,L5:p5 | I.A.2 | HP PT/PTSI (« la construction de K[X] est hors programme ») ; mixte ; ne pas fusionner avec R2 |
| R7 | Somme, produit et multiplication par un scalaire de deux suites presque nulles : ce sont encore des polynômes | proposition + preuve | L1:p1-2,L2:p3,28 | I.A.2 | HP PT/PTSI (construction) ; deux preuves : L1 p.2 (sous-groupe, rang 2N) et L2 p.28 (indices n+m) |
| R8 | Notation polynomiale : avec X = (0,1,0,0,…), X^k a son 1 au rang k et toute suite presque nulle s'écrit de façon unique somme des a_k X^k | théorème + preuve | L1:p2,L2:p4 | I.A.2 | HP PT/PTSI (construction) ; mixte ; preuve L1 p.2 |
| R9 | Une fois la notation polynomiale acquise, on oublie que les polynômes ont été construits comme des suites | remarque | L1:p2,L2:p4 | I.A.2 | HP PT/PTSI (construction) ; mixte |
| R10 | Égalité de deux polynômes : P = Q si et seulement si les coefficients respectifs sont égaux (identification des coefficients) | définition / propriété | L1:p1,L2:p3,L4:p1,L5:p5 | I.A.3 | mixte ; énoncé à compléter : L4 et L5 écrivent « si », le sens est « si et seulement si » (L1, L2) |
| R11 | Deux polynômes égaux ont le même degré | remarque | L5:p6 | I.A.3 | garder L5 |
| R12 | Utilité de l'identification : calculer un polynôme de deux façons et identifier les coefficients pour obtenir des formules (coefficients binomiaux) | méthode | L5:p6 | I.A.3 | garder L5 ; illustrée par R13 |
| R13 | Formule de Vandermonde : somme des C(a,k) C(b,n-k) = C(a+b,n), et cas a = b = n, par le coefficient de degré n de (X+1)^(a+b) | exemple + correction | L1:p2-3 | I.A.3 | garder L1 ; à placer après le produit si besoin (Annexe B) |
| R14 | Polynôme nul, noté 0 (tous les coefficients sont nuls) ; polynôme 1 | définition | L1:p1,L2:p3,L4:p1 | I.A.4 | mixte |
| R15 | Polynôme constant ; identification de K avec les polynômes constants ; multiplier par le scalaire revient à multiplier par le polynôme constant | définition + remarque | L1:p1,L2:p5,L4:p1,L5:p5 | I.A.4 | mixte |
| R16 | Monôme : polynôme ayant un seul terme non nul, du type c X^k avec c non nul | définition | L2:p4,L4:p2,L5:p5 | I.A.4 | mixte |
| R17 | Inclusion de R[X] dans C[X] | remarque | L2:p5,L4:p2 | I.A.4 | mixte |
| R18 | Vocabulaire (culture générale) : noms selon le degré (affine, quadratique, cubique, quartique, quintique, sextique), le nombre d'indéterminées, le nombre de termes | remarque | L5:p5 | I.A.4 | HP PT/PTSI ; garder L5 |
| R19 | Somme de deux polynômes ; compléter par des coefficients nuls si les degrés diffèrent | définition | L1:p1,L2:p3,5,L3:p1,L4:p2,L5:p6 | I.B.1 | mixte |
| R20 | Produit d'un polynôme par un scalaire | définition | L1:p2,L2:p3,L3:p1,L4:p2,L5:p7 | I.B.1 | mixte ; la preuve de λP = (λ a_k) comme produit par le polynôme constant est en L1 p.2 |
| R21 | Combinaison linéaire de deux polynômes | définition | L5:p7 | I.B.1 | garder L5 |
| R22 | Opposé d'un polynôme | propriété | L5:p6 | I.B.1 | garder L5 |
| R23 | K[X] muni de + et de la multiplication par un scalaire est un K-espace vectoriel | propriété | L5:p7 | I.B.1 | garder L5 ; sans preuve dans les sources (chapitre « Espaces vectoriels » du programme) |
| R24 | Produit de deux polynômes : c_k = somme des a_i b_(k-i) ; écriture somme sur i + j = k | définition | L1:p1-2,L2:p3,5,L3:p1,L4:p2,L5:p7 | I.B.2 | mixte |
| R25 | Écriture de la somme et du produit avec des sommes de 0 à +infini | exemple | L2:p5 | I.B.2 | garder L2 |
| R26 | Calculer un produit de polynômes en distribuant | méthode | L5:p7 | I.B.2 | garder L5 |
| R27 | Puissances d'un polynôme, convention P^0 = 1 | définition | L2:p4 | I.B.2 | garder L2 |
| R28 | Règles de calcul : commutativité, associativité, élément neutre (0 pour +, 1 pour ×), distributivité | proposition + preuve | L1:p2,L2:p3-4,L3:p4,L4:p2,L5:p6-7 | I.B.3 | mixte (forme la plus complète) ; preuve L1 p.2 |
| R29 | (K[X], +, ×) est un anneau commutatif, de neutres 0 et 1 | théorème + preuve | L1:p2 | I.B.3 | HP PT/PTSI (structure d'anneau) ; garder L1 ; preuve commune avec R28 |
| R30 | Formule du binôme dans K[X] | proposition + preuve | L2:p4,L3:p4,L5:p7 | I.B.4 | mixte ; garder les hypothèses de L2 (A, B quelconques, n dans N) ; L5 suppose n non nul, P et Q non nuls (restriction inutile vu la convention P^0 = 1) ; preuve L2 : simple renvoi au cas réel, à signaler |
| R31 | Identités remarquables : (P+Q)^2, (P-Q)^2, (P+Q)(P-Q) | propriété | L5:p7 | I.B.4 | garder L5 |
| R32 | Formule de Bernoulli : P^n - Q^n = (P-Q) × somme de k=0 à n-1 des P^k Q^(n-1-k) | propriété | L5:p7 | I.B.4 | garder L5 ; sans preuve dans la source |
| R33 | Composée P∘Q, notée aussi P(Q) ; somme finie ; P(X) = P ; vocabulaire « composer à droite / à gauche » | définition | L1:p4,L2:p9,L4:p2,L5:p8 | I.B.5 | mixte ; L5 suppose P et Q non nuls (inutile d'après L1, L2, L4) |
| R34 | Compatibilité : (λA + μB)∘P = λ(A∘P) + μ(B∘P) et (AB)∘P = (A∘P)(B∘P) | propriété | L2:p9 | I.B.5 | garder L2 ; preuve « similaire » à celle de R80 |
| R35 | Ne pas confondre P(X+1), composée, et le produit de P par X+1, que l'on écrit (X+1)P | mise en garde | L5:p8 | I.B.5 | garder L5 |
| R36 | Conjugué d'un polynôme de C[X] : on conjugue les coefficients ; conjugué de λP+Q, de PQ, de P∘Q ; le conjugué de X est X | définition + propriété | L1:p5 | I.B.6 | HP PT/PTSI ; garder L1 ; sans preuve dans la source |
| R37 | Degré d'un polynôme non nul ; convention deg 0 = -infini | définition | L1:p1,L2:p5,L3:p1,L4:p1,L5:p5 | I.C.1 | mixte ; justification de l'existence du maximum en L2 p.5 ; notation d°P de L3 renommée |
| R38 | Coefficient dominant d'un polynôme non nul ; le polynôme nul n'en a pas | définition | L1:p1-2,L2:p6,L4:p1,L5:p5 | I.C.1 | mixte |
| R39 | Polynôme unitaire (ou normalisé) | définition | L1:p1,L2:p6,L4:p2,L5:p5 | I.C.1 | mixte |
| R40 | Normaliser un polynôme non nul : le diviser par son coefficient dominant | définition | L5:p7 | I.C.1 | garder L5 ; énoncé à compléter : polynôme non nul |
| R41 | Degré et coefficient dominant de 7X^3+2X^2-X+5 ; X^2+3X-1 est unitaire | exemple | L1:p2 | I.C.1 | garder L1 |
| R42 | Écriture somme de 0 à n des a_k X^k : le degré est seulement inférieur ou égal à n ; il vaut n si et seulement si a_n est non nul ; degré 0 = constantes non nulles | mise en garde | L2:p6,L4:p1,L5:p5 | I.C.1 | mixte ; L5 « degré 0 est un polynôme constant » : préciser non nul (L2, L4) |
| R43 | Déterminer le degré et le coefficient dominant d'un polynôme : formules sur les degrés, ou monôme dominant ; montrer deg P au plus n puis coefficient en X^n non nul | méthode | L2:p7,L3:p4,L5:p4 | I.C.1 | mixte |
| R44 | Ensemble K_n[X] des polynômes de degré au plus n ; K_0[X] = constantes ; inclusions | définition + remarque | L1:p1,L2:p7,L4:p2,L5:p5 | I.C.2 | mixte ; insister : AU PLUS n (L1) ; ERREUR L5 p.5 : (n+1)-uplet dans K^n, lire K^(n+1) |
| R45 | K_n[X] est stable par combinaison linéaire (sous-espace vectoriel de K[X]) | proposition + preuve | L2:p7 | I.C.2 | garder L2 |
| R46 | Degré d'une somme : deg(P+Q) au plus max(deg P, deg Q), avec égalité si les degrés sont différents | théorème + preuve | L1:p3,L2:p6,28,L3:p1,L4:p2,L5:p7 | I.C.3 | mixte ; preuves L1 p.3 et L2 p.28 ; L5 suppose P et Q non nuls (inutile) ; ERREUR L2 p.6 (principe) : coefficients nuls « à partir du rang n », lire n+1 |
| R47 | Si deg P = deg Q, le degré de la somme peut chuter, exactement quand les coefficients dominants sont opposés ; exemple 3X^3+3X-2 et -3X^3+X^2 | mise en garde | L2:p6 | I.C.3 | garder L2 ; l'exemple va en Annexe B |
| R48 | Degré de λP : deg P si λ non nul, -infini si λ = 0 | propriété | L1:p3,L2:p7,L3:p1 | I.C.3 | mixte |
| R49 | Degré d'un produit : deg(PQ) = deg P + deg Q ; coefficient dominant du produit ; convention sur -infini | théorème + preuve | L1:p3,L2:p6,28,L3:p1,L4:p2,L5:p8 | I.C.4 | mixte ; preuves L1 p.3 et L2 p.28 ; convention L2 p.28, L5 p.8 |
| R50 | Degré d'un produit de plusieurs polynômes ; le produit des (X-α_k), k de 1 à p, est de degré p | remarque | L2:p6 | I.C.4 | garder L2 |
| R51 | Degré d'une composée : deg(P∘Q) = deg P × deg Q si Q n'est pas constant | théorème + preuve | L1:p4,L5:p8 | I.C.5 | contradiction C1 : L5 suppose seulement P et Q non nuls ; preuve L1 p.4 ; figure L1 p.4 (flèche « Inégalité STRICTE ! ») à signaler ; figure faite en TikZ |
| R52 | Intégrité de K[X] : PQ = 0 si et seulement si P = 0 ou Q = 0 ; le produit de deux polynômes non nuls est non nul | théorème + preuve | L1:p3,L2:p7,L5:p8 | I.C.6 | mixte ; preuves L1 p.3 et L2 p.7 (contraposée) ; seul le mot « intègre » dépasse le programme |
| R53 | Ce résultat serait bien plus difficile à prouver avec des fonctions ; ni les matrices carrées ni les fonctions de R dans R ne forment un ensemble intègre | remarque | L1:p3,L5:p8 | I.C.6 | mixte |
| R54 | Deux fonctions non nulles de produit nul : f nulle avant 0 et x^2 après, g l'inverse | exemple | L5:p8 | I.C.6 | garder L5 |
| R55 | Simplification : si AC = BC et C non nul alors A = B | corollaire + preuve | L2:p7 | I.C.6 | garder L2 |
| R56 | Valuation d'un polynôme, convention val(0) = +infini ; val(P+Q) au moins min(val P, val Q) ; val(PQ) = val P + val Q | définition + propriété | L5:p5,7-8 | I.C.7 | HP PT/PTSI ; garder L5 ; sans preuve dans la source ; énoncé à compléter : P non nul dans la définition |
| R57 | Divisibilité : B divise A s'il existe Q dans K[X] tel que A = BQ ; diviseur, multiple | définition | L1:p5,L2:p9,L3:p1,L4:p5,L5:p8 | II.A.1 | contradiction C2 : L5 impose B non nul, les autres non ; sinon mixte |
| R58 | Cas B = 0 (alors A = 0, quotient quelconque) ; si B est non nul le quotient est unique | remarque + preuve | L5:p8 | II.A.1 | garder L5 ; lié à C2 |
| R59 | (X-1)(X-2) divise (X-1)^2 (X-2)(X^2+X+1) | exemple | L2:p9 | II.A.1 | garder L2 |
| R60 | Justifier que B divise A avec la définition (trouver le quotient) | méthode | L2:p9,L5:p4 | II.A.1 | mixte ; L5 ne donne que l'intitulé du savoir-faire, illustré par R59 |
| R61 | Si B divise A et A non nul, alors deg B au plus deg A ; contraposée : si B divise A et deg B > deg A alors A = 0 | propriété + preuve | L2:p9,L5:p9 | II.A.2 | mixte |
| R62 | Si D divise A et B, alors D divise AU + BV pour tous U, V | propriété | L1:p5,L2:p9 | II.A.2 | mixte ; sans preuve dans les sources |
| R63 | Si A divise B et C divise D, alors AC divise BD ; en particulier A^k divise B^k | propriété | L1:p5 | II.A.2 | garder L1 ; sans preuve dans la source |
| R64 | Si B divise A, alors λB divise A pour tout scalaire λ non nul | propriété | L5:p8 | II.A.2 | garder L5 |
| R65 | Réflexivité et transitivité de la divisibilité | propriété | L1:p5,L2:p9,L5:p9 | II.A.2 | mixte |
| R66 | La divisibilité est une relation d'ordre sur l'ensemble des polynômes unitaires ou nuls, pas sur K[X] | propriété | L1:p5 | II.A.2 | HP PT/PTSI ; garder L1 |
| R67 | Polynômes associés : A = λB avec λ non nul | définition | L1:p5,L4:p5,L5:p9 | II.A.3 | HP PT/PTSI (terme absent du programme) ; mixte |
| R68 | A et B sont associés si et seulement si A divise B et B divise A | théorème + preuve | L1:p5,L5:p9 | II.A.3 | HP PT/PTSI ; mixte ; preuve L1 p.5 |
| R69 | Si A et B sont unitaires et se divisent mutuellement, alors A = B | remarque | L5:p9 | II.A.3 | HP PT/PTSI ; garder L5 |
| R70 | Théorème de la division euclidienne : A et B dans K[X], B non nul ; existence et unicité de (Q,R) avec A = BQ + R et deg R < deg B ; quotient, reste, dividende, diviseur | théorème + preuve | L1:p5-6,L2:p10,29,L3:p2,L4:p5-6,L5:p9 | II.B.1 | mixte ; trois preuves (L1 p.6 par minimalité du degré, L2 p.29 par récurrence, L4 p.5-6 par récurrence) ; ERREUR L4 p.6 : X^(n-m), lire X^(n+1-m) (3 fois), et hypothèse de récurrence à prendre forte ; ERREUR L4 p.5 : R[X] au lieu de K[X] dans l'unicité |
| R71 | deg R < deg B signifie R = 0 ou deg R entre 0 et deg B - 1, c'est-à-dire R dans K_(b-1)[X] où b = deg B | remarque | L4:p5,L5:p9 | II.B.1 | mixte ; énoncé à compléter : b au moins 1 pour écrire K_(b-1)[X] |
| R72 | Algorithme de la division euclidienne : poser la division suivant les puissances décroissantes, laisser les espaces des puissances absentes | méthode | L2:p10,L3:p4,L4:p10,L5:p9 | II.B.2 | mixte ; figure L5 p.9 (disposition) à signaler ; figure faite en TikZ |
| R73 | Division de 2X^5-3X^4+3X^3+5X+1 par X^2+2 | exemple + correction | L2:p10 | II.B.2 | garder L2 ; figure L2 p.10 (division posée) à signaler ; figure faite en TikZ |
| R74 | Division de X^4-5X^3+6X-2 par X^2-2 | exemple + correction | L3:p4-5 | II.B.2 | garder L3 ; figure L3 p.5 (division posée) à signaler ; figure faite en TikZ |
| R75 | Division de 2X^4+7X^3+11X^2+9X-2 par X^2+2X+3 | exemple + correction | L4:p10 | II.B.2 | garder L4 ; ERREUR L4 p.10 : quotient 2X^3+3X-1 (2 fois), lire 2X^2+3X-1 comme dans la division posée ; figure L4 p.10 à signaler ; figure faite en TikZ |
| R76 | B (non nul) divise A si et seulement si le reste de la division euclidienne de A par B est nul | proposition + preuve | L2:p10,29,L3:p2,L4:p5,L5:p9 | II.B.3 | mixte ; preuve L2 p.29 |
| R77 | Montrer que B divise A en effectuant la division euclidienne et en vérifiant que le reste est nul | méthode | L3:p5,L5:p4,10 | II.B.3 | mixte ; premier point de la méthode 16.5 de L3, les autres points sont en R119 et R185 |
| R78 | Pour A et B dans R[X], A divise B dans C[X] si et seulement si A divise B dans R[X] | théorème + preuve | L1:p6 | II.B.4 | HP PT/PTSI ; garder L1 ; énoncé à compléter : la preuve divise par A, donc cas A non nul (cas A = 0 immédiat) |
| R79 | Évaluation de P en α ; somme finie | définition | L1:p3,L2:p8,L5:p6 | III.A.1 | mixte |
| R80 | L'évaluation respecte combinaisons linéaires et produits : (λP+μQ)(α) = λP(α)+μQ(α), (PQ)(α) = P(α)Q(α) | proposition + preuve | L1:p3,L2:p8,28-29 | III.A.1 | mixte ; preuve L2 p.28-29 |
| R81 | L'application d'évaluation est linéaire et est un morphisme d'anneaux de K[X] dans K ; P donne la fonction associée est un morphisme d'anneaux | remarque | L1:p3,L2:p8 | III.A.1 | HP PT/PTSI (morphisme d'anneaux) ; mixte |
| R82 | Fonction polynomiale associée à un polynôme | définition | L1:p3,L2:p11,L3:p1,L4:p3,L5:p6 | III.A.2 | mixte ; notation avec tilde, souvent omise |
| R83 | Fonctions associées à P+Q, PQ et P∘Q : somme, produit et composée des fonctions associées | propriété | L1:p3-4,L4:p3 | III.A.2 | mixte |
| R84 | x donne x^4+5x+10 est la fonction polynomiale associée à X^4+5X+10 | exemple | L2:p11 | III.A.2 | garder L2 |
| R85 | Fonction polynomiale sur une partie de K | définition | L2:p11 | III.A.2 | garder L2 |
| R86 | (x^2-1)/(x-1) est polynomiale sur R privé de 1 | exemple | L2:p11 | III.A.2 | garder L2 |
| R87 | Méthode de Horner (ou de Ruffini) pour calculer P(α) : n multiplications et n additions, tableau de 3 lignes | méthode | L2:p8,L5:p6 | III.A.3 | mixte ; figures L5 p.6 (accolades, schéma de Horner) à signaler ; figure faite en TikZ |
| R88 | Évaluer 3X^3-4X^2-7X+2 en 3 par Horner | exemple + correction | L2:p8 | III.A.3 | garder L2 |
| R89 | Racine (ou zéro) d'un polynôme : P(α) = 0 | définition | L1:p6,L2:p11,L3:p2,L4:p6,L5:p11 | III.B.1 | mixte ; L1 donne d'emblée les deux conditions équivalentes |
| R90 | Préciser « racine dans K » : X^2+1 n'a pas de racine dans R mais en a deux dans C | mise en garde | L1:p6 | III.B.1 | garder L1 |
| R91 | Le polynôme nul admet une infinité de racines | remarque | L5:p11 | III.B.1 | garder L5 |
| R92 | Le reste de la division euclidienne de P par X-α est P(α) | théorème + preuve | L1:p6,L4:p6,L5:p9 | III.B.2 | mixte ; preuves L1 p.6 et L4 p.6 (même raisonnement : garder la plus complète) |
| R93 | α est racine de P si et seulement si X-α divise P | théorème + preuve | L1:p6,L2:p11,L3:p2,L4:p6,L5:p11 | III.B.2 | mixte ; preuves L2 p.11 et L4 p.6 |
| R94 | Quotient de la division de P par X-α par l'algorithme de Horner : q_(n-1) = a_n, q_(k-1) = a_k + α q_k, reste P(α) | méthode + preuve | L5:p9-10 | III.B.2 | garder L5 (la justification par identification est une preuve, Annexe A) ; figures L5 p.10 (tableau, flèche) à signaler ; figure faite en TikZ |
| R95 | Montrer que α est racine de P : P(α) = 0 ou X-α divise P | méthode | L3:p5 | III.B.2 | garder L3 |
| R96 | Si α_1,…,α_p sont des racines deux à deux distinctes de P, alors le produit des (X-α_i) divise P ; réciproque | proposition + preuve | L2:p11,30,L4:p6,L5:p11 | III.B.3 | mixte : équivalence (L5) ; preuve L2 p.30 pour le sens direct |
| R97 | Racines -1, 1, 2 : P = (X+1)(X-1)(X-2)Q avec deg Q = deg P - 3 ; réciproquement X(X+3)(X-4) divise P | exemple | L5:p11 | III.B.3 | garder L5 ; énoncé à compléter : P non nul pour la formule du degré |
| R98 | Si P est de degré n, de coefficient dominant a_n, et admet n racines deux à deux distinctes, alors P = a_n × produit des (X-α_i) | corollaire | L5:p12 | III.B.3 | garder L5 |
| R99 | Un polynôme non nul de degré n admet au plus n racines distinctes | corollaire + preuve | L2:p12,L4:p6,L5:p12 | III.B.4 | mixte ; preuve L2 p.12 |
| R100 | Un polynôme de K_n[X] ayant au moins n+1 racines distinctes est nul | corollaire | L2:p12,L4:p6,L5:p12 | III.B.4 | mixte |
| R101 | Un polynôme ayant une infinité de racines est nul (rigidité) | corollaire | L1:p8,L2:p12,L4:p6,11 | III.B.4 | mixte ; insister sur l'importance (L1, L5) |
| R102 | deg P au plus 4 et racines 0, -1, 6, 7, 12 : P = 0 | exemple | L5:p12 | III.B.4 | garder L5 |
| R103 | Montrer qu'un polynôme est nul, ou que deux polynômes sont égaux (appliquer à la différence) : coefficients nuls, degré, trop de racines, infinité de racines, coïncidence en n+1 points ou en une infinité de points | méthode | L2:p12,14,L3:p4,L4:p11 | III.B.4 | mixte ; trois lots de points à réunir sans en perdre ; variante avec multiplicités : Méthode 3 de L4, point méthode L2 p.14 |
| R104 | Principe de « dés-évaluation » : interpréter des valeurs de P comme racines d'un polynôme auxiliaire | remarque | L1:p9 | III.B.4 | garder L1 |
| R105 | P(n) = n^3-n^2+1 pour tout entier n : P = X^3-X^2+1 | exemple + correction | L1:p8 | III.B.4 | garder L1 |
| R106 | La fonction racine cubique de x^2+1 n'est pas polynomiale sur R | exemple + correction | L1:p9 | III.B.4 | garder L1 |
| R107 | P de degré n avec P(k) = 1/k pour k de 1 à n+1 : P(-1) = n+1 | exemple + correction | L1:p9 | III.B.4 | garder L1 |
| R108 | Unicité du polynôme A tel que A(cos x) = cos(nx) | exemple + correction | L2:p12 | III.B.4 | garder L2 |
| R109 | Polynômes P tels que l'intégrale de 0 à 1 de P(t)^2 e^(-t) est nulle | exemple + correction | L4:p12 | III.B.4 | garder L4 ; ERREUR L4 p.12 : énoncé dans K[X] mais la positivité de P(t)^2 exige P dans R[X] |
| R110 | Détermination d'un polynôme par sa fonction polynomiale : si les fonctions associées coïncident sur une partie infinie, alors P = Q | corollaire + preuve | L1:p9,L2:p12 | III.B.5 | mixte (L2 plus général : partie infinie) ; preuve L1 p.9 (injectivité) |
| R111 | Le morphisme P donne fonction associée est injectif de K[X] dans l'ensemble des fonctions de K dans K | théorème + preuve | L1:p9 | III.B.5 | (morphisme d'anneaux, noyau) ; garder L1 ; énoncé plus faible que R110, ligne séparée |
| R112 | Ordre de multiplicité d'une racine : plus grand entier m tel que (X-α)^m divise P ; existence de ce maximum | définition + preuve | L1:p7,L2:p12-13,L3:p2,L4:p7,L5:p12 | III.C.1 | mixte ; preuve d'existence L1 p.7 (et L2 p.12) ; énoncé à compléter : P non nul (absent de L3, L4, L5) |
| R113 | Racine d'ordre au moins m ; racine d'ordre exactement m : (X-α)^m divise P et (X-α)^(m+1) ne divise pas P | définition | L1:p7,L2:p13,L4:p7,L5:p12 | III.C.1 | mixte |
| R114 | Racine simple, double, triple, multiple ; multiplicité 0 si α n'est pas racine | définition | L1:p7,L2:p13,L4:p7 | III.C.1 | mixte ; L4 ne définit que m au moins 1 : simple différence de cadre |
| R115 | Polynôme nul : pas d'ordre de multiplicité, mais α est racine d'ordre au moins m pour tout m ; ordre au plus deg P si P non nul | remarque | L2:p13 | III.C.1 | garder L2 |
| R116 | α est racine d'ordre m de P si et seulement s'il existe Q avec P = (X-α)^m Q et Q(α) non nul ; ordre au moins m : sans la condition Q(α) non nul | proposition + preuve | L1:p7,L2:p13,30,L4:p7,L5:p12 | III.C.2 | mixte ; preuves L2 p.30 et L4 p.7 ((i) implique (ii)) |
| R117 | Racine simple : P = (X-α)Q avec Q(α) non nul | exemple | L2:p13 | III.C.2 | garder L2 |
| R118 | Déterminer ou prouver l'ordre d'une racine par factorisation : plus grande puissance de X-α en facteur, reste nul de la division par (X-α)^m, Q(α) non nul | méthode | L2:p19,L3:p5,L5:p4,12 | III.C.2 | mixte ; ERREUR de portée L5 p.12 : le reste nul prouve seulement « ordre au moins p » ; coquille L2 p.19 « non nul de et α » ; second volet (dérivées) en R168 |
| R119 | Montrer que B divise P à l'aide des racines : chaque racine de B est racine de P avec une multiplicité au moins égale (B scindé) | méthode | L3:p5,L4:p11,L5:p4,12 | III.C.3 | mixte ; ERREUR L5 p.12 : « chaque racine de B est racine de P » ne suffit que si B est scindé à racines simples (L3 p.5) ; remarque L4 : passer par les racines complexes d'un irréductible de R[X] |
| R120 | Si α_1,…,α_p sont des racines distinctes de P d'ordres (au moins) m_1,…,m_p, alors le produit des (X-α_i)^(m_i) divise P | théorème + preuve | L1:p8,L2:p13,31,L5:p12 | III.C.3 | mixte ; L2 le plus général (« au moins », P quelconque) ; preuves L1 p.8 et L2 p.31 ; coquille L2 p.31 « en tant de racine » |
| R121 | X^2+1 divise X^n+1 si et seulement si n est congru à 2 modulo 4 | exemple + correction | L1:p8 | III.C.3 | garder L1 |
| R122 | Un polynôme non nul de degré n possède au plus n racines comptées avec multiplicité ; s'il est dans K_n[X] et en a au moins n+1, il est nul | théorème / corollaire | L1:p8,L2:p14,L3:p2,L4:p11,L5:p12 | III.C.4 | mixte ; énoncé à compléter : polynôme non nul dans la première partie |
| R123 | Deux façons de compter les racines : distinctes, ou avec multiplicité | remarque | L2:p13 | III.C.4 | garder L2 |
| R124 | (X-1)^4 X^2 (X+2) : 3 racines distinctes, 7 avec multiplicité | exemple | L1:p8 | III.C.4 | garder L1 |
| R125 | (X-1)(X-2)^2 (X-3)^3 : 3 racines distinctes, 6 avec multiplicité | exemple | L2:p14 | III.C.4 | garder L2 |
| R126 | Un polynôme de degré n n'a pas forcément n racines : X^2+1 dans R[X] | mise en garde | L1:p8,L5:p12 | III.C.4 | mixte |
| R127 | A dans K_4[X] divisible par (X-2)^3 et (X-1)^2 : A = 0 | exemple + correction | L2:p14 | III.C.4 | garder L2 |
| R128 | Polynôme scindé sur K : produit d'un scalaire non nul et de polynômes X-α_i ; écriture avec racines distinctes et multiplicités | définition | L1:p9,L2:p14,L3:p2,L4:p8,L5:p14 | III.D.1 | contradiction C3 : L4 exige « non constant », L1 et L2 acceptent les constantes non nulles ; énoncé à compléter : scalaire non nul (L3, L4, L5) ; coquille L5 p.14 « qe Pest » |
| R129 | Forme scindée = 3 informations : racines, multiplicités, coefficient dominant | remarque | L1:p9,L2:p14 | III.D.1 | mixte |
| R130 | Préciser « scindé sur K » : X^2+1 = (X-i)(X+i) est scindé sur C, pas sur R | mise en garde | L1:p9,L5:p4,14 | III.D.1 | mixte ; savoir-faire L5 p.4 « justifier qu'un polynôme est scindé ou non sur R » |
| R131 | Un polynôme non nul est scindé si et seulement si la somme des multiplicités de ses racines égale son degré | proposition + preuve | L1:p9,L2:p14,31,L5:p14 | III.D.2 | mixte ; preuve L2 p.31 |
| R132 | Un polynôme non nul de K_n[X] ayant n racines distinctes est scindé | corollaire | L2:p15 | III.D.2 | garder L2 |
| R133 | Factorisation de X^n-1 dans C[X] : produit des X - e^(2ikπ/n), k de 0 à n-1 | exemple + correction | L1:p9,L2:p15,L3:p6 | III.D.2 | mixte ; cité par le programme ; rédaction en 4 étapes de L3 à garder |
| R134 | X^3+27 est scindé sur C : forme scindée | exemple + correction | L1:p9 | III.D.2 | garder L1 ; ERREUR L1 p.9 : facteur X-3, lire X+3 (la racine trouvée est -3) |
| R135 | Somme et produit des racines d'un polynôme scindé de degré n : -a_(n-1)/a_n et (-1)^n a_0/a_n | théorème + preuve | L2:p15,L3:p2,L4:p10,L5:p14 | III.D.3 | mixte ; énoncé à compléter : n au moins 1, P scindé, racines comptées avec multiplicité (L4 ne dit pas « scindé ») ; preuve L2 p.15 |
| R136 | Cas du degré 2 : α_1+α_2 = -a_1/a_2, α_1 α_2 = a_0/a_2 | propriété + preuve | L1:p10,L2:p15,L5:p14 | III.D.3 | mixte ; preuve par développement L1 p.10 |
| R137 | Système somme-produit : α_1+α_2 = S et α_1 α_2 = Π si et seulement si α_1 et α_2 sont les racines (comptées avec multiplicité) de X^2 - SX + Π | théorème | L2:p15,L3:p2,L5:p2,4,14 | III.D.3 | mixte ; énoncé à compléter : « racines comptées avec multiplicité » (« éventuellement confondues » dans L3), sinon l'équivalence de L5 est imprécise ; sans preuve |
| R138 | Somme (0) et produit ((-1)^(n-1)) des racines n-ièmes de l'unité, n au moins 2 | exemple + correction | L1:p11,L2:p15 | III.D.3 | mixte |
| R139 | Relations coefficients-racines en degré 3 | propriété + preuve | L1:p10,L5:p14 | III.D.4 | HP PT/PTSI (L5 le dit ; fonctions symétriques élémentaires) ; mixte ; preuve par développement L1 p.10 |
| R140 | Relations coefficients-racines en degré n : σ_k = (-1)^k a_(n-k)/a_n | théorème + preuve | L1:p10-11,L5:p14 | III.D.4 | HP PT/PTSI (fonctions symétriques élémentaires) ; mixte ; preuve L1 p.10 ; ERREUR L1 p.10 : la contribution (-1)^k σ_k est le coefficient de degré n-k, pas k ; ERREUR L5 p.14 : σ_2 = α1α2+α2α3+…+αnα1, lire somme sur tous les i<j |
| R141 | Fonctions symétriques élémentaires σ_1,…,σ_n ; cas n = 4 détaillé | définition | L1:p10-11,L5:p14 | III.D.4 | HP PT/PTSI ; mixte ; énoncé à placer avant R140 |
| R142 | Les relations n'expriment pas les racines séparément ; réciproquement, à partir des σ_k, les α_i sont les racines de X^n - σ_1 X^(n-1) + … + (-1)^n σ_n | remarque | L1:p10,L5:p14 | III.D.4 | HP PT/PTSI ; mixte |
| R143 | Polynôme unitaire de racines xy, xz, yz où x, y, z sont les racines de X^3-3X+4 | exemple + correction | L1:p11 | III.D.4 | HP PT/PTSI ; garder L1 ; ERREUR L1 p.11 : la correction cite X^3-2X+5, lire X^3-3X+4 (σ_2 = -3 et σ_3 = -4 dans la même phrase) |
| R144 | Problème de l'interpolation | remarque | L1:p12 | III.E.1 | HP PT/PTSI ; garder L1 |
| R145 | Polynômes de Lagrange L_1,…,L_n de points distincts x_1,…,x_n ; L_i(x_j) = 1 si i = j, 0 sinon ; écriture pour n = 3 | définition + propriété | L1:p12,L2:p35 | III.E.1 | HP PT/PTSI ; mixte ; l'écriture n = 3 va en Annexe B |
| R146 | Polynôme d'interpolation : la somme des y_i L_i est l'unique P de K_(n-1)[X] tel que P(x_i) = y_i | théorème + preuve | L1:p12 | III.E.2 | HP PT/PTSI ; garder L1 (existence et unicité) |
| R147 | Tout P de K_(n-1)[X] s'écrit de façon unique somme des P(x_i) L_i | théorème + preuve | L1:p12,L2:p35 | III.E.2 | HP PT/PTSI ; garder L1 ; utilisé dans la preuve de R215 |
| R148 | Interpolation de sin(xπ/2) aux points 0, 1, 2, 3, 4 | exemple + correction | L1:p12 | III.E.2 | HP PT/PTSI ; garder L1 ; trois figures L1 p.12 (courbes des L_i, de sin(xπ/2), de L_1-L_3) à signaler ; figure faite en TikZ |
| R149 | Polynôme dérivé P' : dérivée formelle, terme à terme ; réécriture somme de (k+1) a_(k+1) X^k | définition | L1:p4,L2:p16,L3:p1,L4:p3,L5:p10 | IV.A.1 | mixte |
| R150 | La dérivée formelle ne passe pas par une limite ; pour K = R, la fonction associée à P' est la dérivée de la fonction associée à P | remarque | L1:p4,L2:p16,L4:p3,L5:p10 | IV.A.1 | mixte ; énoncé à compléter : L1 et L4 ne précisent pas K = R (programme : « pour K = R ») |
| R151 | deg P' = deg P - 1 si P non constant ; P' = 0 si et seulement si P est constant ; deg P' au plus deg P - 1 | théorème + preuve | L1:p4,L2:p16,31,L3:p1,L4:p3,L5:p10 | IV.A.2 | mixte ; preuves L1 p.4 et L2 p.31 ; ERREUR L2 p.31 : « on en déduit que A non nul », lire A' |
| R152 | Linéarité de la dérivation, combinaisons linéaires de plusieurs polynômes | proposition + preuve | L1:p4,L2:p16,31,L4:p3,L5:p10 | IV.A.3 | mixte ; preuve L2 p.31 |
| R153 | Dérivée d'un produit : (PQ)' = P'Q + PQ' | proposition + preuve | L1:p4,L2:p16,32,L4:p3,L5:p10 | IV.A.3 | mixte ; preuves L1 p.4 (coefficients) et L2 p.32 (monômes puis linéarité) ; ERREUR L2 p.32 : « AB = (X^(p+q))' », lire (AB)' ; coquille L1 p.4 : preuve étiquetée (iii) au lieu de (ii) |
| R154 | Dérivée d'une composée : (P∘Q)' = Q' × (P'∘Q) ; cas (P(X+α))' = P'(X+α) | proposition + preuve | L1:p4,L4:p3 | IV.A.3 | HP PT/PTSI (seuls combinaison linéaire et produit sont cités) ; mixte ; preuve L1 p.4 |
| R155 | Dérivées successives : P^(0) = P, P^(r+1) = (P^(r))' ; notations P', P'' | définition | L1:p4,L2:p17,L4:p3,L5:p10 | IV.B.1 | mixte |
| R156 | Linéarité de la dérivée d'ordre r | proposition + preuve | L2:p17,L3:p1 | IV.B.1 | mixte ; preuve L2 p.17 (récurrence) |
| R157 | Dérivées de X^n : n!/(n-r)! X^(n-r) si r au plus n, 0 sinon ; (X^n)^(n) = n! ; écriture r! C(n,r) X^(n-r) | proposition | L1:p4,L2:p17,L4:p4,L5:p10-11 | IV.B.2 | mixte ; écriture avec coefficient binomial et convention C(n,r) = 0 si r > n : L5 |
| R158 | Dérivée d'ordre r de P = somme des a_k X^k | proposition | L3:p1,L5:p11 | IV.B.2 | mixte |
| R159 | Si r au plus deg P, deg P^(r) = deg P - r ; sinon P^(r) = 0 ; P^(r) = 0 si et seulement si deg P < r ; deg P^(r) au plus deg P - r | proposition + preuve | L1:p4,L2:p17,32,L3:p1,L5:p11 | IV.B.3 | mixte ; preuve L2 p.32 (et L1 p.4) |
| R160 | Formule de Leibniz : (PQ)^(r) = somme de k=0 à r des C(r,k) P^(k) Q^(r-k) | théorème + preuve | L2:p17,L3:p1,L4:p4,L5:p11 | IV.B.4 | mixte ; preuve L2 p.17 (récurrence, simplement esquissée : à signaler) |
| R161 | Calculer les dérivées successives : formule, terme à terme, Leibniz, conjecture puis récurrence | méthode | L3:p4,L5:p4 | IV.B.4 | garder L3 |
| R162 | Formule de Taylor polynomiale : P = somme des P^(k)(α)/k! (X-α)^k ; somme finie ; forme P(X+α) | théorème + preuve | L1:p4-5,L2:p18,33,L3:p1,L4:p4,L5:p11 | IV.C.1 | contradiction C4 : L5 exclut le polynôme nul ; mixte ; deux types de preuves : L1 p.5 et L4 p.4 (cas 0 puis composition), L2 p.33 (monômes puis linéarité) |
| R163 | Cas α = 0 (Mac-Laurin) : a_k = P^(k)(0)/k! | corollaire | L1:p4-5,L4:p4,L5:p11 | IV.C.1 | mixte ; prouvé dans la première étape de R162 |
| R164 | On connaît tout d'un polynôme si l'on connaît toutes ses dérivées en un seul point | remarque | L1:p4 | IV.C.1 | garder L1 |
| R165 | Si α est racine d'ordre m (au moins 1) de P, alors α est racine d'ordre m-1 de P' | proposition + preuve | L1:p7,L2:p18,33 | IV.D.1 | mixte ; énoncé à compléter : P non nul ; preuve L2 p.33 |
| R166 | α est racine d'ordre au moins m de P si et seulement si P(α) = P'(α) = … = P^(m-1)(α) = 0 | théorème + preuve | L1:p7,L2:p18,33,L5:p13 | IV.D.2 | mixte ; énoncé à compléter : m au moins 1 (L5 écrit k dans N) ; preuves L1 p.7 et L2 p.33 |
| R167 | α est racine d'ordre exactement m de P si et seulement si P(α) = … = P^(m-1)(α) = 0 et P^(m)(α) non nul ; cas de la racine simple | théorème + preuve | L1:p7,L2:p18,L3:p2,L4:p7-8,L5:p13 | IV.D.2 | mixte ; preuves L1 p.7, L2 p.18 (déduite de R166), L4 p.7-8 ; ERREUR L4 p.7 : dernier terme de Q divisé par i!, lire n! |
| R168 | Déterminer l'ordre d'une racine par les dérivées successives (P développé) | méthode | L2:p19,L3:p5,L5:p4,13 | IV.D.2 | mixte ; premier volet (factorisation) en R118 |
| R169 | 1 est racine d'ordre 2 de X^4+3X^3-3X^2-7X+6 | exemple + correction | L1:p7 | IV.D.2 | garder L1 |
| R170 | Polynômes de K_n[X] tels que P(α) = P'(α) = … = P^(n)(α) = 0 | exemple + correction | L4:p11-12 | IV.D.2 | garder L4 ; ERREUR L4 p.11-12 : P^n(α) écrit pour la dérivée P^(n)(α) |
| R171 | Montrer que (X-α)^m (X-β) divise P : P(β) = 0 et P(α) = … = P^(m-1)(α) = 0 | méthode | L4:p11 | IV.D.3 | garder L4 ; énoncé à compléter : α et β distincts ; ne pas fusionner avec R119 |
| R172 | n X^(n+3) - (n+2) X^(n+2) + (n+2) X^2 - nX est divisible par X(X-1)^3 | exemple + correction | L4:p11 | IV.D.3 | garder L4 |
| R173 | Calculer le reste de la division de A par B sans la poser : évaluer A = BQ + R aux racines de B, dériver si B a des racines multiples | méthode | L1:p7,L3:p5,L5:p4 | IV.D.3 | mixte ; discussion L1 p.7 avec B = (X-2)^3 (X+3) |
| R174 | Reste de X^n par X^2-3X+2 | exemple + correction | L1:p6-7 | IV.D.3 | garder L1 ; racines simples : évaluation seule |
| R175 | Reste de X^n par X(X-1)^2, n au moins 1 | exemple + correction | L1:p7 | IV.D.3 | garder L1 |
| R176 | Reste de X^n+2X-2 par (X-1)^2 | exemple + correction | L3:p5 | IV.D.3 | garder L3 |
| R177 | Polynôme irréductible : non constant, et P = AB impose deg A = 0 ou deg B = 0 ; reformulations par les diviseurs | définition | L2:p19,L4:p5,L5:p9 | V.A.1 | mixte : trois formulations équivalentes, garder L2 et citer celle des diviseurs (constantes non nulles et associés) |
| R178 | Analogie avec les nombres premiers | remarque | L2:p19 | V.A.1 | garder L2 |
| R179 | Toujours préciser « irréductible dans R[X] » ou « dans C[X] » | mise en garde | L5:p9 | V.A.1 | garder L5 |
| R180 | Tout polynôme de degré 1 est irréductible | propriété + preuve | L2:p19,L4:p5,L5:p9 | V.A.2 | mixte ; énoncé (et non simple exemple) ; preuve L2 p.19 |
| R181 | Un polynôme irréductible de degré au moins 2 n'a pas de racine dans K | propriété + preuve | L2:p19 | V.A.2 | garder L2 |
| R182 | X^2+1 est irréductible dans R[X] mais pas dans C[X] | exemple + correction | L2:p20 | V.A.2 | garder L2 |
| R183 | (X^2+1)^2 n'est irréductible ni dans R[X] ni dans C[X] | exemple | L2:p20 | V.A.2 | garder L2 ; montre qu'un polynôme sans racine réelle peut être réductible |
| R184 | Tout polynôme non constant de K[X] est produit de polynômes irréductibles (que l'on peut prendre unitaires) | théorème + preuve | L2:p20,34 | V.A.3 | garder L2 ; preuve p.34 |
| R185 | Montrer que Q divise P par comparaison des décompositions en irréductibles | méthode | L3:p5 | V.A.3 | garder L3 (troisième point de la méthode 16.5) |
| R186 | Théorème de d'Alembert-Gauss : tout polynôme non constant de C[X] a au moins une racine complexe | théorème | L1:p10,L2:p20,L3:p3,L4:p8,L5:p13 | V.B.1 | mixte ; théorème admis (démonstration hors programme), aucune preuve ; remarque historique L5 p.13 |
| R187 | Faux sur R (X^2+1) ; mais tout polynôme réel non constant a au moins une racine complexe | mise en garde | L1:p10,L2:p20,L5:p14 | V.B.1 | mixte |
| R188 | Les polynômes irréductibles de C[X] sont les polynômes de degré 1 | proposition + preuve | L2:p20,L3:p3,L4:p8 | V.B.2 | mixte ; preuve L2 p.20 |
| R189 | Tout polynôme non nul de C[X] de degré n a exactement n racines comptées avec multiplicité | théorème | L1:p10,L4:p8,L5:p13 | V.B.3 | mixte ; énoncé à compléter : P non nul (absent de L5) ; preuve seulement évoquée (récurrence) en L1 p.10 |
| R190 | Tout polynôme non nul de C[X] est scindé sur C | corollaire + preuve | L1:p10,L2:p20,L4:p8,L5:p14 | V.B.3 | mixte ; preuve L2 p.20 ; L4 se limite aux non constants (voir C3) |
| R191 | Factorisation dans C[X] : P = a_n × produit des (X-α_k)^(m_k) | théorème | L2:p21,L3:p3,L4:p8,L5:p13 | V.B.3 | mixte ; unicité à l'ordre près des facteurs : L3 ; énoncé à compléter : P non nul (absent de L3 et L5) |
| R192 | Factoriser dans C[X] : résoudre P(z) = 0, multiplicités, somme et produit des racines, racines évidentes, coefficient dominant | méthode | L3:p6,L4:p12,L5:p4,13 | V.B.3 | mixte ; réunir les étapes des trois sources |
| R193 | Factoriser dans C[X] : X^4+1 ; X^3-1 ; X^2-2X cos α+1 ; X^3+(-3+i)X^2+(3-2i)X-1+i | exemple + correction | L4:p12-13 | V.B.3 | garder L4 ; ERREUR L4 p.13 : discriminant -sin^2 α, lire -4 sin^2 α ; ERREUR L4 p.13 : somme des racines -3+i, lire 3-i |
| R194 | Dans C[X], A divise B si et seulement si toute racine a dans A une multiplicité au plus égale à sa multiplicité dans B | théorème | L1:p10 | V.B.4 | HP PT/PTSI ; garder L1 ; sans preuve dans la source |
| R195 | Pour P dans C[X] : P(conjugué de z) = conjugué de P(z) pour tout z si et seulement si P est dans R[X] | proposition | L4:p8 | V.C.1 | HP PT/PTSI ; garder L4 ; le sens « P réel » est prouvé en L2 p.34, l'autre sens est sans preuve |
| R196 | Pour P dans R[X] non nul : α et son conjugué ont la même multiplicité ; racines réelles d'une part, paires de racines conjuguées d'autre part | théorème + preuve | L1:p7-8,L2:p19,34,L4:p8-9,L5:p13 | V.C.1 | mixte ; deux preuves : L1 p.8 (conjugaison des polynômes, R36), L2 p.34 et L4 p.9 (dérivées) ; énoncé à compléter : P non nul ; ERREUR L4 p.9 : P^k écrit pour P^(k) |
| R197 | Pour P dans C[X] quelconque, le conjugué d'une racine n'est pas forcément racine | mise en garde | L4:p9 | V.C.1 | garder L4 |
| R198 | 5X^6+3X^4+X^2-2X-4 est divisible par X^2+X+1 | exemple + correction | L4:p11 | V.C.1 | garder L4 ; illustre R119 et la racine conjuguée ; ERREUR L4 p.11 : α non défini, lire j |
| R199 | Déduire d'une racine complexe non réelle d'un polynôme réel que son conjugué est racine | méthode | L4:p11,L5:p4 | V.C.1 | mixte ; L5 ne donne que l'intitulé |
| R200 | Les irréductibles de R[X] sont les polynômes de degré 1 et ceux de degré 2 de discriminant strictement négatif | proposition + preuve | L2:p21,34,L3:p3,L4:p9 | V.C.2 | mixte ; preuves L2 p.34 (complète) et L4 p.9 (ne traite pas le degré au moins 3 : à signaler) |
| R201 | Factorisation dans R[X] : P = a_n × produit des (X-α_i)^(m_i) × produit des (X^2+β_j X+γ_j)^(s_j), discriminants strictement négatifs | théorème + preuve | L2:p21,L3:p3,L4:p9,L5:p13 | V.C.3 | mixte ; énoncé à compléter : P non nul ; unicité : L3 ; preuve L4 p.9 ; ERREUR L4 p.9 : Q_i = X^2-2Re(z_i)+(module de z_i)^2 avec un X oublié, lire X^2-2Re(z_i)X+(module de z_i)^2 |
| R202 | Tout polynôme de R[X] de degré impair admet au moins une racine réelle | corollaire | L4:p9 | V.C.3 | garder L4 ; sans preuve dans la source |
| R203 | Factoriser dans R[X] : factoriser dans C[X] puis regrouper les facteurs conjugués ; ou identité remarquable | méthode | L2:p21,L3:p6-7,L4:p13,L5:p4,13 | V.C.3 | mixte ; l'astuce de l'identité remarquable est en L3 p.7 |
| R204 | Factoriser X^4+1 dans R[X] | exemple + correction | L2:p22,L4:p13 | V.C.3 | mixte ; même exercice, même calcul |
| R205 | Factoriser X^3-1 dans R[X] | exemple + correction | L4:p13 | V.C.3 | garder L4 |
| R206 | Factoriser X^4+X^2+1 dans R[X], par C[X] puis par identité remarquable | exemple + correction | L3:p7 | V.C.3 | garder L3 (deux rédactions) ; ERREUR L3 p.7 : les facteurs regroupés ne sont pas conjugués, lire (X-e^(iπ/3))(X+e^(2iπ/3)) = X^2-X+1 et (X+e^(iπ/3))(X-e^(2iπ/3)) = X^2+X+1 |
| R207 | Fonction rationnelle sur une partie infinie de K : f = P/Q avec Q sans zéro sur cette partie ; Q nécessairement non nul | définition + remarque | L2:p22 | VI.A.1 | garder L2 (c'est l'objet du programme) |
| R208 | Exemples de fonctions rationnelles : (x^3+x^2-1)/((x-1)(x+2)), 1/(z-i), fonctions polynomiales, P/Q hors des zéros de Q | exemple | L2:p22 | VI.A.1 | garder L2 (Ex. 17 à 20) |
| R209 | Fraction rationnelle F = P/Q d'indéterminée X, ensemble K(X) ; forme irréductible (P et Q premiers entre eux, Q unitaire) | définition | L3:p3 | VI.A.2 | HP PT/PTSI (le programme ne parle que de fonctions rationnelles) ; garder L3 ; « premiers entre eux » n'est pas défini dans les sources : à signaler |
| R210 | Zéro et pôle d'une fraction irréductible, multiplicité ; fonction à pôles simples | définition | L2:p23,L3:p3 | VI.A.2 | mixte (« pôles simples » est dans le programme) |
| R211 | Partie entière : existence et unicité de (E,R) avec P/Q = E + R/Q et deg R < deg Q ; E est le quotient de la division de P par Q | proposition + preuve | L2:p22-23,34,L3:p3 | VI.A.3 | mixte ; preuve L2 p.34 |
| R212 | Partie entière nulle si deg P < deg Q ; sinon deg E = deg P - deg Q | remarque | L2:p23,L3:p8 | VI.A.3 | mixte |
| R213 | Déterminer la partie entière : quotient de la division euclidienne de P par Q | méthode | L2:p23,L3:p8 | VI.A.3 | mixte |
| R214 | Partie entière de x^5/(x^2+x+1) | exemple + correction | L2:p23 | VI.A.3 | garder L2 |
| R215 | Décomposition en éléments simples quand Q est scindé à racines simples : P/Q = E + somme des λ_k/(x-α_k), avec λ_k = P(α_k)/Q'(α_k) | théorème + preuve | L2:p23,35,L3:p3 | VI.B.1 | mixte ; L2 donne λ_k, L3 l'unicité ; L3 suppose de plus fraction irréductible et Q unitaire (non nécessaire dans L2) ; preuve L2 p.35, à marquer (démonstration hors programme PTSI), utilise R147 ; preuve seule hors programme PTSI et PT |
| R216 | Démarche générale de décomposition en éléments simples : simplifier, partie entière, factoriser Q, forme avec coefficients inconnus, coefficients | méthode | L3:p8 | VI.B.1 | garder L3 |
| R217 | Autre expression : λ_k = P(α_k)/Q_k(α_k) où Q = (X-α_k) Q_k | propriété + preuve | L2:p23,L3:p8 | VI.B.2 | mixte ; preuve L2 p.23 |
| R218 | Coefficient d'un pôle simple : multiplier par x-α_k, simplifier, évaluer ; choisir P/Q_k si Q factorisé, P/Q' si Q développé | méthode | L2:p24,L3:p8 | VI.B.2 | mixte ; ERREUR L3 p.8 : (X-a_i)P(X)/Q(X), lire (X-α_i) |
| R219 | Décomposer (x^3-2x+7)/(x^2+x-2) | exemple + correction | L2:p24 | VI.B.2 | garder L2 |
| R220 | Décomposer 1/(z^3-1) sur C | exemple + correction | L2:p24 | VI.B.2 | garder L2 ; ERREUR L2 p.24 : c = 1/(3 j̄), lire 1/(3 j̄^2) = j̄/3 (seule valeur égale au conjugué de b) |
| R221 | Décomposer (X^2+2X+5)/(X^2-3X+2) | exemple + correction | L3:p9 | VI.B.2 | garder L3 ; ERREUR L3 p.9 : reste 5X+7, lire 5X+3 |
| R222 | Décomposition de Q'/Q pour Q à racines simples | exemple + correction | L2:p25 | VI.B.2 | garder L2 ; remarque sur le cas scindé général : renvoi à un exercice absent des sources |
| R223 | Pôle multiple : la forme de la décomposition doit être fournie ; écriture F = G + a_0/(X-α)^m + … + a_(m-1)/(X-α) | propriété | L2:p26,L3:p9 | VI.C.1 | mixte ; dans le programme (forme fournie) |
| R224 | Coefficient a_0 d'un pôle d'ordre m : multiplier par (X-α)^m et évaluer en α ; puis se ramener à un pôle d'ordre inférieur en retranchant le terme trouvé | méthode | L3:p9 | VI.C.1 | garder L3 |
| R225 | Décomposer (x^2+2)/(x(x-1)^3) | exemple + correction | L2:p26-27 | VI.C.1 | garder L2 |
| R226 | Facteur irréductible de degré 2 au dénominateur : forme (u x + v)/(x^2+βx+γ), fournie | propriété | L2:p26,L3:p9 | VI.C.2 | mixte ; dans le programme (forme fournie) |
| R227 | Coefficients d'un facteur de degré 2 : multiplier par ce facteur et évaluer en une racine complexe, puis identifier parties réelle et imaginaire | méthode | L3:p10 | VI.C.2 | garder L3 ; énoncé à compléter : la racine choisie est non réelle |
| R228 | Décomposer (x+1)/(x^3-1) sur R | exemple + correction | L2:p26 | VI.C.2 | garder L2 |
| R229 | Autres relations entre coefficients : valeurs simples, limite de x f(x) en l'infini, parité, coefficients conjugués pour des pôles conjugués | méthode | L2:p26-27,L3:p8,10 | VI.C.3 | mixte |
| R230 | Décomposer (X^2+X-1)/(X(X-1)^2(X^2+1)) sur R | exemple + correction | L3:p10 | VI.C.3 | garder L3 |
| R231 | Forme de la décomposition quand Q est scindé (pôles multiples) | théorème | L2:p27 | VI.C.4 | HP PT/PTSI (L2 le dit) ; garder L2 ; sans preuve dans la source |
| R232 | Forme de la décomposition d'une fonction rationnelle réelle dans le cas général | théorème | L2:p27 | VI.C.4 | HP PT/PTSI (L2 le dit) ; garder L2 ; sans preuve ; ERREUR L2 p.27 : R_1,…,R_p, lire R_1,…,R_q |
| R233 | Application au calcul de primitives : décomposer puis intégrer terme à terme | méthode | L2:p25,L3:p8 | VI.D.1 | mixte ; méthode dégagée de l'exemple 25 de L2 |
| R234 | Primitive de (x^3-2x+7)/(x^2+x-2) sur ]-2,1[ | exemple + correction | L2:p25 | VI.D.1 | garder L2 |
| R235 | Application au calcul de dérivées n-ièmes : décomposer puis dériver chaque terme | méthode | L2:p25 | VI.D.2 | garder L2 ; méthode dégagée de l'exemple 26 |
| R236 | Dérivée n-ième, n au moins 2, de (x^3-2x+7)/(x^2+x-2) | exemple + correction | L2:p25 | VI.D.2 | garder L2 |
| R237 | Un polynôme de degré n est déterminé par n+1 nombres : ses coefficients, ou son coefficient dominant et ses n racines complexes, ou n+1 valeurs | remarque | L1:p11 | VII.A.1 | HP PT/PTSI (vue d'ensemble, s'appuie sur Lagrange) ; garder L1 |
| R238 | Passer des racines aux coefficients est facile, l'inverse non : pas de formule générale par radicaux à partir du degré 5 | remarque | L1:p11 | VII.A.1 | HP PT/PTSI ; garder L1 ; résultat admis |
| R239 | Évaluation d'un polynôme en une matrice carrée : P(A), polynôme en A, ensemble K[A] | définition | L1:p13 | VII.B.1 | HP PT/PTSI ; garder L1 |
| R240 | Le polynôme constant 1 évalué en A donne I_n : pour P = X^2+3, P(A) = A^2+3 I_n | mise en garde | L1:p13 | VII.B.1 | HP PT/PTSI ; garder L1 |
| R241 | Polynôme annulateur d'une matrice carrée ; on ne dit pas que A est « racine » de P | définition | L1:p13 | VII.B.2 | HP PT/PTSI ; garder L1 |
| R242 | X^3-2X^2-1 annule la matrice ((1,1,1),(1,1,0),(0,1,0)) | exemple | L1:p13 | VII.B.2 | HP PT/PTSI ; garder L1 ; calcul non détaillé dans la source |
| R243 | Pour A de taille 2, X^2 - tr(A)X + det(A) annule A ; exemple X^2-6X-1 | exemple | L1:p13 | VII.B.2 | HP PT/PTSI ; garder L1 ; vérification laissée au lecteur |
| R244 | Si A a un polynôme annulateur de degré d, tout polynôme en A est combinaison linéaire de I_n, A, …, A^(d-1) ; si son coefficient constant est non nul, A est inversible | théorème + preuve | L1:p13 | VII.B.3 | HP PT/PTSI ; garder L1 ; ERREUR L1 p.13 : énoncé sur K, preuve sur C, lire K |
| R245 | Calculer l'inverse ou les puissances d'une matrice avec un polynôme annulateur : isoler I_n ; division euclidienne de X^k et évaluation aux racines | méthode | L1:p13 | VII.B.3 | HP PT/PTSI ; garder L1 |
| R246 | Inverse de ((1,1,1),(1,1,0),(0,1,0)) | exemple + correction | L1:p13 | VII.B.3 | HP PT/PTSI ; garder L1 |
| R247 | Puissances de ((1,1,1),(1,0,0),(1,0,0)) | exemple + correction | L1:p13 | VII.B.3 | HP PT/PTSI ; garder L1 |
| R248 | Pour un corps K quelconque, K[X] est intègre ; division euclidienne, factorisation par les racines, rigidité et Lagrange restent vrais | remarque | L1:p14 | VII.C.1 | HP PT/PTSI ; garder L1 |
| R249 | Calculs de (X+1)^2 et (X+1)^3 dans F_3[X] | exemple | L1:p14 | VII.C.1 | HP PT/PTSI ; garder L1 |
| R250 | Dans F_p[X], la dérivation pose problème : (X^p)' = 0 ; Taylor et le lien multiplicité-dérivées tombent | mise en garde | L1:p14 | VII.C.1 | HP PT/PTSI ; garder L1 |
| R251 | Dans F_p[X], l'identification polynôme / fonction tombe : X^p et X ont la même fonction associée | remarque | L1:p14 | VII.C.1 | HP PT/PTSI ; garder L1 |
| R252 | X^p - X est le produit des X - x, x dans F_p ; X^p-X+1 n'a pas de racine dans F_p | exemple + correction | L1:p14 | VII.C.2 | HP PT/PTSI ; garder L1 |
| R253 | Toute fonction de F_p dans F_p est polynomiale | théorème + preuve | L1:p14 | VII.C.2 | HP PT/PTSI ; garder L1 ; preuve par les polynômes de Lagrange |
