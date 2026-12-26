// Les matières : un dossier de bibliotheque/ du même nom (sans son numéro) reçoit une couleur, le mince ruban au pied de
// la tranche, et un emblème, stampé au-dessus (stamping.js) et montré à côté du nom en haut de l'écran (ui.js).
// Les emblèmes sont faits de pleins et de déliés, de boules et de losanges, comme les autres fers. Un dossier qui n'est
// pas ici garde l'ornement habituel, sans ruban.

const TAU = Math.PI * 2;
const dot = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
const courbe = (p, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 1 - t; return [0, 1].map((k) => s * s * s * p[0][k] + 3 * s * s * t * p[1][k] + 3 * s * t * t * p[2][k] + t * t * t * p[3][k]); });
function trait(x, pts, w) {
  const n = pts.length - 1, L = [], R = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = w(i / n) / 2; L.push([p[0] - ((b[1] - a[1]) / l) * k, p[1] + ((b[0] - a[0]) / l) * k]); R.push([p[0] + ((b[1] - a[1]) / l) * k, p[1] - ((b[0] - a[0]) / l) * k]); });
  x.beginPath(); [...L, ...R.reverse()].forEach((p) => x.lineTo(...p)); x.closePath(); x.fill();
}
const plein = (min, max) => (t) => min + (max - min) * Math.pow(Math.sin(Math.PI * t), 1.4);
const losange = (x, a, b, r) => { x.beginPath(); for (const [u, v] of [[0, -r], [r, 0], [0, r], [-r, 0]]) x.lineTo(a + u, b + v); x.closePath(); x.fill(); };

// chaque emblème tient dans un cercle de rayon 1
const MATIERES = {
  // l'inconnue x, aux bouts bouclés
  'Algèbre': { couleur: '#c62f35', dessin(x) {
    trait(x, courbe([[-0.88, -0.42], [-0.3, -1.35], [0.3, 1.35], [0.88, 0.42]]), plein(0.1, 0.34));
    trait(x, courbe([[0.84, -0.46], [0.3, -1.1], [-0.3, 1.1], [-0.84, 0.46]]), plein(0.1, 0.13));
    for (const [a, b] of [[-0.8, -0.4], [0.8, 0.4], [0.76, -0.44], [-0.76, 0.44]]) dot(x, a, b, 0.155);
  } },
  // le produit scalaire < . | . >
  'Algèbre bilinéaire et espaces euclidiens': { couleur: '#2f86d6', dessin(x) {
    x.lineJoin = 'miter'; x.lineWidth = 0.15;
    for (const m of [-1, 1]) { x.beginPath(); x.moveTo(m * 0.6, -0.86); x.lineTo(m * 1.0, 0); x.lineTo(m * 0.6, 0.86); x.stroke(); losange(x, m * 0.4, 0, 0.23); }
    trait(x, [[0, -0.86], [0, -0.4], [0, 0], [0, 0.4], [0, 0.86]], plein(0.07, 0.15));
  } },
  // deux ensembles et leur intersection
  'Notions de base': { couleur: '#dd5f93', dessin(x) {
    x.lineWidth = 0.13; for (const m of [-1, 1]) { x.beginPath(); x.arc(m * 0.36, 0, 0.62, 0, TAU); x.stroke(); }
    losange(x, 0, 0, 0.2);
  } },
  // l'intégrale
  'Analyse': { couleur: '#2fa866', dessin(x) {
    x.scale(0.88, 0.88);
    trait(x, courbe([[0.56, -0.86], [0.1, -1.6], [0.02, -0.5], [0, 0]]).concat(courbe([[0, 0], [-0.02, 0.5], [-0.1, 1.6], [-0.56, 0.86]]).slice(1)), plein(0.1, 0.32));
    dot(x, 0.5, -0.82, 0.17); dot(x, -0.5, 0.82, 0.17);
    losange(x, 0.55, 0, 0.13); losange(x, -0.55, 0, 0.13);
  } },
  // un triangle et son cercle circonscrit
  'Géométrie et courbes': { couleur: '#f0a21c', dessin(x) {
    x.lineWidth = 0.09; x.beginPath(); x.arc(0, 0, 0.95, 0, TAU); x.stroke();
    x.lineJoin = 'miter'; x.lineWidth = 0.13; x.beginPath(); for (const a of [-0.25, 1 / 12, 5 / 12]) x.lineTo(0.86 * Math.cos(a * TAU), 0.86 * Math.sin(a * TAU)); x.closePath(); x.stroke();
    for (const a of [-0.25, 1 / 12, 5 / 12]) dot(x, 0.93 * Math.cos(a * TAU), 0.93 * Math.sin(a * TAU), 0.15);
  } },
  // un dé
  'Probabilités': { couleur: '#9a55cf', dessin(x) {
    x.lineWidth = 0.14; x.beginPath(); x.moveTo(0, -0.83); for (const [a, b, c, d] of [[1, -1, 1, 0], [1, 1, 0, 1], [-1, 1, -1, 0], [-1, -1, 0, -1]]) x.arcTo(a * 0.83, b * 0.83, c * 0.83, d * 0.83, 0.3); x.closePath(); x.stroke();
    for (const [a, b] of [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) dot(x, a * 0.4, b * 0.4, 0.165);
  } },
  // une étoile : ce qui vient d'arriver
  'Nouveaux cours': { couleur: '#e8e0cc', dessin(x) {
    x.beginPath(); x.moveTo(0, -1.05);
    for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4, p = (u, v) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)]; x.bezierCurveTo(...p(0.1, -0.32), ...p(0.32, -0.1), ...p(1.05, 0)); }
    x.fill();
    for (const u of [-1, 1]) for (const v of [-1, 1]) dot(x, u * 0.56, v * 0.56, 0.1);
  } },
};

const cle = (nom) => String(nom || '').normalize('NFC').trim().toLowerCase();
const PAR_NOM = new Map(Object.entries(MATIERES).map(([nom, m]) => [cle(nom), m]));

/** La matière qui porte ce nom d'étagère : { couleur, dessin(x) }, ou null. */
export const matiereDe = (nom) => PAR_NOM.get(cle(nom)) || null;

/** Son emblème, dans sa couleur, en adresse d'image. */
export function emblemeUrl(m, px = 96) {
  if (m.url) return m.url;
  const c = document.createElement('canvas');
  c.width = c.height = px;
  const x = c.getContext('2d');
  x.translate(px / 2, px / 2);
  x.scale(px / 2.3, px / 2.3);
  x.fillStyle = x.strokeStyle = m.couleur;
  m.dessin(x);
  return (m.url = c.toDataURL());
}
