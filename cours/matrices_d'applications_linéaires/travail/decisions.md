| id | parties | notions | décision |
|---|---|---|---|
| C1 | I | R16 | La matrice est perdue dans L15 l28. La reconstruire à partir des images : colonnes de f(1)=3X+1, f(X)=4X^2+X, f(X^2)=5X^2+4X+2 dans (1,X,X^2), soit les lignes (1 0 2), (3 1 4), (0 4 5). |
| C2 | II | R87 | L12 l281-284 est faux : la colonne de P = aX^2+bX+c dans (1,X,X^2) est (c,b,a) et le facteur 1/3 manque. Écrire u^{-1}(aX^2+bX+c) = (1/3)[(a+b-2c)X^2 + (2a-b+2c)X + (-2a+b+c)]. Le reste (M et M^{-1}) est juste. |
| C3 | II | R99 | Supposer n ≥ 2 (pour n=1 la famille est (0)). Inversibilité : J^2 = nJ donne (J-I_n)(J-(n-1)I_n) = (n-1)I_n, donc (J-I_n)^{-1} = (1/(n-1))J - I_n. |
| C4 | IV | R164,R168 | L9 l25 : indices i de 1 à p (il n'y a que p coefficients diagonaux, n ≥ p). Preuve : les p premières lignes forment une matrice triangulaire inversible, donc les colonnes sont libres. Dans L12, la forme réduite avec r pivots non nuls sur la diagonale demande aussi des échanges de colonnes (pour les lignes) ou de lignes (pour les colonnes), qui conservent le rang ; sans échange, on obtient une forme échelonnée et le rang est le nombre de lignes (ou de colonnes) non nulles. |
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D4 | I | R11 | L12 l24 écrit a(e_n) comme dernier vecteur : lire a(e_p), dernier vecteur de la base de E. |
| D5 | I | R44,R46 | L10 prend l'écriture par n expressions linéaires comme définition d'une application linéaire. Ici la définition est celle du chapitre Applications linéaires : présenter l'écriture X ↦ AX comme une caractérisation, démontrée en R46. |
| D6 | I | R37,R38 | Définition par X ↦ AX (L2, L12) ; la définition de L13 et L16 par la matrice dans les bases canoniques devient le théorème R38. |
| D7 | I | R27,R57 | R27 donne la matrice par les images de la base, R57 la retrouve par la trigonométrie. L12 l243 : le second vecteur est l'image de j. |
| D8 | II | R80 | Utiliser R_θ R_φ = R_{θ+φ} (R79). |
| D9 | II | R83 | L10 l474 : la matrice écrite est celle de la composée, pas de f. |
| D10 | II | R102,R103,R104,R105,R108 | Noter E_1 et E_2 les supplémentaires (F et G dans L15), F désigne déjà l'espace d'arrivée. L15 l195 : u(e_j) = 0_E et non 0_F. |
| D11 | II | R106 | L15 l164 : ω est f. Vérifié : A^2 = I_4, Ker(f-Id) = Vect(X^2+1, X^3+X-1) = Vect(X^3+X^2+X, X^2+1), Ker(f+Id) = Vect(X^3+X+1, X^3+X^2). |
| D12 | III | R145 | Début à écrire : AB = I_n ; l'endomorphisme φ : X ↦ XA de M_n(K) est injectif car XA = 0 donne X = XAB = 0 ; en dimension finie il est donc surjectif, d'où C avec CA = I_n, puis C = CAB = B. |
| D13 | II | R107,R108 | Le résultat « si u et v commutent, Ker v et Im v sont stables par u » et le lemme de décomposition des noyaux sont démontrés dans les chapitres précédents : les citer. |
| D14 | III | R127 | L13 l1086 : le dernier vecteur est u(e_p) et non u(e_j). |
| D15 | III | R126 | L16 l1173 : l'isomorphisme va de E dans M_{p,1}(K) (L13 l1066). |
| D16 | IV | R158 | Dans L2 l323, B est dans M_{n,r}(K) ; traiter à part A = 0. Énoncé admis en PTSI : garder la preuve. |
| D17 | IV | R180 | La preuve utilise le rang des lignes (R159), donc la transposition vient avant. |
| D18 | IV | R181 | L2 l300 : (E'_1,...,E'_n) est la base canonique de M_{n,1}(K) et non de M_{n',1}(K). |
| D19 | IV | R182 | L16 l1283 : lire rg(Ã) ≤ rg(A). Noter la taille k et non p. |
| D20 | IV | R177 | La colonne 4X^3 est remplacée par X^3 dans la famille : elle est proportionnelle, le rang ne change pas. |
| D21 | V | R219,R220,R224,R225,R226 | Convention B = Q^{-1}AP avec P dans GL_p(K) et Q dans GL_n(K) (L15), cohérente avec la formule de changement de bases. L16 écrit B = PAQ : même notion, adapter ses preuves. |
| D22 | V | R218 | L16 l1240 prend H = Vect(e_{r+1},...,e_p), qui est Ker u : faux. Le supplémentaire de Ker u est Vect(e_1,...,e_r) (version de L15). |
| D23 | V | R206 | L15 utilise le déterminant pour montrer que la famille est une base : écrire plutôt R_θ R_{-θ} = I_2. |
| D24 | V | R207,R208,R212 | Dans L14, les indices des bases sont abîmés (l905-915) : P est la matrice de passage de l'ancienne à la nouvelle base de E, Q celle de F. Appeler A' la nouvelle matrice. |
| D25 | V | R213 | L15 l237 parle de réduction : garder l'idée de choisir une bonne base, sans définir la diagonalisation. |
| D26 | V | R237,R238 | Les sous-espaces sont supplémentaires dans K^n (L13 et L16 écrivent E). Appeler r la dimension de Ker(s - Id), pas p. |
| D27 | V | R247 | La trace est une forme linéaire sur L(E) (L16 l1049 écrit sur E). |
| D28 | V | R229,R244 | L15 donne rang et trace dans le même énoncé : rang en V.D.1, trace en V.E.1. |
| D29 | II | R76 | Définir en une phrase : bijection linéaire qui respecte le produit et envoie Id_E sur I_n. |
