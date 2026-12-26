// La boîte des révisions : un coffret de toile noire, au tout début de la rangée, avant le premier livre. On la touche :
// elle vient vers nous, son couvercle s'ouvre, les fiches se soulèvent, et l'une d'elles s'envole et devient la page
// « Révisions » (la liste des cours). Un cours choisi ouvre ses révisions (revisions/<cours>/).
//
// Rien à déclarer quand un PDF est ajouté : la liste suit la bibliothèque. revisions/cours.json dit seulement quels
// cours ont déjà leurs révisions.

import * as THREE from 'three';
import { clamp, lerp, seg, smoothstep, easeInOutCubic, easeOutCubic, easeInOutSine } from './anim.js';
import { makeSkin } from './binding.js';
import { boiteArt } from './stamping.js';
import { matiereDe } from './matieres.js';
import { SHELF_SCALE } from './book3d.js';
import { BASE_Y } from './shelf.js';
import { VERSION } from './version.js';

// en centimètres, comme les livres
const L = 18; // largeur
const P = 11.5; // profondeur
const HB = 9.4; // le corps
const HC = 3.7; // le couvercle
const E = 0.42; // l'épaisseur du carton
const FICHE = [L - 2 * E - 0.9, 9.9];
const NOMBRE = 11;
const OUVRIR = 2.15; // secondes, de la main posée sur la boîte à la page
const FERMER = 1.35;
const LOOK = { cloth: '#0f0f11', accent: '#f3f5ff', ink: '#f3f5ff', material: 'cloth' };
const PAPIER = '#ffffff';
const S = SHELF_SCALE * 0.76; // un coffret plus petit que les livres
const nu = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const ressort = (t) => 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 1.35); // dépasse à peine, puis se pose

