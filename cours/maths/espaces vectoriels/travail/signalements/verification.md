# Vérification des parties I à V contre les pages relues

Comparaison ligne par ligne du cours (`latex/{corps,preuves,exemples,methodes}/P.tex`) avec les transcriptions corrigées de `travail/passages/P.md`, pour chaque Rn dont au moins une source est une page relue en image (`relecture.md`).

**Résultat : 202 lignes comparées, aucun écart à corriger, aucun fichier `.tex` modifié.**

| Partie | Lignes comparées | Lignes du tableau | Non comparées (aucune source relue) |
|---|---|---|---|
| I | 33 | 53 | 20 |
| II | 39 | 63 | 24 |
| III | 57 | 85 | 28 |
| IV | 12 | 36 | 24 |
| V | 61 | 91 | 30 |

## Ce qui n'a pas été vérifié

- Les Rn sans source relue (dernière colonne ci-dessus).
- Les PDF et les images : la comparaison porte sur les transcriptions des passages ; une erreur de transcription restée dans un passage ne serait pas vue.
- Le contenu graphique des figures (R157 à R161, R204).
- La compilation, les renvois de pages et les macros.
- « Conforme » porte sur les pages de la colonne « page » ; les autres sources d'une même ligne (pages non relues) n'ont pas été contrôlées systématiquement.

## Erreurs de sources reproduites, à arbitrer (non corrigées)

- R263 (`methodes/V.tex`) : « dim(F∩G)=dim F+dim G−dim(F∩G) » (L7 p.8) ; la formule juste est celle de Grassmann, pour dim(F+G).
- R315 (`exemples/V.tex`), hors périmètre (source L7 p.9 non relue) : « (x1,x2) est une famille génératrice de F … une base de F » alors que l'espace s'appelle G.

## Détail

