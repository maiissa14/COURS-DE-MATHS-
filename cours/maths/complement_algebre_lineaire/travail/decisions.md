# Décisions du lecteur

## Contradictions entre sources

**C1 : dimension d'un produit** (R85, R88). L1 p2 : la dimension de F_1 × … × F_m est le **produit** des dimensions. L3 p7 (deux espaces, avec preuve), L4 p7 et L5 p1 : c'est la **somme** des dimensions. Programme PT : « Produit d'un nombre fini d'espaces vectoriels. Dimension dans le cas où ces espaces sont de dimension finie », sans formule : programme silencieux sur le point en litige. Les deux versions sont gardées ; la version des trois autres sources est la version principale, celle de L1 est aussi signalée en ERREUR (E2) pour l'agent de correction.

**C2 : dimension minimale de E pour parler d'hyperplan** (R305). L1 p7 : dim(E) ≥ 1 (donc {0} est un hyperplan de ℝ, repris par l'exemple 2.1.1). L5 p3 : dim(E) ≥ 2. L3 p27 et L4 p10 : dimension finie, sans minimum. Programme PT : « Hyperplan d'un espace vectoriel de dimension finie », sans minimum : L3 et L4 sont la version du programme.

**C3 : ensemble d'arrivée du projecteur** (R191). L3 p23 : p va de E dans F. L4 p21 : p va de E dans E. Programme PT : silencieux ; programme PTSI : la projection est classée parmi les endomorphismes (« caractérisation par p² = p »), donc p : E → E (L4) est la version officielle, et c'est la seule compatible avec p∘p = p.

## Différences de forme, traitées sans contradiction

- D1 : trois formes de la caractérisation d'un sous-espace vectoriel (L1 p2) : deux scalaires et un scalaire restent des lignes séparées.
- D2 : sous-espaces supplémentaires : L3 définit par E = F + G et F ∩ G = {0_E}, L4 par l'écriture unique. L3 donne les deux : forme retenue.
- D3 : base adaptée : L1 écrit « réunion » de bases, L3, L4 et L5 « concaténation ». « Concaténation » est retenu (une base est une famille ordonnée).
- D4 : endomorphisme induit : u_F (L2), f_F (L4), f_|F (L3), f (L5). L2 distingue l'endomorphisme induit de la restriction u_|F : F → E. On note f_F l'induit et f_|F la restriction.
- D5 : intersection de p hyperplans : p ∈ ⟦1,n⟧ (L1, L3, L5), p < n (L4). Le cadre le plus large, ⟦1,n⟧, est retenu ; le programme n'impose pas de borne.
- D6 : L4 demande E non nul pour la base extraite, la base incomplète et l'existence d'une base ; L3 non. L'hypothèse est gardée avec la convention dim({0_E}) = 0.
- D7 : trace notée Tr (L1 à L3, L5), tr (L4) : tr, notation du programme PT.

## Hors programme

Règle suivie : voir « Règle « hors programme » en vigueur » en fin de fichier.

- R137 (II.C.4) Réciproque : si la concaténation de bases des F_i est une base de E, alors E = ⊕ F_i : programme PT : pour plus de trois sous-espaces, toute caractérisation autre que celle du vecteur nul est hors programme ; le sens direct (base adaptée) est au programme. Mention « (hors programme PTSI et PT) ».
- R138 (II.C.4) Si la réunion des bases est libre, les F_i sont en somme directe : même raison : autre caractérisation d'une somme directe. Mention « (hors programme PTSI et PT) ».
- R155 (III.A.2) Groupe linéaire : loi, neutre, symétrique (notion de groupe) : programme PTSI : « la définition axiomatique des groupes est hors programme ». Mention « (hors programme PTSI et PT) ».
- R312 (VII.B.1) Hyperplan ⟺ noyau d'une forme linéaire non nulle : L1 p8 : « n'est pas explicitement au programme ». Découle du programme PT (hyperplans) : sans mention.
- R313 (VII.B.1) Hyperplans de ℝ² et ℝ^3 vus comme noyaux de formes linéaires : application du résultat précédent. Découle du programme PT (hyperplans) : sans mention.
- R317 (VII.B.2) Unicité de l'équation à un coefficient multiplicatif près : résultat absent des deux programmes. Découle du programme PT (hyperplans) : sans mention.

