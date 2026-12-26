// Les deux espaces du site. « Bibliothèque » : la rangée de livres, que l'on ouvre et que l'on feuillette. « Révisions » :
// les mêmes livres, rangés par matière sur un meuble ; en toucher un ouvre ses révisions (revisions/<cours>/).
// C'est un seul meuble, une étagère par matière : la bibliothèque le montre de près, les révisions en entier. Pour passer
// de l'une à l'autre, seule la vue recule ou s'approche ; aucun livre ne bouge.
//
// Rien à déclarer quand un PDF est ajouté : le meuble suit le catalogue. revisions/cours.json dit seulement quels
// livres ont déjà leurs révisions.

import { clamp } from './anim.js';
import { ROW_SPACING, SHELF_Z } from './shelf.js';
import { sortBooks } from './arrange.js';

const DUREE = 1.25; // secondes, le temps de reculer
const LIVRE = 19.5; // hauteur d'un livre sur l'étagère
const ETAGERES = 3; // au plus à la fois à l'écran
const doux = (t) => t * t * t * (t * (6 * t - 15) + 10);
const nu = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export class Revisions {
  constructor(app) {
    this.app = app;
    this.actif = false;
    this.t = 0; // 0 : bibliothèque, 1 : révisions
    this.recul = 0; // le même, adouci
    this.cours = {};
    this.cadre = null; // la page de révision ouverte
    fetch('revisions/cours.json')
      .then((r) => (r.ok ? r.json() : {}))
      .then((v) => (this.cours = Object.fromEntries(Object.entries(v).map(([k, d]) => [nu(k), d]))))
      .catch(() => {});

    const nav = document.createElement('nav');
    nav.id = 'espaces';
    nav.setAttribute('aria-label', "Changer d'espace");
    nav.innerHTML = '<i aria-hidden="true"></i><button type="button" data-espace="0">Bibliothèque</button><button type="button" data-espace="1">Révisions</button>';
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) this.aller(b.dataset.espace === '1');
    });
    document.body.append(nav);
    this.nav = nav;
    this.rayons = document.createElement('nav');
    this.rayons.id = 'rayons';
    this.rayons.setAttribute('aria-label', 'Autres matières');
    this.rayons.innerHTML = '<button type="button" hidden></button><button type="button" hidden></button>';
    [-1, 1].forEach((d, i) => this.rayons.children[i].addEventListener('click', () => this.app.shelf.stepRow(d)));
    document.body.append(this.rayons);
    this.dire = document.createElement('p');
    this.dire.id = 'espaces-dit';
    this.dire.setAttribute('role', 'status');
    this.dire.hidden = true;
    document.body.append(this.dire);
    this.marquer();
    addEventListener('message', (e) => {
      if (e.origin === location.origin && e.data === 'revisions:fermer') this.fermer();
    });
    addEventListener('popstate', () => this.cadre && !(history.state && history.state.cours) && this.fermer(true));
    addEventListener('keydown', (e) => e.key === 'Escape' && this.cadre && this.fermer());
  }

  marquer() {
    document.body.dataset.espace = this.actif ? 'revisions' : 'bibliotheque';
    for (const b of this.nav.querySelectorAll('button')) b.setAttribute('aria-pressed', String((b.dataset.espace === '1') === this.actif));
  }

  /** Une étagère par matière qui a des livres (et les livres sans matière à la fin). */
  rangement() {
    const { metas, shelves, sort, reverse, marks } = this.app;
    const range = (l) => sortBooks(l, sort, reverse, marks);
    const rows = shelves.map((s) => ({ key: `shelf:${s.id}`, shelfId: null, label: s.name, metas: range(metas.filter((m) => m.shelf === s.id)), sections: null }));
    const libres = metas.filter((m) => !shelves.some((s) => s.id === m.shelf));
    if (libres.length) rows.push({ key: 'libres', label: '', metas: range(libres), sections: null });
    for (const r of rows) r.sections = r.label && r.metas.length ? [{ label: r.label, from: 0, to: r.metas.length }] : null;
    for (const r of rows) r.editableSections = !!r.sections; // (son nom sur la planche)
    const pleines = rows.filter((r) => r.metas.length);
    return { mode: 'case', rows: pleines.length ? pleines : rows.slice(0, 1) };
  }

  aller(oui) {
    const { app } = this;
    if (oui === this.actif || app.reader.isOpen) return;
    this.actif = oui;
    this.dire.hidden = true;
    app.clearPeek();
    app.ui.closePanel();
    // (rangée autrement — par auteur, par titre… — la bibliothèque reprend d'abord ses étagères)
    const e = app.shelf.entries[app.shelf.selected];
    if (app.group !== 'shelves') app.arrange(e && e.meta.id, { animate: true });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.t = this.recul = oui ? 1 : 0;
    this.marquer();
    app.cadrer();
    app.invalidate();
  }

  /** Fait avancer le recul ; vrai tant que ça bouge. */
  update(dt) {
    const but = this.actif ? 1 : 0;
    if (this.t === but) return false;
    this.t = clamp(this.t + Math.sign(but - this.t) * (dt / DUREE), 0, 1);
    this.recul = doux(this.t);
    this.app.cadrer();
    return true;
  }

  /** Où se met la caméra, entre sa place habituelle (`y`, `dist`) et celle d'où l'on voit le meuble. */
  camera(y, dist, tanH, aspect) {
    const sh = this.app.shelf;
    if (!sh) return { y, dist };
    const k = this.recul;
    this.pres = dist; // (la distance de près : la lampe y prend sa place)
    // de près, l'étagère du dessus et celle du dessous sont juste hors de l'écran ; elles y entrent quand on recule
    const pres = Math.max(ROW_SPACING, dist * tanH + 13);
    sh.rowSpacing = pres + (ROW_SPACING - pres) * k;
    if (!k || sh.mode !== 'case') return { y, dist };
    const n = sh.rows.length;
    const vues = Math.min(ETAGERES, Math.max(n, 2));
    const haut = (vues - 1) * ROW_SPACING + LIVRE;
    const large = Math.max(30, ...sh.rows.map((r) => r.entries.reduce((s, e) => s + e.d.T * 0.8 + 0.5, 20)));
    const loin = Math.max(haut / (0.7 * 2 * tanH), Math.min(large, 58) / (0.9 * 2 * tanH * aspect));
    // le milieu du meuble, ou l'étagère choisie s'il est trop haut
    const milieu = n <= ETAGERES ? (n - 1) / 2 : clamp(sh.rowPos, 1, n - 2);
    const yc = (sh.rowPos - milieu) * ROW_SPACING;
    return { y: y + (yc - 0.4 - y) * k, dist: dist + (loin - dist) * k };
  }

  /** Les matières d'à côté, à portée de doigt dans la bibliothèque. */
  voisines() {
    const sh = this.app.shelf;
    [-1, 1].forEach((d, i) => {
      const r = sh && sh.mode === 'case' ? sh.rows[sh.r + d] : null;
      const b = this.rayons.children[i];
      b.hidden = !(r && r.label);
      b.textContent = r ? (d < 0 ? `\u2191 ${r.label}` : `${r.label} \u2193`) : '';
    });
  }

  /** On touche le livre tourné vers nous : ses révisions, si elles existent. */
  ouvrir(meta) {
    const dossier = this.cours[nu(meta.title)];
    if (!dossier) return this.message(`Les révisions de « ${meta.title} » ne sont pas encore prêtes.`);
    this.dire.hidden = true;
    const f = document.createElement('iframe');
    f.id = 'revision';
    f.title = `Révisions : ${meta.title}`;
    f.src = `revisions/${dossier}/`;
    document.body.append(f);
    this.cadre = f;
    history.pushState({ cours: dossier }, '');
    f.addEventListener('load', () => f.classList.add('la'), { once: true });
    document.body.dataset.cours = '1';
  }

  fermer(parRetour = false) {
    const f = this.cadre;
    if (!f) return;
    this.cadre = null;
    delete document.body.dataset.cours;
    f.classList.remove('la');
    setTimeout(() => f.remove(), 360);
    if (!parRetour && history.state && history.state.cours) history.replaceState(null, '');
    this.app.invalidate();
  }

  message(t) {
    this.dire.textContent = t;
    this.dire.hidden = false;
    clearTimeout(this.direT);
    this.direT = setTimeout(() => (this.dire.hidden = true), 5000);
  }
}
