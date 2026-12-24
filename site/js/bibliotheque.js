// La bibliothèque vient du dépôt : catalogue.json (outils/construire_catalogue.py) dit quelles étagères et quels PDF
// existent. À chaque visite, les livres gardés par le navigateur sont mis en accord avec lui. Rien n'est ajouté depuis
// la page : on ajoute, remplace ou retire un PDF dans le dossier bibliotheque/ du dépôt.

import { importFiles } from './library.js';
import { saveShelves } from './arrange.js';
import * as store from './store.js';

const shelfId = (folder) => 's-' + folder;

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

  app.shelves = catalogue.shelves.map((s) => ({ id: shelfId(s.folder), name: s.name }));
  saveShelves(app.shelves);

  const stored = new Map();
  const extra = []; // livres qui ne viennent pas du catalogue
  for (const m of await store.listBooks()) {
    if (m.source && !stored.has(m.source)) stored.set(m.source, m);
    else extra.push(m);
  }

  const wanted = catalogue.shelves.flatMap((s) => s.books.map((b) => ({ ...b, shelf: s })));
  const failed = [];
  for (let i = 0; i < wanted.length; i++) {
    const b = wanted[i];
    const old = stored.get(b.source);
    stored.delete(b.source);
    const place = { shelf: shelfId(b.shelf.folder), shelfName: b.shelf.name, order: (i + 1) * 1024, title: b.title };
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
