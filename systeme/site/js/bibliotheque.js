// La bibliothèque vient du dépôt : catalogue.json (outils/construire_catalogue.py) dit quelles étagères et quels PDF
// existent. À chaque visite, les livres gardés par le navigateur sont mis en accord avec lui. Rien n'est ajouté depuis
// la page : on ajoute, remplace ou retire un PDF dans le dossier bibliotheque/ du dépôt.

import { importFiles } from './library.js';
import { saveShelves } from './arrange.js';
import * as store from './store.js';

const shelfId = (folder) => 's-' + folder;

// ------------------------------------------------------------------ l'écran de chargement
const TEINTES = ['#3b332c', '#b9804a', '#6e2630', '#98a07e', '#5b7f91', '#2f5a43', '#7a5a46'];
const debut = performance.now();

/** Autant de livres que de cours (quatorze au plus) ; `part` (0 … 1) d'entre eux sont arrivés. */
function etagere(total, part) {
  const rayon = document.querySelector('#chargement .rayon');
  if (!rayon) return;
  const n = Math.min(14, Math.max(7, total));
  while (rayon.children.length < n) {
    const i = rayon.children.length;
    const livre = document.createElement('span');
    livre.style.background = TEINTES[i % TEINTES.length];
    livre.style.height = `${[94, 86, 100, 82, 92, 88, 84][i % 7]}%`;
    rayon.append(livre);
  }
  [...rayon.children].forEach((livre, i) => livre.classList.toggle('la', i < Math.round(part * n)));
}

export function finChargement() {
  const ecran = document.getElementById('chargement');
  if (!ecran) return;
  etagere(ecran.querySelectorAll('.rayon span').length, 1);
  // (assez longtemps pour se lire, même quand tout est déjà là)
  setTimeout(() => {
    ecran.classList.add('fini');
    setTimeout(() => ecran.remove(), 900);
  }, Math.max(500, 1600 - (performance.now() - debut)));
}

/** Ce que le lecteur a fait d'un livre, gardé quand le cours est recompilé. */
async function carryOver(old, meta) {
  meta.openedAt = old.openedAt || 0;
  meta.spread = Math.min(old.spread || 0, meta.pages);
  meta.bookmarks = (old.bookmarks || []).filter((b) => (b.page || 0) <= meta.pages);
  if (old.paper) meta.paper = old.paper;
  meta.look = old.look;
  for (const [page, strokes] of await store.getMarks(old.id)) if (page <= meta.pages) await store.putMarks(meta.id, page, strokes);
}

export async function syncCatalogue(app) {
  let catalogue;
  try {
    const res = await fetch('catalogue.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    catalogue = await res.json();
  } catch (err) {
    console.warn('catalogue', err);
    app.ui.toast('The library list could not be loaded', 6000);
    return;
  }

  if (catalogue.title) document.title = document.getElementById('sig-titre').textContent = catalogue.title;
  document.getElementById('sig-auteur').textContent = catalogue.author || '';
  const auteur = document.getElementById('ch-auteur');
  if (auteur && catalogue.author) auteur.textContent = catalogue.author;

  app.shelves = catalogue.shelves.map((s) => ({ id: shelfId(s.folder), name: s.name }));
  saveShelves(app.shelves);

  const stored = new Map();
  const extra = []; // livres qui ne viennent pas du catalogue
  for (const m of await store.listBooks()) {
    if (m.source && !stored.has(m.source)) stored.set(m.source, m);
    else extra.push(m);
  }

  const wanted = catalogue.shelves.flatMap((s) => s.books.map((b) => ({ ...b, shelf: s })));
  // un PDF rangé dans un autre dossier reste le même livre : on le reconnaît à son contenu
  const sources = new Set(wanted.map((b) => b.source));
  for (const b of wanted) {
    if (stored.has(b.source)) continue;
    const moved = [...stored.values()].find((m) => m.hash === b.hash && !sources.has(m.source));
    if (!moved) continue;
    stored.delete(moved.source);
    stored.set(b.source, moved);
  }
  const failed = [];
  etagere(wanted.length, 0);
  for (let i = 0; i < wanted.length; i++) {
    const b = wanted[i];
    const old = stored.get(b.source);
    stored.delete(b.source);
    etagere(wanted.length, i / wanted.length);
    const place = { shelf: shelfId(b.shelf.folder), shelfName: b.shelf.name, order: (i + 1) * 1024, title: b.title, url: b.url, source: b.source };
    if (old && old.hash === b.hash) {
      if (Object.entries(place).some(([k, v]) => old[k] !== v)) await store.putBook(Object.assign(old, place));
      continue;
    }
    app.ui.toast(b.title, 60000, (i + 0.5) / wanted.length);
    try {
      const res = await fetch(b.url);
      if (!res.ok) throw new Error(res.status);
      const file = new File([await res.blob()], b.source.split('/').pop(), { type: 'application/pdf' });
      const { added } = await importFiles([file], [], null, { shelf: place.shelf, shelfName: place.shelfName, order: place.order });
      if (!added.length) throw new Error('import');
      const meta = Object.assign(added[0], place, { source: b.source, hash: b.hash });
      if (old) await carryOver(old, meta);
      await store.putBook(meta);
      if (old) await store.deleteBook(old.id);
    } catch (err) {
      console.error('catalogue', b.source, err);
      failed.push(b.title);
    }
  }
  for (const m of [...stored.values(), ...extra]) await store.deleteBook(m.id);

  if (failed.length) app.ui.toast(`Could not load ${failed.join(', ')}`, 9000);
  else app.ui.hideToast();
  if (app.reader.isOpen) app.libraryDirty = true;
  else await app.loadLibrary();
}
