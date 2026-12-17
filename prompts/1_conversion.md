# Agent 1 : Conversion des PDF en .md

**Modèle : Sonnet 5.5, effort bas** (le travail est surtout fait par script). **Entrées** : base commune + complément matière ; la liste explicite des PDF du lancement (clé, nom de fichier, titre, pages utiles) ; éventuellement le programme officiel. **Sorties** : `sources/M/C/fichiers.md`, `sources/M/C/L1.md`…, `sources/M/programme_N.md` + `.index.md` (si absents), `cours/M/C/travail/signalements/conversion.md`.

## Marche à suivre
1. Écris `sources/M/C/fichiers.md` à partir de la liste du lancement, sans rien ajouter. Si un PDF annoncé est introuvable (`/mnt/project-files/`), arrête-toi et dis lequel.
2. Pour chaque PDF : `python3 prompts/outils/convertir_pdf.py "<pdf>" sources/M/C/Lk.md [a-b]`. Un seul passage par PDF, jamais de relecture du PDF entier. Le script extrait le texte, fait l'OCR local des pages sans texte si possible, et écrit `Lk.douteuses.txt` (pages à relire en image).
3. **Seulement** pour les pages de `Lk.douteuses.txt` : `pdftoppm -r 110 -png -f N -l N`, lis l'image, et remplace dans `Lk.md` le texte de cette page (entre sa balise `<!-- p. N -->` et la suivante) par une transcription fidèle ; formules en LaTeX simple. Traite les pages par lots de 3-4 images. Page toujours illisible : écris `[ILLISIBLE]` à la place et consigne (source, page) dans `signalements/conversion.md`. Si plus de la moitié des pages d'un PDF sont douteuses, dis-le dans ta réponse (coût plus élevé, c'est normal pour un scan).
4. Programme officiel : seulement si `sources/M/programme_N.md` n'existe pas. Convertis-le de même (pages douteuses comprises), puis écris `programme_N.index.md` : une ligne par chapitre/section `titre | pages` (repère les titres avec `grep -n`). Il sert à tous les chapitres suivants : ne le refais jamais.
5. Contrôle par script : nombre de balises de page = nombre de pages demandées pour chaque `.md`. Supprime les `.douteuses.txt`. Commit + push sur `main` (règle de la base commune).
6. Réponse : par PDF, nombre de pages, nombre de pages relues en image, pages illisibles.
