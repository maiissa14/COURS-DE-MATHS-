# Corrections : Systèmes linéaires

Les lignes de `signalements/conversion.md` portent leurs propres numéros ; elles sont rapprochées ici des notions (Rn) correspondantes.

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R27 | preuves/I.tex | L1 p.12 | $\mathcal{M}_{n,1}(\mathbb{K})$ (trois fois : $X_0$, « pour tout $X$ », « Pour $X$ ») | $\mathcal{M}_{p,1}(\mathbb{K})$ | $X$ est la colonne des $p$ inconnues |
| 2 | R35 | corps/II.tex | L2 p.2 | « coefficients diagonaux de $(T)$ » | « de $(S)$ » (corrigé par rapport à la source) | le théorème porte sur $(S)$ |
| 3 | R36 | methodes/II.tex | L2 p.4 | « Soit $(S)$ est un système » | « Soit $(S)$ un système » | grammaire |
| 4 | R44 | corps/II.tex | L2 p.2 | « rang du système $(E)$ » | « rang du système $(S)$ » (corrigé par rapport à la source) | la définition porte sur $(S)$ |
| 5 | R57 | corps/II.tex | L1 p.14 | « $(x_2,\dots,x_p)$ solution de $(S)$ » | « solution de $(\hat S)$ » (corrigé par rapport à la source) | la phrase précédente et la preuve portent sur $(\hat S)$ |
| 6 | R58 | methodes/II.tex | L2 p.6 | $a^{(1)}_{i_1}$ | $a^{(1)}_{i,1}$ | coefficient de $x_1$ dans la ligne $i$ |
| 7 | R63 | exemples/II.tex | L3 p.8 | « sur le deuxième ligne » | « sur la deuxième ligne » | grammaire |
| 8 | R92 | exemples/IV.tex | L2 p.9 | « $L_1\leftrightarrow L_1$ » | « $L_3\leftrightarrow L_1$ » | la première ligne porte $L_1\leftrightarrow L_3$ |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison du refus |
|---|---|---|---|---|---|---|
| 1 | R61 | exemples/II.tex | L2 p.7 | « $L_3\leftarrow(1/2)(L_2-L_3)$ » puis « $L_4\leftarrow L_4-3L_2$ » | inchangé | pas d'erreur établie : le résultat écrit correspond aux opérations indiquées, groupées en une étape |
| 2 | R101 | exemples/IV.tex | L2 p.11 | « $L_3\leftarrow L_2-3L_3$ » | inchangé | pas d'erreur établie : la numérotation est celle des lignes après l'échange, et le résultat correspond |

## Déjà corrects dans les `.tex` (aucune modification)

- R1 (« sonts », L2 p.1) : la coquille ne figure pas dans le cours.
- R60 (« on résout alors $(S)$ », L2 p.7) : la méthode écrit déjà $(E)$, conformément à `notations.md`.