| Rn | partie | page | résultat |
|---|---|---|---|
| R1 | I | L4 p.2, L4 p.4, L4 p.6 | conforme |
| R2 | I | L4 p.6 | conforme |
| R3 | I | L3 p.18, L4 p.6 | conforme |
| R4 | I | L3 p.18 | conforme |
| R5 | I | L3 p.17, L3 p.18, L4 p.6 | conforme |
| R6 | I | L3 p.17, L3 p.18 | conforme |
| R7 | I | L3 p.18 | conforme |
| R8 | I | L4 p.6 | conforme |
| R12 | I | L4 p.4, L4 p.7 | conforme |
| R13 | I | L3 p.22 | conforme |
| R14 | I | L3 p.22 | conforme |
| R15 | I | L3 p.17, L4 p.4, L4 p.6 | conforme |
| R18 | I | L3 p.17 | conforme |
| R20 | I | L3 p.17 | conforme |
| R21 | I | L4 p.6 | conforme |
| R22 | I | L4 p.4, L4 p.6 | conforme |
| R23 | I | L4 p.4, L4 p.6 | conforme |
| R25 | I | L4 p.4, L4 p.6 | conforme |
| R26 | I | L4 p.4, L4 p.6 | conforme |
| R27 | I | L4 p.4, L4 p.6 | conforme |
| R28 | I | L4 p.6 | conforme |
| R32 | I | L3 p.25, L4 p.4, L4 p.6 | conforme |
| R37 | I | L3 p.25, L3 p.26 | conforme |
| R40 | I | L3 p.26 | conforme |
| R41 | I | L3 p.26 | conforme |
| R42 | I | L3 p.26 | conforme |
| R43 | I | L3 p.26 | conforme |
| R47 | I | L3 p.3 | conforme |
| R49 | I | L3 p.3 | conforme |
| R50 | I | L3 p.3 | conforme |
| R51 | I | L3 p.3 | conforme |
| R52 | I | L3 p.3, L3 p.4 | conforme |
| R53 | I | L3 p.4 | conforme |
| R54 | II | L3 p.22, L4 p.4 | conforme |
| R55 | II | L4 p.7 | conforme |
| R56 | II | L3 p.22, L4 p.7 | conforme |
| R58 | II | L4 p.7 | conforme |
| R59 | II | L4 p.7 | conforme à la décision (F² de la source déjà rectifié en K²) |
| R60 | II | L3 p.26, L4 p.4, L4 p.7 | conforme |
| R63 | II | L4 p.4, L4 p.7 | conforme |
| R64 | II | L4 p.7 | conforme |
| R65 | II | L4 p.4, L4 p.7 | conforme |
| R66 | II | L4 p.4 | conforme |
| R67 | II | L3 p.24 | conforme |
| R68 | II | L4 p.7 | conforme |
| R69 | II | L4 p.4, L4 p.7 | conforme |
| R70 | II | L3 p.24, L3 p.25 | conforme |
| R73 | II | L3 p.22 | conforme |
| R75 | II | L3 p.24 | conforme |
| R83 | II | L3 p.24 | conforme |
| R84 | II | L3 p.25 | conforme |
| R86 | II | L3 p.25 | conforme |
| R87 | II | L4 p.4, L4 p.8 | conforme |
| R88 | II | L4 p.8 | conforme |
| R90 | II | L4 p.4, L4 p.8 | conforme |
| R93 | II | L3 p.28, L4 p.8 | conforme |
| R96 | II | L3 p.28 | conforme |
| R97 | II | L3 p.28 | conforme |
| R99 | II | L3 p.28 | conforme |
| R100 | II | L3 p.34, L4 p.2, L4 p.4, L4 p.8 | conforme |
| R101 | II | L4 p.8 | conforme |
| R103 | II | L3 p.33, L3 p.34, L4 p.2 | conforme |
| R104 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R107 | II | L3 p.33 | conforme |
| R109 | II | L3 p.33 | conforme |
| R110 | II | L3 p.33 | conforme |
| R111 | II | L3 p.33 | conforme |
| R112 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R113 | II | L3 p.33, L4 p.4, L4 p.8 | conforme |
| R114 | II | L4 p.8 | conforme à la source ; erreur propre à la source (hypothèse de non-nullité absente) conservée |
| R115 | II | L3 p.33 | conforme |
| R116 | II | L3 p.33 | conforme |
| R117 | III | L3 p.49, L4 p.3, L4 p.4, L4 p.8 | conforme |
| R120 | III | L4 p.4, L4 p.5 | conforme |
| R121 | III | L3 p.49 | conforme |
| R126 | III | L3 p.49 | conforme |
| R128 | III | L4 p.9 | conforme |
| R129 | III | L1 p.15 | conforme |
| R130 | III | L4 p.4, L4 p.9 | conforme |
| R131 | III | L4 p.4, L4 p.9 | conforme |
| R133 | III | L1 p.15 | conforme |
| R134 | III | L1 p.15 | conforme |
| R135 | III | L3 p.51 | conforme (familles rétablies à la relecture de L3 p.51 bien présentes dans le cours) |
| R136 | III | L1 p.15, L4 p.3, L4 p.4, L4 p.10 | conforme |
| R137 | III | L1 p.15, L4 p.4, L4 p.10 | conforme |
| R140 | III | L3 p.46, L4 p.5, L4 p.10 | conforme |
| R146 | III | L3 p.46 | conforme |
| R147 | III | L3 p.46 | conforme |
| R148 | III | L3 p.46 | conforme |
| R151 | III | L3 p.49 | conforme (familles rétablies à la relecture de L3 p.49 bien présentes dans le cours) |
| R152 | III | L4 p.10 | conforme |
| R153 | III | L3 p.25 | conforme |
| R154 | III | L4 p.10 | conforme |
| R155 | III | L4 p.11 | conforme |
| R156 | III | L3 p.48, L4 p.11 | conforme |
| R157 | III | L3 p.48 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R158 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R159 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R160 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R161 | III | L4 p.11 | conforme pour la légende ou l'annonce de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R165 | III | L4 p.11 | conforme |
| R166 | III | L4 p.4, L4 p.10 | conforme |
| R169 | III | L3 p.48, L4 p.10 | conforme |
| R171 | III | L3 p.48 | conforme |
| R172 | III | L4 p.10 | conforme |
| R173 | III | L4 p.10 | conforme |
| R174 | III | L4 p.4, L4 p.10 | conforme (hypothèse de non-nullité ajoutée par le cours) |
| R175 | III | L3 p.51, L4 p.4 | conforme |
| R176 | III | L4 p.11 | conforme |
| R177 | III | L4 p.12 | conforme |
| R178 | III | L4 p.11 | conforme |
| R179 | III | L3 p.51, L3 p.52 | conforme |
| R180 | III | L4 p.4, L4 p.11 | conforme |
| R181 | III | L4 p.4, L4 p.11 | conforme |
| R182 | III | L3 p.51 | conforme |
| R183 | III | L3 p.51 | conforme (aux notations près : v, λv devenus x, λe) |
| R184 | III | L3 p.51, L4 p.11 | conforme |
| R185 | III | L3 p.51 | conforme |
| R187 | III | L4 p.5, L4 p.13 | conforme |
| R188 | III | L3 p.53 | conforme |
| R189 | III | L4 p.4 | conforme |
| R190 | III | L3 p.52, L3 p.53, L4 p.11 | conforme |
| R191 | III | L3 p.52 | conforme |
| R192 | III | L3 p.53, L4 p.11 | conforme ; erreur propre à la source signalée dans relecture.md, non traitée |
| R193 | III | L4 p.11 | conforme |
| R196 | III | L3 p.52 | conforme |
| R197 | III | L3 p.52, L3 p.53 | conforme |
| R198 | III | L3 p.53 | conforme |
| R199 | III | L3 p.53 | conforme |
| R202 | IV | L3 p.28, L4 p.4, L4 p.9 | conforme |
| R203 | IV | L4 p.4, L4 p.9 | conforme |
| R204 | IV | L3 p.28 | conforme pour la mention de figure ; contenu graphique non vérifiable : PDF non ouvert |
| R205 | IV | L4 p.4, L4 p.9 | conforme |
| R208 | IV | L4 p.9 | conforme |
| R214 | IV | L4 p.4, L4 p.9 | conforme |
| R216 | IV | L4 p.4, L4 p.9 | conforme |
| R217 | IV | L4 p.4 | conforme |
| R221 | IV | L4 p.4, L4 p.9 | conforme |
| R223 | IV | L4 p.4, L4 p.9 | conforme |
| R225 | IV | L4 p.4 | conforme |
| R234 | IV | L3 p.34 | conforme (les deux dernières matrices sont listées dans l'ordre inverse, sans effet sur G) |
| R238 | V | L4 p.3, L4 p.4, L4 p.12 | conforme |
| R239 | V | L3 p.56 | conforme |
| R241 | V | L4 p.12 | conforme |
| R243 | V | L3 p.57 | conforme |
| R244 | V | L3 p.57 | conforme |
| R245 | V | L4 p.3 | conforme ; la page relue (L4 p.3) n'est que le programme, l'énoncé détaillé vient de L6 (page non relue) |
| R246 | V | L4 p.12 | conforme ; inclusion incohérente de L4 p.12 (erreur de la source) non reprise |
| R247 | V | L4 p.4 | conforme |
| R248 | V | L4 p.4, L4 p.12 | conforme |
| R249 | V | L4 p.12 | conforme |
| R250 | V | L4 p.12 | conforme |
| R251 | V | L3 p.56 | conforme (données et relation P1+P2−P4−P5=0 vérifiées) |
| R252 | V | L3 p.56 | conforme (énoncés d'exercices comparés un à un) |
| R253 | V | L4 p.3, L4 p.4, L4 p.12 | conforme |
| R254 | V | L3 p.59, L3 p.60 | conforme (indices et chaque étape de la récurrence) |
| R255 | V | L3 p.57, L3 p.59, L3 p.60 | conforme |
| R256 | V | L4 p.4, L4 p.12, L4 p.13 | conforme |
| R258 | V | L3 p.56, L3 p.58, L4 p.5, L4 p.13 | conforme |
| R259 | V | L3 p.56, L4 p.5, L4 p.13 | conforme |
| R260 | V | L3 p.56, L4 p.13 | conforme |
| R261 | V | L3 p.61, L4 p.13 | conforme |
| R263 | V | L3 p.56, L4 p.5 | conforme à L3 p.56 et L4 p.5 ; ATTENTION : la ligne « intersection » de la méthode, venue de L7 p.8 (non relue), est fausse ; erreur de source non corrigée |
| R264 | V | L3 p.56, L4 p.13 | conforme |
| R265 | V | L4 p.13 | conforme |
| R268 | V | L3 p.57 | conforme (système, solution générale et base revérifiés) |
| R272 | V | L3 p.57, L4 p.5, L4 p.13 | conforme |
| R276 | V | L3 p.58, L4 p.5, L4 p.13 | conforme |
| R280 | V | L3 p.58, L3 p.59 | conforme (système et les deux cas t≠4, t=4) |
| R281 | V | L3 p.60 | conforme (énoncés d'exercices comparés un à un) |
| R282 | V | L4 p.5, L4 p.13 | conforme |
| R283 | V | L3 p.66, L4 p.5, L4 p.13 | conforme |
| R284 | V | L4 p.13 | conforme |
| R285 | V | L4 p.5, L4 p.13 | conforme |
| R286 | V | L3 p.66 | conforme |
| R288 | V | L4 p.5, L4 p.13 | conforme |
| R290 | V | L3 p.66 | conforme (relation x1−x2+x3=0 revérifiée) |
| R291 | V | L3 p.60, L3 p.61, L4 p.5, L4 p.14 | conforme |
| R292 | V | L3 p.60, L3 p.61, L4 p.5, L4 p.14 | conforme |
| R293 | V | L3 p.61 | conforme |
| R295 | V | L3 p.60 | conforme |
| R296 | V | L3 p.61 | conforme |
| R298 | V | L3 p.61, L4 p.14 | conforme |
| R299 | V | L3 p.61 | conforme |
| R301 | V | L3 p.61, L3 p.62 | conforme |
| R302 | V | L3 p.61, L4 p.4 | conforme |
| R303 | V | L4 p.4 | conforme |
| R304 | V | L4 p.4 | conforme ; la page relue ne contient qu'une mention (savoir-faire) |
| R306 | V | L4 p.12 | conforme (cas p=n laissé comme dans la source) |
| R307 | V | L4 p.12 | conforme |
| R308 | V | L4 p.15 | conforme |
| R309 | V | L3 p.62, L4 p.5, L4 p.14 | conforme |
| R311 | V | L4 p.5 | conforme ; la page relue ne contient qu'une mention (savoir-faire) |
| R312 | V | L4 p.15 | conforme |
| R316 | V | L3 p.62, L4 p.14 | conforme |
| R317 | V | L3 p.62, L4 p.14 | conforme |
| R318 | V | L3 p.62, L3 p.63, L4 p.5, L4 p.14 | conforme (les deux preuves, indices compris) |
| R319 | V | L3 p.62 | conforme |
| R322 | V | L3 p.62 | conforme |
| R323 | V | L3 p.63 | conforme (énoncés d'exercices comparés un à un) |
| R324 | V | L4 p.5, L4 p.15 | conforme |
| R327 | V | L4 p.15 | conforme |