## Énoncés à compléter (à signaler par le rédacteur)

- R5 (L4:p2) : garder L4 ; compléter les quantificateurs
- R9 (L1:p2,L3:p2,L4:p3) : mixte ; même énoncé (L4 écrit u + λv) ; expliciter F ⊂ E
- R61 (L3:p5) : garder L3 (théorème 19, point 1) ; énoncé à compléter : familles finies
- R105 (L3:p11,L4:p8) : mixte ; énoncé de L3 à compléter : F et G de dimension finie (hypothèse donnée par L4)
- R112 (L1:p6) : garder L1 ; énoncé à compléter : E de dimension finie (titre de la source)
- R170 (L3:p17,L4:p13) : mixte ; preuve L3 p17 (Annexe A) ; hypothèse « dimension finie » à compléter dans L3 (titre) ; ERREUR E21
- R174 (L3:p15) : garder L3 ; énoncé à compléter : F de dimension finie
- R181 (L3:p16,L4:p14) : mixte ; hypothèse « de dimension finie » (L4) à garder
- R274 (L2:p3,L3:p26-27,L4:p20,L5:p5) : mixte ; L2 et L5 : équivalence ; L3 et L4 : sens direct ; explications L2 p3 à garder
- R332 (L1:p11) : garder L1 ; énoncé à compléter : équations de droites ou de plans, coefficients non tous nuls

## Changements locaux de notation à annoncer dans le cours

- IV.A : f va de E dans F avec dim(E) = p et dim(F) = n, pour que Mat(f) soit de taille n × p. Partout ailleurs n = dim(E).
- III.B : le supplémentaire du noyau est noté S (G dans L4), comme dans le programme PTSI.
- III.C, IV.C et VI.B.2 : p désigne un projecteur ; la dimension de F y est notée d.
- V : p désigne la dimension du sous-espace stable F.
- VI.A.3 : A est de taille n × p et B de taille p × n.
- VII : les hyperplans sont notés H, H_1, …, H_p ; p est le nombre d'hyperplans.

## Choix de plan

Ordre du programme PT (produit et sommes, sous-espaces stables, trace, hyperplans), avec les acquis de PTSI placés avant les notions qui les utilisent (parties I, III et IV). La trace vient après les matrices semblables, dont elle dépend.

## Contenus sans ligne dans le tableau

Couvertures unies (L1 p1, L2 p1), page quadrillée vierge (L1 p14), sceau du lycée (L3 p1), tables des matières (L3 p1, L4 p1), texte imprimé répété et lignes de pointillés (L2 p4-5), fragment parasite « Pt » (L2 p5), liens « mise en œuvre : exercice … » de L5 (exercices absents de la source). Le début du calcul à deux méthodes de L2 p6 est gardé avec l'exemple.

## Exemples sans correction dans les sources

Écartés, complétés ou réduits : voir « Mise à niveau » en fin de fichier et `signalements/`. Restent en Annexe B, car leur énoncé donne le résultat : R15, R16, R17, R18, R19, R20.

## Erreurs relevées dans les sources (recopiées telles quelles, corrigées par l'agent 3b)

Les numéros E1 à E40 du tableau de recoupement renvoient à ces lignes, dans l'ordre.

