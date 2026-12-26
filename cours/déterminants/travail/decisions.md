| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D3 | I | R19 | Ne pas utiliser les propriétés de la partie II dans cette preuve : elle établit seulement l'existence, par récurrence. L'unicité est admise. |
| D4 | I | R35 | Dans L4, la matrice de $(v_1,v_2')$ est $\begin{pmatrix}a&0\\c&d-\frac{b}{a}c\end{pmatrix}$ (coefficient $c$, pas $b$). Traiter aussi le cas $a=0$. |
| D5 | I | R12 | Il s'agit de la première colonne (L3 écrit « première ligne » par erreur). |
| D6 | I | R31,R34 | La formule avec le sinus suppose les deux vecteurs non nuls ; sinon le déterminant vaut 0. |
| D7 | II | R61 | Dans L4, on ajoute à $C_j$ la colonne $C_1$ multipliée par $-a_{1,j}$. La preuve n'utilise pas que les coefficients diagonaux sont non nuls. |
| D8 | II | R66,R65 | Première preuve : le lemme de L2. La preuve par les matrices élémentaires suit, puis celles de la partie VI. |
| D9 | II | R75 | Énoncé en partie II avec vérification directe ; la formule par la comatrice est signalée en III.C.1. |
| D10 | II | R82,R84 | Les règles sur les lignes ne sont utilisées qu'après la transposée. |
| D11 | III | R86 | Convention : mineur $\Delta_{i,j}$ sans signe, cofacteur avec signe. L1 inclut le signe dans le mineur : réécrire ses formules. |
| D12 | III | R87 | Le premier signe + est en haut à gauche (L3 écrit « à droite » par erreur). |
| D13 | III | R93 | Dans L9, le dernier vecteur de $D_{i,j}$ est $e_i$ et non $e_j$ (voir L2). |
| D14 | III | R104 | C2 : le déterminant triangulaire par blocs est le produit des déterminants des blocs diagonaux, pas des coefficients diagonaux. |
| D15 | III | R129 | C1 : pour la matrice antidiagonale de taille n, le déterminant vaut $(-1)^{n(n-1)/2}$. L1 écrit la même formule en taille n+1. |
| D16 | III | R117 | La dernière étape de L3 est $C_3\leftarrow C_3+\frac{2}{3}C_2$ ; avec $3C_3+2C_2$ il faudrait diviser par 3. |
| D17 | III | R132,R133,R130 | Convention de L9 : puissances en lignes, scalaires $x_0,\ldots,x_n$ ; la version de L5 et L2 en est la transposée. L'initialisation peut se faire en $n=0$. |
| D18 | III | R148,R149 | Énoncer R148 avant R149. Dans L4, les vecteurs $v_j$ sont indexés par $1\leqslant j\leqslant p$. |
| D19 | III, VI | R104,R264 | Première preuve en III par un produit de matrices ; la preuve par les formes alternées est en VI. |
| D20 | III | R142 | Rappel : « système de Cramer » (A inversible) est au programme, les formules de Cramer non. |
| D21 | IV | R184 | C3 : lire $\det(\lambda f+\mu g)\neq\lambda\det(f)+\mu\det(g)$ en général. |
| D22 | IV | R194 | La preuve du degré utilise la somme sur les permutations de la partie VI : mettre un renvoi à R249. Lire $P\in\mathrm{GL}_n(\mathbb{K})$. |
| D23 | IV | R165 | Base et déterminant dans la base $\mathcal{B}$, même quand L8 omet l'indice. |
| D24 | V, VI | R198,R244 | Les parties V et VI sont un complément hors programme, logiquement indépendant de la définition retenue en I ; signaler en VI que les deux définitions donnent le même déterminant. |
| D25 | V | R205 | Le produit va de $i=1$ à $r$ (L9 écrit n par erreur). |
| D26 | VI | R243 | Notation : $a_{\sigma(j),j}$, indice de ligne en premier. |
