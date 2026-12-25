# Signalements : arithmetique_projet

## lecteur

CONTRADICTION | R85 | - | L4 p.6, L1 p.4, L3 p.10 | L4 : plus petit entier positif ou nul divisible par a et b ; L1 et L3 : plus petit multiple commun strictement positif | version de L1 et L3 (0 est multiple de tout entier, L4 donnerait toujours 0)
ERREUR | R32 | - | L1 p.4, L3 p.5 | la ligne (a,b) = (b,a%b) est au même niveau que while | l'indenter dans la boucle while | erreur de syntaxe Python sinon
ERREUR | R33 | - | L4 p.3 | à chaque étape le reste est plus petit que le quotient | le reste est strictement plus petit que le diviseur | 9945 = 3003 × 3 + 936 : le reste 936 dépasse le quotient 3
ERREUR | R31 | - | L4 p.3 | dernière division r_{k-1} = r_k q_k + 0 | r_{k-1} = r_k q_{k+1} + 0 | q_k sert déjà à la ligne précédente
ERREUR | R17 | - | L3 p.19 | abs(a) b ≤ -abs(a) ≤ a, pour montrer que A n'est pas vide | -abs(a) b ≤ -abs(a) ≤ a | signe moins oublié ; faux pour a = 1, b = 1
ERREUR | R78 | - | L3 p.9 | a_1 ∧ a_1 ∧ … ∧ a_{k+1} | a_1 ∧ a_2 ∧ … ∧ a_{k+1} | indice répété, aussi dans la preuve de R79 (L3 p.21)
ERREUR | R146 | - | L3 p.17 | (a, b, a', b') dans Z^2 | (a, b, a', b') dans Z^4 | quatre entiers
ERREUR | R147 | - | L4 p.10 | c ≡ d + ln | c = d + ln | l'égalité est utilisée juste après
ECARTE | L2 | source entière sur les polynômes et fractions rationnelles, sauf la phrase sur les entiers (l277) reprise en R137
ECARTE | L4.29,L4.30,L4.31,L4.32 | mini-exercices sans corrigé (PGCD)
ECARTE | L4.58,L4.60,L4.61 | mini-exercices sans corrigé (Bézout, équations, PPCM)
ECARTE | L4.80,L4.81,L4.82,L4.83 | mini-exercices sans corrigé (nombres premiers)
ECARTE | L4.112,L4.114,L4.115,L4.116 | mini-exercices sans corrigé (congruences)
