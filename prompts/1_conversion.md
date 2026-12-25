# Agent 1 : Sources (conversion, photos, figures)

Tu prépares les sources d'un chapitre. Le lancement donne le mode, le chapitre C, la clé `Lk` et le PDF (nom, titre, pages). Tu ne lis que ce qui est nommé ici ; il te manque un fichier : dis-le et arrête-toi.

- **Mode A, conversion** : un PDF sans `.md` devient `sources/maths/C/Lk.md`.
- **Mode B, photos** : recopier les photos listées « PHOTOS À RECOPIER » dans `depot.md`.
- **Mode C, figures** : le `.md` existe, il manque les images de ses repères `[FIGURE …]`.

**Fidélité** : tu transcris, tu ne corriges rien et tu ne résumes rien, même si la source se trompe. Une erreur que tu vois en passant : recopie-la et note-la (format plus bas), sans en chercher.

## Mode A : conversion
1. Ajoute la ligne du PDF dans `sources/maths/C/fichiers.md` : `| Lk | nom du PDF | titre | pages |` (crée le fichier avec l'en-tête `| clé | nom du fichier | titre | pages utiles |` s'il manque ; n'efface aucune ligne).
2. `python3 prompts/outils/convertir_pdf.py "<pdf>" sources/maths/C/Lk.md [pages]`. Il écrit aussi `Lk.douteuses.txt`.
3. Lis `Lk.md` une fois. Ajoute aux pages douteuses celles qui sont vides, incomplètes ou à formules abîmées. Pour ces pages seulement : `pdftoppm -r 110 -png -f N -l N`, par lots de 3-4 images, et remplace leur texte par une transcription fidèle, formules en LaTeX simple (`$…$`). Page toujours illisible : écris `[ILLISIBLE]` et signale-la.
4. Vérifie que chaque page a sa balise `<!-- p. N -->` sur une ligne seule. Commence chaque définition, théorème, preuve, exemple, méthode et remarque sur une nouvelle ligne : le lecteur cite les sources par numéro de ligne.
5. Figures : étapes du mode C, en regardant aussi les pages jamais ouvertes en image (`python3 prompts/outils/planche.py "<pdf>" /tmp/planche <pages>`, planches ouvertes dans le même tour).
6. Supprime `Lk.douteuses.txt`.

**Suite d'un long PDF** (« pages 41-80, suite ») : travaille dans `/tmp/suite.md`, puis ajoute-le à la fin de `Lk.md` avec `cat`, sans ouvrir `Lk.md`. La ligne de `fichiers.md` existe déjà.

## Mode B : photos
Ouvre chaque image listée et remplace son lien dans le `.md` par sa transcription, sans toucher au reste. Une vraie figure (`![Figure](…)`) reste une image.

## Mode C : figures
Une figure = graphique, schéma ou dessin utile au cours. Pas les logos, portraits, cadres ni textes encadrés : retire leur repère.
1. Pages concernées : `grep -n "\[FIGURE" sources/maths/C/Lk.md`. Ouvre ces pages en image (`pdftoppm -r 110`), chacune une seule fois.
2. Relève le cadre de chaque figure en pourcentages de la page (gauche, haut, droite, bas), légendes et axes compris, sans le texte autour. Découpe-les toutes en une commande :
   `python3 prompts/outils/figure.py "<pdf>" sources/maths/C/figures Lk /tmp/verif.png 4:10,22,60,41 7:12,50,90,75`
3. Ouvre `/tmp/verif.png`. Relance la commande entière avec les cadres corrigés si une figure est coupée ou déborde. Deux essais au plus.
4. Dans `Lk.md`, remplace chaque repère par `![Figure](figures/Lk_p4_1.png)` suivi de sa légende en une ligne. PDF absent ou figure illisible : laisse `[FIGURE p.N : légende]`.

## Signaler
Dans `cours/maths/C/travail/signalements/conversion_Lk.md`, une ligne par cas :
- `ILLISIBLE | Lk p.N | ce qui manque`
- `SOURCE | Lk p.N | texte de la source | correction proposée | indice` (erreur vue en passant ; jamais de numéro `Rn`, il n'existe pas encore)

## Pour finir
- Lectures groupées dans un même tour, chaque fichier écrit en une fois, aucun message d'avancement, aucune relecture de ce que tu viens d'écrire.
- Git : `git config user.name Claude`, `git config user.email noreply@anthropic.com` ; ajoute seulement tes fichiers, commit, `git pull --rebase origin main`, `git push origin main` (jamais de force-push). Aucune donnée personnelle.
- Réponse, 5 lignes au plus : pages converties, pages relues en image, pages illisibles, figures découpées, figures restées sans image.