/** Un pavé aux arêtes adoucies ; chaque face garde ses propres coordonnées 0 … 1. */
function pave(w, h, d, r = 0.14) {
  const n = 5;
  const g = new THREE.BoxGeometry(w, h, d, n, n, n);
  const p = g.attributes.position;
  const N = g.attributes.normal;
  const uv = g.attributes.uv;
  const dim = [w, h, d];
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  // les rangs près des bords servent à l'arrondi, les autres laissent la face plate
  const pas = [0, 0.3, 1];
  const place = (x, m) => {
    const k = Math.round((x / m + 0.5) * n);
    const e = Math.min(k, n - k);
    const s = k * 2 < n ? -1 : 1;
    return s * (m / 2 - r * pas[e]);
  };
  for (let i = 0; i < p.count; i++) {
    v.set(...[p.getX(i), p.getY(i), p.getZ(i)].map((x, k) => place(x, dim[k])));
    const f = [Math.abs(N.getX(i)), Math.abs(N.getY(i)), Math.abs(N.getZ(i))].indexOf(1);
    const [a, b] = f === 0 ? [(-Math.sign(N.getX(i)) * v.z) / d, v.y / h] : f === 1 ? [v.x / w, (-Math.sign(N.getY(i)) * v.z) / d] : [(Math.sign(N.getZ(i)) * v.x) / w, v.y / h];
    uv.setXY(i, a + 0.5, b + 0.5);
    c.set(clamp(v.x, -w / 2 + r, w / 2 - r), clamp(v.y, -h / 2 + r, h / 2 - r), clamp(v.z, -d / 2 + r, d / 2 - r));
    v.sub(c);
    if (v.lengthSq() > 1e-9) v.normalize();
    N.setXYZ(i, v.x, v.y, v.z);
    v.multiplyScalar(r).add(c);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

function toile(w, h, dessin) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  dessin(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Le mot à mot d'un texte, ligne par ligne comme le navigateur l'a coupé : [{ texte, x, haut }]. */
function lignes(noeud) {
  const out = [];
  const r = document.createRange();
  for (const m of noeud.data.matchAll(/\S+\s*/g)) {
    r.setStart(noeud, m.index);
    r.setEnd(noeud, m.index + m[0].trimEnd().length);
    const b = r.getBoundingClientRect();
    const l = out[out.length - 1];
    if (l && Math.abs(l.haut - b.top) < 3) l.texte += m[0];
    else out.push({ texte: m[0], x: b.left, haut: b.top });
  }
  return out;
}

/** Dessine la page telle qu'elle est à l'écran : c'est elle que porte la fiche qui s'envole. */
function peindre(page, x, w, h, k) {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = PAPIER;
  x.fillRect(0, 0, w * k, h * k);
  x.scale(k, k);
  x.textBaseline = 'alphabetic';
  for (const el of page.querySelectorAll('h1, h2, button, small, .fr-cours > span')) {
    const b = el.getBoundingClientRect();
    if (b.bottom < 0 || b.top > h) continue;
    const c = getComputedStyle(el);
    const bord = parseFloat(c.borderTopWidth);
    if (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || bord) {
      x.beginPath();
      x.roundRect(b.left + bord / 2, b.top + bord / 2, b.width - bord, b.height - bord, Math.min(b.height / 2, parseFloat(c.borderTopLeftRadius) || 0));
      x.fillStyle = c.backgroundColor;
      x.fill();
      if (bord) {
        x.lineWidth = bord;
        x.strokeStyle = c.borderTopColor;
        x.stroke();
      }
    }
    if (el.tagName === 'H2') {
      x.fillStyle = c.getPropertyValue('--teinte') || '#b9b4b0';
      x.beginPath();
      x.roundRect(b.left, b.top + b.height / 2 - 4, 22, 9, 2);
      x.fill();
    }
    x.font = `${c.fontStyle} ${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
    x.fillStyle = c.color;
    for (const n of el.childNodes)
      if (n.nodeType === 3)
        for (const l of lignes(n)) x.fillText(l.texte.trimEnd(), l.x, l.haut + x.measureText('x').fontBoundingBoxAscent);
  }
}

export class Boite {
  constructor(app) {
    this.app = app;
    this.largeur = L * S;
    this.t = 0; // l'ouverture : 0 fermée … 1 la page est là
    this.but = 0;
    this.survol = 0; // la boîte est devant nous
    this.demande = false;
    this.ombre = null;
    this.page = null;
    this.cadre = null;
    this.cours = {};
    fetch(`revisions/cours.json?v=${VERSION}`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((v) => (this.cours = Object.fromEntries(Object.entries(v).map(([k, d]) => [nu(k), d]))))
      .catch(() => {});
    this.reduit = matchMedia('(prefers-reduced-motion: reduce)');
    this.construire();
    this.interface();
  }

  // ------------------------------------------------------------------ le modèle
  construire() {
    const { app } = this;
    const an = app.maxAniso;
    const g = (this.group = new THREE.Group());
    g.name = 'boite';
    g.scale.setScalar(S);
    app.scene.add(g);
    this.corps = new THREE.Group(); // tourne autour de son pied
    g.add(this.corps);

    const peau = (part, w, h) => makeSkin({ binding: 'cloth', face: [w, h], map: boiteArt(part, LOOK, w, h, an), stamped: true, wear: true });
    const nue = (w, h) => makeSkin({ binding: 'cloth', color: LOOK.cloth, face: [w, h] });
    const pose = (geo, mat, x, y, z, dans = this.corps) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.userData.boite = true;
      dans.add(m);
      return m;
    };
    const cote = [peau('cote', P, HB), peau('cote', P, HB)];
    // ordre des faces d'un pavé : +x −x +y −y +z −z
    const bord = nue(L, 2);
    const papier = (sombre) =>
      makeSkin({
        rough: 0.95,
        gloss: 0.2,
        map: toile(64, 256, (x, w, h) => {
          const k = x.createLinearGradient(0, 0, 0, h);
          k.addColorStop(0, sombre ? '#8e8e92' : '#d9d9dc');
          k.addColorStop(1, '#3b3b40');
          x.fillStyle = k;
          x.fillRect(0, 0, w, h);
        }),
      });
    const dedans = papier(false);
    pose(pave(L, HB, E), [bord, bord, bord, bord, peau('devant', L, HB), dedans], 0, HB / 2, P / 2 - E / 2);
    pose(pave(L, HB, E), [bord, bord, bord, bord, dedans, nue(L, HB)], 0, HB / 2, -P / 2 + E / 2);
    pose(pave(E, HB, P), [cote[0], dedans, bord, bord, bord, bord], L / 2 - E / 2, HB / 2, 0);
    pose(pave(E, HB, P), [dedans, cote[1], bord, bord, bord, bord], -L / 2 + E / 2, HB / 2, 0);
    pose(pave(L - 0.1, E, P - 0.1), papier(true), 0, E / 2, 0);

    // le couvercle, sur sa charnière
    const c = (this.couvercle = new THREE.Group());
    c.position.set(0, HB + 0.04, -P / 2 + 0.1);
    this.corps.add(c);
    const z0 = P / 2 - 0.1;
    const f = 0.12; // il déborde un peu
    pose(pave(L + f, HC, E), [bord, bord, bord, bord, peau('couvercle', L, HC), dedans], 0, HC / 2, z0 + P / 2 - E / 2 + f / 2, c);
    pose(pave(L + f, HC, E), [bord, bord, bord, bord, dedans, nue(L, HC)], 0, HC / 2, z0 - P / 2 + E / 2, c);
    pose(pave(E, HC, P + f), [peau('couvercle', P, HC), dedans, bord, bord, bord, bord], L / 2 - E / 2 + f / 2, HC / 2, z0, c);
    pose(pave(E, HC, P + f), [dedans, peau('couvercle', P, HC), bord, bord, bord, bord], -L / 2 + E / 2 - f / 2, HC / 2, z0, c);
    pose(pave(L + f, E, P + f), [bord, bord, peau('dessus', L, P), papier(false), bord, bord], 0, HC - E / 2, z0, c);

    // le porte-étiquette et le fermoir
    const metal = makeSkin({ color: 0xe6eaf2, rough: 0.36, gloss: 1, metal: 0.4 });
    const [ew, eh] = [7.4, 2.1];
    const devant = P / 2 + 0.02;
    for (const s of [-1, 1]) {
      pose(pave(ew + 0.34, 0.17, 0.2, 0.06), metal, 0, HB / 2 + (s * eh) / 2, devant + 0.05);
      pose(pave(0.17, eh + 0.17, 0.2, 0.06), metal, (s * ew) / 2, HB / 2, devant + 0.05);
    }
    this.fermoir = pose(pave(1.5, 1.25, 0.2, 0.09), metal, 0, 0.2, z0 + P / 2 + f / 2 + 0.09, c);
    pose(new THREE.SphereGeometry(0.2, 18, 12), metal, 0, -0.08, z0 + P / 2 + f / 2 + 0.22, c);
    this.etiquette = makeSkin({ rough: 0.9, gloss: 0.25 });
    const et = pose(new THREE.PlaneGeometry(ew, eh), this.etiquette, 0, HB / 2, devant + 0.02);
    et.renderOrder = 1;
    this.ecrire();

    // les fiches et leurs onglets, aux couleurs des matières
    const [fw, fh] = FICHE;
    const mf = makeSkin({ color: 0xffffff, rough: 0.92, gloss: 0.2 });
    // l'image de la page, peinte au moment d'ouvrir ; la première fiche en montre le haut
    this.image = toile(8, 8, () => {});
    this.apercu = toile(1024, Math.round((1024 * fh) / fw), (x, w, h) => {
      x.fillStyle = PAPIER;
      x.fillRect(0, 0, w, h);
    });
    const premiere = makeSkin({ map: this.apercu, rough: 0.92, gloss: 0.2 });
    const tranche = makeSkin({ color: 0xdedede, rough: 0.95, gloss: 0.1 });
    const teintes = ['#c62f35', '#2f86d6', '#dd9a2f', '#2fa866', '#9a55cf'].map((h) => makeSkin({ color: h, rough: 0.8, gloss: 0.3 }));
    this.fiches = [];
    for (let i = 0; i < NOMBRE; i++) {
      const k = new THREE.Group();
      const m = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.09), [tranche, tranche, tranche, tranche, i ? mf : premiere, mf]);
      m.position.y = fh / 2;
      m.userData.boite = true;
      k.add(m);
      if (i % 2) {
        const o = new THREE.Mesh(pave(3, 0.9, 0.11, 0.05), teintes[((i - 1) / 2) % teintes.length]);
        o.position.set(-fw / 2 + 2 + (((i - 1) / 2) % 4) * 4, fh + 0.32, 0);
        o.userData.boite = true;
        k.add(o);
      }
      // de l'avant (i = 0) vers le fond, à peine de travers
      k.position.set(Math.sin(i * 7.3) * 0.12, E, P / 2 - E - 0.75 - i * 0.8);
      k.rotation.z = Math.sin(i * 3.1) * 0.012;
      k.userData = { y: E, z: k.position.z, x: k.position.x, rz: k.rotation.z };
      this.corps.add(k);
      this.fiches.push(k);
    }
    // celle qui s'envole
    // (passée devant la bougie, elle serait dans le noir : elle garde sa propre clarté, de la flamme à la page)
    const clair = (this.clair = new THREE.MeshBasicMaterial({ map: this.image, toneMapped: false }));
    const bord1 = (this.clairBord = new THREE.MeshBasicMaterial({ toneMapped: false }));
    this.volante = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.09), [bord1, bord1, bord1, bord1, clair, clair]);
    this.volante.renderOrder = 5;
    this.volante.visible = false;
    app.scene.add(this.volante);
    this.fermee();
  }

  async ecrire() {
    await document.fonts.load('400 40px "Folio Caps"').catch(() => {});
    this.etiquette.uniforms.art.value = toile(860, 244, (x, w, h) => {
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, w, h);
      x.fillStyle = '#1d1b1a';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '400 112px "Folio Caps", "Folio Serif", serif';
      if ('letterSpacing' in x) x.letterSpacing = '9px';
      x.fillText('RÉVISIONS', w / 2 + 4, h / 2 + 6);
    });
    this.app.invalidate();
  }

  pickables() {
    return this.group.visible ? this.corps.children.concat(this.couvercle.children).filter((m) => m.isMesh) : [];
  }

  /** La rangée dit où est la boîte (shelf.js). */
  poser(x, z) {
    this.x = x;
    this.z = z - (P / 2) * S;
    this.group.visible = Math.abs(x) < 70;
    this.placer();
  }

  fermee() {
    this.t = 0;
    this.placer();
  }

  /** Toute l'animation, à l'instant t. */
  placer() {
    const { group, corps, couvercle, t } = this;
    if (this.x === undefined) return;
    // 1. elle quitte la rangée, vient vers nous et se penche ; elle s'efface un peu quand la fiche arrive
    const vient = seg(t, 0, 0.34, easeInOutCubic);
    const part = seg(t, 0.62, 0.38, easeInOutSine);
    group.position.set(this.x, BASE_Y + 1.1 * vient - 4.5 * part, this.z + (this.app.width < this.app.height ? 13 : 7.5) * vient);
    corps.rotation.x = 0.5 * vient;
    // 2. le couvercle bascule en arrière
    const o = seg(t, 0.17, 0.33);
    couvercle.rotation.x = -1.92 * (o > 0 ? ressort(o) : 0);
    // 3. les fiches se soulèvent l'une après l'autre, en éventail
    this.fiches.forEach((k, i) => {
      const u = seg(t, 0.34 + i * 0.013, 0.24, easeOutCubic);
      const d = k.userData;
      const vague = Math.sin(Math.min(1, u) * Math.PI) * 0.8;
      k.position.set(d.x, d.y + u * (1.5 + 0.12 * i) + vague, d.z);
      k.rotation.x = -u * (0.05 + 0.02 * i);
      k.rotation.z = d.rz;
    });
    // 4. la première s'envole, se retourne et vient remplir l'écran
    const vol = seg(t, 0.52, 0.48);
    this.fiches[0].visible = vol <= 0;
    this.volante.visible = vol > 0 && !this.pagePleine;
    if (vol > 0) this.voler(vol);
    // l'ombre de la boîte sur le sol
    const w = (L * S) / 2;
    const p = (P * S) / 2;
    const { x, z } = group.position;
    this.ombre = group.visible ? { x, z, yaw: 0, w, t: p, y0: group.position.y, y1: group.position.y + (HB + HC * (1 - o)) * S, front: z + p, color: (this.teinte ||= new THREE.Color(LOOK.cloth).multiplyScalar(0.85)), c: [x - w, z - p, x + w, z - p, x + w, z + p, x - w, z + p] } : null;
  }

  voler(v) {
    const { app, volante } = this;
    const de = (this._de ||= { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() });
    const k = this.fiches[0];
    this.group.updateMatrixWorld(true);
    k.children[0].matrixWorld.decompose(de.p, de.q, de.s);
    const cam = app.camera;
    // tout près de l'œil, aux proportions de l'écran et un peu plus grande que lui
    const loin = 16;
    const haut = 2 * Math.tan((cam.fov * Math.PI) / 360) * loin;
    const large = haut * (app.width / app.height);
    const monte = easeOutCubic(clamp(v / 0.42, 0, 1));
    const avance = smoothstep(0.16, 1, v);
    const b = app.cameraBase;
    const y0 = de.p.y + 9.5 * S * monte; // d'abord elle sort de la boîte
    volante.position.set(lerp(de.p.x, b.x, avance) + Math.sin(avance * Math.PI) * 3, lerp(y0, b.y, avance), lerp(de.p.z + 2 * monte, b.z - loin - 0.045 * S, avance));
    const e = (this._e ||= new THREE.Euler());
    const q = (this._q ||= new THREE.Quaternion());
    q.setFromEuler(e.set(-0.16 * Math.sin(avance * Math.PI), Math.PI * easeInOutCubic(clamp((v - 0.12) / 0.74, 0, 1)), 0.1 * Math.sin(avance * Math.PI)));
    volante.quaternion.copy(de.q).slerp(q.clone(), clamp(v * 5, 0, 1));
    const g = Math.pow(avance, 1.5);
    const nuit = app.lighting && app.lighting.candleLit && !app.deJour ? 1 : 0;
    this.clair.color.setRGB(1, 1, 1).lerp((this._f ||= new THREE.Color(0.76, 0.55, 0.34)), nuit * (1 - smoothstep(0.1, 0.8, avance)));
    this.clairBord.color.copy(this.clair.color).multiplyScalar(0.8);
    volante.scale.set(lerp(S, large / FICHE[0], g), lerp(S, haut / FICHE[1], g), S);
    // l'image garde ses proportions : une fiche moins haute que l'écran n'en montre que le haut
    const montre = (app.width / app.height) * ((volante.scale.y * FICHE[1]) / (volante.scale.x * FICHE[0]));
    this.image.repeat.set(1, montre);
    this.image.offset.set(0, 1 - montre);
  }

  /** Vrai tant que ça bouge. */
  update(dt) {
    const { shelf } = this.app;
    const devant = shelf.premier < 0 && shelf.pTarget < -0.5 ? 1 : 0;
    if (devant !== this.survol) {
      this.survol = devant;
      this.app.ui.setShelfName(devant ? '' : (shelf.entries[shelf.selected] || { meta: {} }).meta.shelfName);
      if (this.app.theme === 'color') this.app.setTheme(devant ? LOOK : (shelf.entries[shelf.selected] || {}).look);
      this.app.invalidate();
    }
    this.fleches();
    document.body.toggleAttribute('data-boite', this.but > 0 || this.t > 0.45);
    if (this.demande && Math.abs(shelf.p + 1) < 0.06) {
      this.demande = false;
      this.preparer();
      this.but = 1;
    }
    if (this.t === this.but) return this.demande;
    const avant = this.t;
    this.t = this.reduit.matches ? this.but : clamp(avant + Math.sign(this.but - avant) * (dt / (this.but ? OUVRIR : FERMER)), 0, 1);
    this.placer();
    if (this.t === 1 && this.but === 1) this.montrer();
    return true;
  }

  // ------------------------------------------------------------------ autour de la rangée
  interface() {
    const el = (html) => {
      const d = document.createElement('div');
      d.innerHTML = html;
      return document.body.appendChild(d.firstElementChild);
    };
    const chevron = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    this.gauche = el(`<button type="button" class="fleche" id="fleche-g" aria-label="Précédent" hidden>${chevron('M14.6 5.5 8 12l6.6 6.5')}</button>`);
    this.droite = el(`<button type="button" class="fleche" id="fleche-d" aria-label="Suivant" hidden>${chevron('M9.4 5.5 16 12l-6.6 6.5')}</button>`);
    this.gauche.addEventListener('click', () => this.app.shelf.step(-1));
    this.droite.addEventListener('click', () => this.app.shelf.step(1));
    const b = document.getElementById('rev-btn');
    if (b) b.addEventListener('click', () => this.aller());
    addEventListener('keydown', (e) => {
      if (this.cadre || !this.page) return;
      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.refermer();
        return;
      }
      const l = [...this.page.querySelectorAll('button')].filter((b) => !b.disabled && b.offsetParent);
      const i = l.indexOf(document.activeElement);
      const pas = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (pas) {
        // la liste des cours se parcourt aux flèches, en commençant par le premier cours prêt
        e.preventDefault();
        (i < 0 ? this.page.querySelector('button.fr-cours') : l[(i + pas + l.length) % l.length])?.focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        (l[i] || this.page.querySelector('button.fr-cours'))?.click();
      }
      // (la bibliothèque, derrière, ne doit rien attraper)
      if (e.key !== 'Tab') e.stopImmediatePropagation();
    }, true);
    addEventListener('message', (e) => e.origin === location.origin && e.data === 'revisions:fermer' && this.fermerCours());
    addEventListener('popstate', () => {
      const n = (history.state && history.state.revisions) || 0;
      if (this.cadre && n < 2) this.fermerCours(true);
      if (this.page && n < 1) this.refermer(true);
    });
  }

  fleches() {
    const { shelf, reader } = this.app;
    const non = reader.isOpen || !!this.page || this.but > 0 || this.t > 0 || !shelf.entries.length;
    const i = Math.round(shelf.pTarget);
    const g = non || i <= shelf.premier;
    const d = non || i >= shelf.entries.length - 1;
    if (this.gauche.hidden !== g) this.gauche.hidden = g;
    if (this.droite.hidden !== d) this.droite.hidden = d;
  }

  /** On touche la boîte : elle vient devant nous, puis elle s'ouvre. */
  aller() {
    const { app } = this;
    if (app.reader.isOpen || this.page || this.but || !app.shelf.entries.length || app.shelf.mode !== 'row') return;
    app.clearPeek();
    app.ui.closePanel();
    app.shelf.select(-1);
    this.demande = true;
    app.invalidate();
  }

  // ------------------------------------------------------------------ la page
  /** La page, déjà écrite mais encore cachée, et son image sur la fiche. */
  preparer() {
    const { app } = this;
    if (this.prete) this.prete.remove();
    const p = document.createElement('section');
    p.id = 'fiche-revisions';
    p.className = 'prete';
    p.tabIndex = -1;
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-labelledby', 'fr-titre');
    p.innerHTML = '<div><header><h1 id="fr-titre">Révisions</h1><button type="button" id="fr-fermer">Refermer la boîte</button></header><div id="fr-liste"></div></div>';
    const liste = p.querySelector('#fr-liste');
    for (const s of app.shelves) {
      const cours = app.shelf.entries.map((e) => e.meta).filter((m) => m.shelf === s.id && this.cours[nu(m.title)]); // seulement ceux qui sont prêts
      if (!cours.length) continue;
      const h = document.createElement('h2');
      h.textContent = s.name;
      const matiere = matiereDe(s.name);
      if (matiere) h.style.setProperty('--teinte', matiere.couleur);
      liste.append(h);
      for (const m of cours) {
        const d = this.cours[nu(m.title)];
        const l = document.createElement('button');
        l.className = 'fr-cours';
        const nom = document.createElement('span');
        nom.textContent = m.title;
        const etat = document.createElement('small');
        etat.textContent = 'Ouvrir';
        l.append(nom, etat);
        l.type = 'button';
        l.addEventListener('click', () => this.ouvrirCours(d, m.title));
        liste.append(l);
      }
    }
    p.querySelector('#fr-fermer').addEventListener('click', () => this.refermer());
    document.body.append(p);
    this.prete = p;
    this.photographier(p);
  }

  /** Peint sur la fiche ce que la page montre à cet instant. */
  photographier(p) {
    const { width: w, height: h, renderer } = this.app;
    const k = Math.min(renderer.getPixelRatio(), 2);
    const c = this.image.image;
    c.width = Math.round(w * k);
    c.height = Math.round(h * k);
    peindre(p, c.getContext('2d'), w, h, k);
    this.image.dispose(); // (sa taille a pu changer)
    this.image.needsUpdate = true;
    const a = this.apercu.image;
    const x = a.getContext('2d');
    x.fillStyle = PAPIER;
    x.fillRect(0, 0, a.width, a.height);
    const H = (c.height * a.width) / c.width;
    x.drawImage(c, 0, 0, a.width, H);
    this.apercu.needsUpdate = true;
  }

  montrer() {
    if (this.page) return;
    if (!this.prete) this.preparer();
    const p = this.prete;
    this.prete = null;
    p.classList.remove('prete');
    this.page = p;
    history.pushState({ revisions: 1 }, '');
    p.focus({ preventScroll: true });
    requestAnimationFrame(() => p.classList.add('la'));
  }

  refermer(parRetour = false) {
    const p = this.page;
    if (!p || this.cadre) return;
    this.page = null;
    this.photographier(p); // (là où on l'a laissée)
    p.classList.remove('la');
    p.classList.add('part');
    if (!parRetour && history.state && history.state.revisions) history.replaceState(null, '');
    this.but = 0;
    this.app.invalidate();
    setTimeout(() => p.remove(), 260);
  }

  /** La scène peut se reposer derrière une page de révision. */
  get cache() {
    return !!this.cadre && this.cadre.classList.contains('la');
  }

  ouvrirCours(dossier, titre) {
    if (this.cadre) return;
    const f = document.createElement('iframe');
    f.id = 'revision';
    f.title = `Révisions : ${titre}`;
    f.src = `revisions/${dossier}/?v=${VERSION}`;
    document.body.append(f);
    this.cadre = f;
    history.pushState({ revisions: 2 }, '');
    f.addEventListener('load', () => (f.classList.add('la'), f.contentWindow.focus()), { once: true });
  }

  fermerCours(parRetour = false) {
    const f = this.cadre;
    if (!f) return;
    this.cadre = null;
    f.classList.remove('la');
    setTimeout(() => f.remove(), 480);
    if (!parRetour) history.replaceState({ revisions: 1 }, '');
    this.app.invalidate();
    if (this.page) this.page.querySelector('.fr-cours').focus({ preventScroll: true });
  }
}
