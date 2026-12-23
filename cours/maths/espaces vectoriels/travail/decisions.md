# Décisions : espaces vectoriels

## Contradictions entre sources
- **C1** (R93, R94) : réunion de deux sous-espaces. L4 p8 affirme qu'il n'y a « aucun théorème sur la réunion de deux sous-espaces vectoriels » ; L1 p8 énonce que F ∪ G est un sous-espace vectoriel si et seulement si F ⊂ G ou G ⊂ F. Programme silencieux. Garder les deux avec une courte mention.
- **C2** (R153) : colinéarité. L1 p17 : x = λy **ou** y = λx (définition symétrique, avec mise en garde) ; L3 p25 : « u = λ1 v1, on dit que u est colinéaire à v1 » (non symétrique : diffère si v1 = 0 et u ≠ 0). Le programme ne définit pas la colinéarité dans ce chapitre : programme silencieux. Définition principale : L1 ; mention de L3.
- **C3** (R214, R221) : somme directe. L3 p30 : F et G sont « en somme directe dans E » si F ∩ G = {0} **et** F + G = E (confondu avec « supplémentaires ») ; L1 p9 et L4 p9 : unicité de la décomposition de tout vecteur de F + G, sans F + G = E. **Version du programme : L1 et L4** (« la somme F + G est directe si la décomposition de tout vecteur de F + G […] est unique »).
- **C4** (R515, R516) : matrice échelonnée. L3 p66 : échelonnée par colonnes (le nombre de zéros en tête de colonne croît strictement) ; L4 p14 : triangle de zéros au-dessous de la diagonale principale. Les deux théorèmes sur le rang ne parlent donc pas du même objet : lignes séparées. Programme silencieux (il cite seulement les opérations élémentaires qui conservent le rang).

## Différences de forme (pas des contradictions)
- Corps 𝕂 : ℝ ou ℂ (L1, L2, L5, L6 et programme) ; L3 prend un corps quelconque. Cadre retenu : 𝕂 = ℝ ou ℂ. Les énoncés de L3 écrits sur ℝ (système homogène, plus de n vecteurs de ℝ^n, applications de ℝ^p dans ℝ^n) restent sur ℝ, sauf si une autre source les donne sur 𝕂.
- Sous-espace vectoriel : définition par stabilité (L1, L2, L3) et définition de L4 p7 (partie non vide qui est un espace vectoriel pour les mêmes lois) : équivalentes ; L4 en remarque.
- Base : libre et génératrice (L1, L2, L3, L7) ou écriture unique (L4) : équivalentes ; la première est la définition, la seconde le théorème de caractérisation.
- Dimension finie : famille génératrice finie (L4, L6, L7 et **programme**) ou base finie (L3 p56) : équivalentes ; la première est la définition.
- Droite et plan vectoriels : engendrés par un vecteur non nul, deux vecteurs non colinéaires (partie II) ou dimension 1, 2 (partie V) : deux lignes, à relier par une phrase.
- Application linéaire : deux conditions (L3, L5) ou λx + μy (L2) : première forme en définition, seconde en caractérisation.
- Combinaisons linéaires et familles : n = 0 permis (L1, L6), n ≥ 1 (L3, L4). Garder n ∈ ℕ avec les conventions de la famille vide.
- Base extraite, existence d'une base : L3 et L4 supposent E ≠ {0} ; L6 inclut {0} (base vide). Garder L6.
- L4 p13 écrit dim ℂ = 1 sans corps, L6 p4 distingue dim_ℝ ℂ = 2 et dim_ℂ ℂ = 1 : cohérent si 𝕂 = ℂ ; écrire la version de L6.
- Familles notées entre accolades (L3) : écrites en n-uplets.

## Hors programme PTSI et PT
- Lignes marquées : .
- Lignes non marquées, car au programme PT (produit d'espaces, produit scalaire de ℝ^n, somme directe de n sous-espaces, hyperplans) :  ; R53 est écarté.
- Motifs : groupe abélien, combinaisons et Vect d'une partie quelconque, base infinie de 𝕂[X], réunion de sous-espaces, vocabulaire « libre maximale / génératrice minimale », binôme et factorisation pour des endomorphismes, matrices échelonnées (terme absent du programme), preuve de L3 p59-60 déclarée hors programme par la source.
- Les conséquences immédiates d'une notion du programme (remarques, cas particuliers) ne sont pas marquées HP.
- La partie IX (matrices) appartient à la section « Matrices et applications linéaires » du programme PTSI, pas à celle de ce chapitre : elle n'est pas HP ; elle est gardée car L3 et L4 la traitent.

## Plan
- Ordre du programme : A (I à IV), B (V), C (VI à VIII), puis la partie IX, qui vient des sources seulement.
- Les équations linéaires (dernier point du programme) sont en VI.D : elles n'utilisent que le noyau. L'exemple de L7 p12 utilise le théorème du rang (VIII.D.3) : renvoi.
- La somme de deux sous-espaces est en IV, après les familles finies, comme dans le programme.

## Énoncés à compléter (à signaler par les rédacteurs)
- R29 : lois du produit E × F non précisées dans L2 : ne pas les inventer, signaler.
- R174 : L4 oublie « non nuls » ; hypothèse prise dans L1.
- R285 : supposer E de dimension finie (contexte de L4).
- R292 : F inclus dans E (deuxième phrase de L4).
- R327 : somme directe de n sous-espaces jamais définie : signaler.
- R387 : préciser le cas de l'ensemble vide.
- R411 : l'affirmation de L2 n'a pas de preuve.

## Mise à niveau avec les prompts actuels (23/12/2026)
- Règle appliquée : la mention « (hors programme PTSI et PT) » est portée seulement si la notion est absente des deux programmes.
- Exercices sans correction : corrigé cherché dans tous les manuels du dépôt ; écartés, complétés ou réduits, voir `signalements/` et `recoupement.md`.
- Figures : les images PNG déjà en place sont gardées.

## Règle « hors programme » précisée (23/12/2026)
- Sans mention : ce qui est écrit dans un programme, ce qui en découle directement, et les cas douteux. Avec mention : ce qu'un programme exclut noir sur blanc, et ce qui a son propre nom ou théorème sans figurer dans aucun programme.
- Mention retirée : R35, R94, R111, R254, R399, R400, R401.
- Doute entre « découle du programme » et « hors programme », donc sans mention : R35, R94, R111 (partie quelconque, réunion).