1. ERREUR | R84 | preuves/II.tex | L1 p2 | « n fois » ; « sous-espace vectoriel de E » ; « n-uplet » | « m fois » ; « de E^m » ; « m-uplet » | la propriété est énoncée pour E^m avec m facteurs
2. ERREUR | R88 | corps/II.tex | L1 p2 | dim(F_1 × … × F_m) = produit des dim F_i | dim(F_1 × … × F_m) = somme des dim F_i | L3 p7 (avec preuve), L4 p7 et L5 p1 donnent la somme ; voir C1
3. ERREUR | R117 | corps/II.tex | L1 p2 | « ∀i ∈ I, x_i ∈ F_i » | « ∀i ∈ ⟦1,m⟧, x_i ∈ F_i » | la famille est indexée par ⟦1,m⟧, I n'est pas défini
4. ERREUR | R122,R136 | preuves/II.tex | L1 p3 et p6 | indices « x_n, F_n, ⟦1,n⟧ » pour le nombre de sous-espaces | « x_m, F_m, ⟦1,m⟧ » | l'énoncé démontré compte m sous-espaces
5. ERREUR | R129 | exemples/II.tex | L1 p12 | « F_2 = {x ↦ λ / x ∈ ℝ} » ; « f_1(x) + x + αe^x = 0 » ; « f_1(x) + x = 0 » ; « Si λ ≠ 0 contradiction λ = 0 » avant la preuve | « λ ∈ ℝ » ; « f_1(x) + λ + αe^x = 0 » ; « f_1(x) + λ = 0 » ; ligne prématurée à retirer | la source pose f_2 : x ↦ λ et conclut λ = 0 deux lignes plus bas
6. ERREUR | R4 | corps/I.tex | L4 p1 | commutativité « ∀(u,v) ∈ E » | « ∀(u,v) ∈ E² » | les autres axiomes sur deux vecteurs portent sur E²
7. ERREUR | R12 | corps/I.tex | L4 p3 | « s.e.v. de K|X] » | « s.e.v. de 𝕂[X] » | définition de 𝕂_n[X] dans la même ligne
8. ERREUR | R19 | exemples/I.tex | L3 p2 | « S_n(K) = {M ∈ M_n(R) … } », idem A_n(K) | « M ∈ M_n(𝕂) » | L4 p22 les définit dans M_n(K)
9. ERREUR | R34 | corps/I.tex | L3 p4 | « (x_1) … est libre si et seulement si x ≠ 0_E » | « x_1 ≠ 0_E » | la famille est (x_1)
10. ERREUR | R48 | exemples/I.tex | L3 p8 | « base R » ; « Mat_B' = (2 ; −1) » | « base de ℝ² » ; « Mat_B'((2,1)) = (2 ; −1) » | l'exemple décompose (2,1) dans les deux bases
11. ERREUR | R53 | exemples/I.tex | L5 p8 | « Soit i ∈ ⟦1,n⟧, A^i = diag(1,2^i,…,n^i) ∈ E » | « i ∈ ⟦0,n−1⟧ » | la famille étudiée est (I_n, A, …, A^{n−1})
12. ERREUR | R65 | corps/I.tex | L3 p6 | « dim M_n[X] = n² » | « dim M_n(𝕂) = n² » | L4 p6 : dim(M_{n,p}(K)) = np
13. ERREUR | R79 | corps/II.tex | L3 p7 | « F × G est un sous-espace vectoriel de E » (énoncé et preuve) | « sous-espace vectoriel de E × E » | la preuve utilise le vecteur nul (0_E, 0_E) et des couples
14. ERREUR | R85 | preuves/II.tex | L3 p7 | bases (f_i) de F et (g_j) de G annoncées, puis calcul avec (e_i) et (f_j) | garder (f_i) et (g_j) dans tout le calcul | la famille B est définie avec les f_i et les g_j
15. ERREUR | R111 | corps/II.tex | L5 p3 | « concaténation d'une base F » | « d'une base de F » | même phrase : « d'une base de G »
16. ERREUR | R116 | exemples/II.tex | L4 p8 | « un supplémentaire de F dans E » | « dans M_2(ℝ) » | l'énoncé se place dans M_2(R), E n'y est pas défini
17. ERREUR | R132 | preuves/II.tex | L1 p4 | « cas particulier de la caractérisation du § 1.2 » | « du § 1.4 » (renvoi interne au cours) | la caractérisation de la somme directe est au § 1.4 de L1
18. ERREUR | R141 | preuves/II.tex | L1 p6 | « ∑ Card F_i » | « ∑ dim F_i » | la source note dim F_i = Card B_i juste au-dessus
19. ERREUR | R152 | exemples/III.tex | L3 p13 | « f(λP + X) = … (XQ' − 2Q') » | « f(λP + Q) = … (XQ' − 2Q) » | f(P) = XP' − 2P et le résultat final est λf(P) + f(Q)
20. ERREUR | R153 | exemples/III.tex | L3 p14 | « f : ℝ^3 → ℝ, (x,y,z) = 2x + y − z » | « (x,y,z) ↦ 2x + y − z » | même forme que l'exemple suivant
21. ERREUR | R170 | preuves/III.tex | L3 p17 | « f(x) = 0_E » | « f(x) = 0_F » | f va de E dans F
22. ERREUR | R179 | preuves/III.tex | L3 p16 | « ∀i ∈ ⟦1,p⟧, λ_i = 0 » ; « la famille Vect(f(e_{p+1}),…) est libre » | « ∀i ∈ ⟦1,n⟧ » ; « la famille (f(e_{p+1}),…,f(e_n)) » | la conclusion porte sur λ_{p+1},…,λ_n
23. ERREUR | R207 | corps/IV.tex | L3 p19 | « f(e_j) = ∑ a_ij e_i », lignes de la matrice repérées par e_i | « ∑ a_ij v_i » avec v_i vecteurs de la base d'arrivée | la base d'arrivée est (f_1,…,f_n) dans L3, (v_1,…,v_n) dans L4 p15
24. ERREUR | R216 | corps/IV.tex | L3 p20 | « f ∈ GL(E) est bijectif si et seulement si … » | « f ∈ L(E) est bijectif si et seulement si … » | tout élément de GL(E) est déjà bijectif
25. ERREUR | R244 | corps/IV.tex | L3 p21 | « X' = Mat_B'(x') » ; « P ∈ GL_n(R) » | « X' = Mat_B'(x) » ; « GL_n(𝕂) » | L3 p8 : X' = Mat_B'(x) ; E est un K-espace vectoriel
26. ERREUR | R249 | corps/IV.tex | L2 p3 | « P = Mat_{B,B'}(u) » | « P = P_{B,B'} », matrice de passage de B à B' | A = PNP^{-1} est la formule de changement de base de L3 p21 et L4 p18
27. ERREUR | R258 | corps/IV.tex | L4 p20 | « Mat_B(h_λ) = λI_p » | « λI_n » avec n = dim E | L3 p22 : λI_n ; p = dim E n'est la convention de L4 qu'au § 2.3
28. ERREUR | R278 | exemples/V.tex | L3 p26 | « f(a,b,0) = (a−b, a+b, 0) = ae_1 + be_2 » | « = (a−b)e_1 + (a+b)e_2 » | calcul fait dans l'exemple précédent, même page
29. ERREUR | R278 | exemples/V.tex | L3 p26 | « ℝ^3 + F ⊕ Vect(e_3) » ; « Mat_B(e_1,e_2,e_3) = … » | « ℝ^3 = F ⊕ Vect(e_3) » ; « Mat_B(f) = … » | phrase précédente de l'exemple
30. ERREUR | R281 | exemples/V.tex | L3 p27 | « l'endomorphisme f ∈ ℝ_4[X] » ; « supplémentaires dans E » | « f ∈ L(ℝ_4[X]) » ; « dans ℝ^4 » | f est donné par sa matrice ; f ∈ L(ℝ^4) dans la question 1
31. ERREUR | R288 | preuves/VI.tex | L3 p18 | « donc H est de dimension 1 » | « donc H est de dimension n² − 1 » | ligne précédente de la preuve et seconde méthode p19
32. ERREUR | R288 | preuves/VI.tex | L3 p19 | famille (E_ii − E_nn) pour 1 ≤ i ≤ n | pour 1 ≤ i ≤ n − 1 | le cardinal compté est n − 1 et le terme i = n est nul
33. ERREUR | R292 | exemples/VI.tex | L2 p6 | second calcul : coefficient 2 en (1,2) de AB, −2 en (2,1) de BA, « Tr(A) = 3 » | 4, −3 et « Tr(AB) = 3 » | premier calcul de la même page
34. ERREUR | R304 | exemples/VI.tex | L3 p25 | colonnes de Mat_B(s) notées p(e_i) ; base « e_{p+1} » ; « Mat_B(λI_n) » ; « p ∈ L » | s(e_i) ; e_{d+1} ; Mat_B(f) ; p ∈ L(E) | notations de L3 p24 et du début de la solution
35. ERREUR | R305 | corps/VII.tex | L1 p7 | « tout espace vectoriel admettant une droite vectorielle comme supplémentaire » | « tout sous-espace vectoriel de E … » | définitions de L3 p27, L4 p10, L5 p3
36. ERREUR | R312 | preuves/VII.tex | L1 p8 | « telle que Ker φ = 1 » | « telle que Ker φ = H » | énoncé démontré : H = Ker φ
37. ERREUR | R312 | preuves/VII.tex | L3 p28 | « = λφ(x) + φ(x') » ; second « ⟹ » | « = αφ(x) + φ(x') » ; « ⟸ » | calcul de φ(αx + x') ; seconde implication de l'équivalence
38. ERREUR | R314 | corps/VII.tex | L3 p28 | « il existe des scalaires (a_1,…,a_n) ∈ K^n » | « … non tous nuls » | L1 p9, L4 p10, L5 p4
39. ERREUR | R322 | preuves/VII.tex | L1 p10 | hérédité pour p ∈ ⟦1,n⟧ ; formule de Grassmann mal parenthésée (« dim(∩H_{p+1}) + H_{p+1} ») ; « ≥ n−1 » sous dim(H_{p+1}) | p ∈ ⟦1,n−1⟧ ; dim((H_1 ∩ … ∩ H_p) + H_{p+1}) ; « = n−1 » | L3 p29 écrit la formule complète
40. ERREUR | R327 | preuves/VII.tex | L1 p11 | « x = λ_1, …, x_{n−p} = λ_{n−p} » ; « ∃λ(λ_1,…) » ; hyperplans notés F_i | « x_1 = λ_1 » ; « ∃(λ_1,…) » ; hyperplans H_i | identification des coordonnées dans la même base

## Mise à niveau avec les prompts actuels (23/12/2026)
- Exercices sans correction : corrigé cherché dans tous les manuels du dépôt ; écartés, complétés ou réduits, voir `signalements/` et `recoupement.md`. La figure R245 (orbite elliptique) est retirée avec l'exercice R246 qu'elle illustrait.
- R88 (dimension d'un produit, contradiction C1) : inchangé, choix de l'utilisatrice.
- Portrait de Gauss (R2) : non fait, impossible en TikZ.

## Règle « hors programme » en vigueur (23/12/2026)
- Elle remplace toute décision antérieure sur ces mentions : mention seulement si l'un des programmes exclut la notion noir sur blanc, ou si elle en découle. Tout le reste : aucune mention, même absent des deux programmes. Aucun contenu retiré.
- Exclusions et notions marquées : somme de plus de trois sous-espaces, toute caractérisation autre que celle du vecteur nul (PT) : R137, R138 ; définition axiomatique des groupes (PTSI, PT) : R155.

# Ajouts de la source L6 (complément .pdf)

Le cours existant n'est ni réécrit ni réduit : les lignes R335 à R441 du tableau, marquées « AJOUT L6 », sont les seules à rédiger. Leur colonne « décision » donne l'endroit d'insertion. Les lignes antérieures complétées par « L6 : rien à changer » ont déjà leur contenu dans le cours. Fichiers de travail du rédacteur : `passages/II_ajouts.md`, `III_ajouts.md`, `IV_ajouts.md`, `V_ajouts.md` et `VIII.md`. Les parties I, VI et VII ne changent pas.

## Choix de plan (L6)
- III.C.4 : les projecteurs associés à une décomposition demandent la définition d'un projecteur (III.C.2) ; ils ne vont donc pas en II.C.3.
- IV.D : calcul par blocs, placé avant la partie V, qui l'utilise.
- VIII, à la fin : aucune partie existante n'est renumérotée.
- Annoncer IV.D et VIII dans la phrase d'introduction de leur partie seulement ; `attendus.tex` ne change pas (rien de L6 ne s'ajoute au programme).

## Hors programme (L6)
- « Tout développement sur les polynômes d'endomorphisme est hors programme » (programme PT, p. PDF 9) : VIII.B, VIII.C et VIII.D portent la mention « (hors programme PT) ». Le programme PTSI n'en parle pas.
- « Pour la somme de plus de trois sous-espaces, toute autre caractérisation est hors programme » (PT) : R341, R345, R346, R348 et le cas d'égalité de R350, mention « (hors programme PTSI et PT) » comme R137 et R138.
- Sans mention, car aucun programme ne les exclut : calcul par blocs (IV.D), projecteurs associés (III.C.4), endomorphismes nilpotents (VIII.A ; le programme PTSI cite les éléments nilpotents), ajouts de la partie V.

## Contradictions (L6)
Aucune. R350 ne contredit pas R142 : R142 compare ∑dim F_i à dim E, R350 la compare à dim(∑F_i).

## Différences de forme et règles pour L6
- D8 : R370, R371, R378, R411 et R418 sont présentés en exemple dans L6, mais ce sont des résultats généraux réutilisés ensuite : énoncé dans le corps, justification complète en Annexe A.
- D9 : nouvelle preuve d'un énoncé déjà démontré (R338, R342, R349) : l'ajouter dans le bloc `\preuve` existant, sans toucher au texte des preuves en place, sauf l'intitulé « Première preuve. » s'il manque. R344 est la première preuve de R124.
- D10 : L6 indexe les familles par un ensemble fini I ; le cours par ⟦1,m⟧. Garder ⟦1,m⟧, sauf R335, R340, R345, R346 et R348, où I est nécessaire (annoncer le changement).
- D11 : les renvois de L6 à ses exercices, à ses pages et à d'autres chapitres ne sont pas repris (exercices absents du PDF).

## Énoncés à compléter (L6)
- R378 (L6:p13) : B n'est pas défini ; B ∈ M_{n,p}(𝕂), déduit de A ∈ GL_n(𝕂) et C ∈ M_p(𝕂).
- R387, R388 (L6:p15) : cadre à écrire (f ∈ L(E), sous-espaces de E).
- R398 (L6:p17) : f ∈ L(E) à écrire dans l'énoncé.
- R389 (L6:p15) : réciproque affirmée sans preuve, à signaler.

## Changements locaux de notation à annoncer (L6)
- Partout : u devient f, v devient g, E_i devient F_i, x_i (composante) devient u_i, Id_E devient id_E.
- IV.D : m × ℓ blocs (n × p dans L6) ; dans la preuve du produit par blocs, l'indice de sommation m devient c.
- V.B.1 : blocs (A B ; D C) ; L6 écrit (A C ; B D). La dimension r devient p, la projection p devient q.
- VIII : p est l'indice de nilpotence. R419 : le polynôme noté A dans L6 devient R.

## Erreurs relevées dans L6 (E41 à E47, recopiées telles quelles, corrigées par l'agent 3b)
41. ERREUR | R353 | preuves/III.tex | L6 p28 | « u = ∑_{i=1}^p u_i ∘ p_i » | « ∑_{i∈I} u_i ∘ p_i » (dans le cours, i de 1 à m) | l'analyse, p27, somme sur i ∈ I
42. ERREUR | R375 | corps/IV.tex | L6 p12 | « T = (t_{i,j}), 1 ≤ i ≤ n, 1 ≤ j ≤ p » | « 1 ≤ i ≤ p, 1 ≤ j ≤ n » | la même phrase utilise t_{j,i} avec i ∈ ⟦1,n⟧ et j ∈ ⟦1,p⟧
43. ERREUR | R416 | corps/VIII.tex | L6 p21 | « la linéarité de u ↦ P(u) » | « la linéarité de P ↦ P(u) » | preuve p30
44. ERREUR | R434 | exemples/VIII.tex | L6 p25 | « P(u)(e_k) = P(u^{k−1}(e_1)) » | « P(u)(u^{k−1}(e_1)) » | P(u) s'applique à un vecteur ; membre suivant du calcul
45. ERREUR | R435 | preuves/VIII.tex | L6 p25 | « u induit un isomorphisme de 𝕂_{d−1}[X] vers Im φ » | « φ induit » | φ est définie au début de la preuve
46. ERREUR | R438 | preuves/VIII.tex | L6 p31 | « P annule u, donc PU_2 aussi » | « P(u)(x) = 0, donc (PU_2)(u)(x) = 0 » | on a seulement x ∈ Ker P(u) ; P n'est pas supposé annulateur
47. ERREUR | R440 | exemples/VIII.tex | L6 p26 | « S = Ker P(T) » | « 𝒮 = Ker P(T) » | l'ensemble est noté 𝒮 dans la même phrase
