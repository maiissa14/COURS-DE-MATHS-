# Corrections : Systèmes linéaires et Calculs Matriciels

## Corrections appliquées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R3 | corps/I.tex | L2:p2 | a_{ij} où a_{i,j} | a_{ij} ou a_{i,j} | coquille « où » pour « ou » |
| 2 | R26 | preuves/I.tex | L4:p3 | des même propriétés | des mêmes propriétés | accord |
| 3 | R50 | preuves/I.tex | L4:p26, L5:p26 | [A(BC)]_{i,j} : somme sur ℓ de 1 à q | somme sur ℓ de 1 à p | la somme précédente va jusqu'à p |
| 4 | R92 | preuves/II.tex | L4:p28, L5:p28 | E_{i,i}A et E_{i,j}A et valent | E_{i,i}A et E_{i,j}A valent | « et » en trop |
| 5 | R97 | preuves/II.tex | L2:p16 | au plus p−1 itérations | au plus p itérations | la source appelle « deuxième itération » le premier retour dans la boucle et retire une colonne à chaque itération |
| 6 | R120 | preuves/III.tex | L4:p12, L5:p12 | X_0, X ∈ M_{n,1}(K) (trois occurrences) | M_{p,1}(K) | X est la colonne des p inconnues, A ∈ M_{n,p}(K) |
| 7 | R121 | corps/III.tex | L4:p12 | dirigé par H | dirigé par 𝒮_0 | H désigne un élément de 𝒮_0 dans la proposition. Mention `\corrsource`. |
| 8 | R122 | corps/III.tex | L3:p6 | combinaisons linéaires de X_1,…,X_n | X_1,…,X_r | la famille est X_1,…,X_r. Mention `\corrsource`. |
| 9 | R133 | corps/III.tex | L6:p2 | coefficients diagonaux de (T) | de (S) | le système est nommé (S). Mention `\corrsource`. |
| 10 | R137 | corps/III.tex | L6:p2 | rang du système (E) | rang du système (S) | le système est nommé (S). Mention `\corrsource`. |
| 11 | R144 | methodes/III.tex | L4:p14, L5:p14 | dernière phrase de « Sous-système » : solution de (S) | solution de (Ŝ) | la phrase précédente dit (Ŝ) |
| 12 | R144 | methodes/III.tex | L6:p6 | a_{i_1}^{(1)} | a_{i,1}^{(1)} | coefficient de x_1 à la ligne i |
| 13 | R153 | exemples/III.tex | L7:p8 | x_1 − 2x_2 2x_4 = −8 | x_1 − 2x_2 + 2x_4 = −8 | signe manquant ; L_1 − 3L_3 donne +2x_4 |
| 14 | R160 | exemples/III.tex | L6:p9 | L_1 ↔ L_1 | L_1 ↔ L_3 | les lignes 1 et 3 sont échangées |
| 15 | R185 | methodes/IV.tex | L1:p6 | A^k = (D+N)^k Σ… | A^k = (D+N)^k = Σ… | signe « = » manquant |
| 16 | R191 | exemples/IV.tex | L4:p17, L5:p17 | la matrice CL appartient à M_1(K) | la matrice LC appartient à M_1(K) | A² = C(LC)L ; CL est d'ordre n. La suite « A² = λ(CL) = λA » est inchangée |
| 17 | R203 | exemples/IV.tex | L1:p6 | n ≥ 2 ; première somme de ℓ = 0 à n | k ≥ 2 ; de ℓ = 0 à k | l'exposant est k (p dans la source) ; la somme suivante va jusqu'à k |
| 18 | R213 | corps/IV.tex | L4:p16, L5:p16 | (λI_n)M = λM = M(λI_n) | (λI_n)A = λA = A(λI_n) | la matrice déclarée est A. Mention `\corrsource`. |
| 19 | R264 | preuves/V.tex | L3:p10 | (1 −λ1 ⋯ −λn) = (0 ⋯ 0) | (1 −λ2 ⋯ −λn) = (0 ⋯ 0) | la ligne précédente écrit (1 −λ2 ⋯ −λn) |
| 20 | R291 | exemples/V.tex | L1:p9 | opération L2↔L2 | L1↔L2 | les deux premières lignes sont échangées |
| 21 | R291 | exemples/V.tex | L1:p9 | première ligne (1 −1 1 \; 0 −1 1) | (1 −1 0 \; 0 −1 1) | résultat de L1←L1−L3, confirmé par la matrice suivante |
| 22 | R295 | exemples/V.tex | L4:p24 | ce qui facile la suite | ce qui facilite la suite | coquille |
| 23 | R314 | preuves/V.tex | L3:p10 | second produit identique au premier : Diag(λ)Diag(λ⁻¹) | Diag(λ⁻¹)Diag(λ) = I_n | l'inverse demande les deux ordres |
| 24 | R316 | preuves/V.tex | L4:p31 | permettant transformer | permettant de transformer | mot manquant |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 25 | R31 | corps/I.tex | L3:p1 | Pour tous i,j ∈ [1,n]×[1,p] (source) | inchangé | le cours écrit déjà « Pour tout (i,j) », d'après L4 |
| 26 | R69 | corps/I.tex | L3:p2 | B ∈ M_{q,r}(K) (source) | inchangé | le cours écrit déjà B ∈ M_{p,q}(K), d'après L4 |
| 27 | R193 | corps/IV.tex | L1:p6 | indice de nilpotence « au moins égal à 2 » | inchangé | contradiction C6 : les deux versions sont gardées dans le cours ; changer en « au moins 1 » modifierait l'énoncé de la source |
| 28 | - | - | L2:p18 | mini-exercice : « x+z=1 » en 1re et 3e équations | inchangé | la source n'établit pas l'énoncé correct ; texte non trouvé dans les fichiers examinés |
| 29 | - | - | L1:p3, p4 | matricce | inchangé | non trouvé dans les fichiers examinés |
| 30 | - | - | L1:p10, p11 | 'inverse ; suites récurrente ; matrice colonnes ; affichage décalé de A, A², A³ | inchangé | non trouvé dans les fichiers examinés |
| 31 | - | - | L1:p5 ; L3:p5 | K en italique | inchangé | les passages du cours examinés utilisent la macro du corps de base |
| 32 | - | - | L2:p14, p17, p18 | d'un matrice ; pour tout matrice ; U à la forme | inchangé | non trouvé dans les fichiers examinés |
| 33 | - | - | L3:p6 | sytème | inchangé | non trouvé dans les fichiers examinés |
| 34 | - | - | L4:p16, p18, p19 ; L5:p16 | est appelée ; des matrice diagonales ; tout matrice | inchangé | non trouvé dans les fichiers examinés |
| 35 | - | - | L6:p1, p4, p7, p11 | sonts ; est un système ; vérifées ; Supposons connues | inchangé | non trouvé dans les fichiers examinés |
| 36 | - | - | L7:p6, p8 | infinité de solution ; sur le deuxième ligne | inchangé | non trouvé dans les fichiers examinés |

« Fichiers examinés » = les `.tex` désignés par les lignes ERREUR. Les signalements de conversion sans fichier `.tex` qui reprennent une erreur ci-dessus sont traités avec elle.

## Vérification complémentaire des lignes non corrigées (recherche dans tous les .tex de latex/)

Aucune correction ajoutée au cours.

| n° | résultat de la vérification |
|---|---|
| 25, 26 | le cours écrit déjà la forme correcte |
| 27 | pas de modification : le cours garde les deux versions et précise que, avec sa définition, la matrice nulle est d'indice 1 |
| 28 | mini-exercice absent du cours |
| 29, 30, 32 à 36 | formes fautives absentes de tous les .tex |
| 31 | aucun K en italique trouvé dans les .tex |
| L1:p6 (ligne ERREUR absente des tableaux ci-dessus : matrice nilpotente notée D au lieu de N) | pas d'erreur dans le cours : les exemples de ce type notent la matrice nilpotente N |
