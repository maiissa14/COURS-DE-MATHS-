# Corrections

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R10 | preuves/I.tex | L4 p.6 | $A'=(C_1\cdots C_i\cdots C_j\cdots C_n)$ | $A'=(C_1\cdots C_j\cdots C_i\cdots C_n)$ | les colonnes sont échangées |
| 2 | R10 | preuves/I.tex | L4 p.6 | encore grâce à (i) | grâce à (ii) | les deux termes nuls ont deux colonnes identiques |
| 3 | R18 | exemples/I.tex | L3 p.12 | $d_2$ : échange $C_1\leftrightarrow C_3$ sans signe | signe moins dès l'échange | un échange change le signe |
| 4 | R18 | exemples/I.tex | L3 p.12 | $\det(C_n)=1$, puis $-1$ si $n=2k+1$ et $1$ si $n=2k$ | $\det(C_n)=(-1)^{n(n-1)/2}$, soit $(-1)^k$ si $n=2k$ ou $n=2k+1$ | il faut $k$ échanges de colonnes |
| 5 | R19 | preuves/I.tex | L4 p.8 | développement de $\det A$ sans les coefficients $a_{n,r}$, $a_{n,s}$ (deux formules) | coefficients rétablis, avec $a_{n,r}=a_{n,s}$ | oubli |
| 6 | R22 | preuves/I.tex | L2 p.12 | $f(\lambda A+\mu A')$ | $f$ de la matrice de colonnes $(\lambda a+\mu a', \lambda b+\mu b')$ et $(c,d)$ | la seconde colonne de $\lambda A+\mu A'$ est multipliée par $\lambda+\mu$ |
| 7 | R26 | preuves/I.tex | L2 p.12 | $f(\lambda A+\mu A')$ | $f(\lambda C_1+\mu C'_1\ C_2\ C_3)$ | les autres colonnes de $\lambda A+\mu A'$ sont multipliées par $\lambda+\mu$ |
| 8 | R111 | exemples/III.tex | L3 p.13 | développement suivant $C_2$ avec des mineurs mal transcrits | $5\times3+3\times3=24$ avec les bons mineurs | recalcul |
| 9 | R111 | exemples/III.tex | L3 p.14 | $8\times(1.5-1.2)$ | $8\times(15-12)$ | $5\times3-4\times3=15-12$ |
| 10 | R122 | exemples/III.tex | L3 p.13 | $C_1\leftarrow-\frac{c}{d}C_2$ et matrice en $a+2b$, $c+2d$ | $C_1\leftarrow C_1-\frac{c}{d}C_2$ et matrice en $a-\frac{c}{d}b$, $c-\frac{c}{d}d$ | opération et matrice intermédiaire fausses |
| 11 | R148 | preuves/III.tex | L4 p.19 | la renumérotation n'a pas d'impact sur les mineurs | elle ne les change qu'au signe près | permuter des lignes peut changer le signe |
| 12 | R196 | exemples/IV.tex | L5 p.12 | $L_2\leftarrow L_2-L_1$ | $L_i\leftarrow L_i-L_1$ pour $i$ de $2$ à $n$ | toutes ces lignes sont modifiées |
| 13 | R209 | preuves/V.tex | L9 p.24 | $c_j$ restreint à $A_i$ | $c_j$ restreint à $A_j$ | indice |
| 14 | R211 | exemples/V.tex | L9 p.5 | orbite de $3$ : $5\mapsto1$ | $5\mapsto3$ | $\sigma(5)=3$ |
| 15 | R217 | preuves/V.tex | L9 p.25 | produit sur $i\in[1,x]$ | produit sur $i$ de $1$ à $r$ | $x$ au lieu de $r$ |
| 16 | R224 | exemples/V.tex | L5 p.4 | permutation paire, signature $1$ | permutation impaire, signature $-1$ | $(-1)^2(-1)^3=-1$ |

## Signalées non corrigées

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
