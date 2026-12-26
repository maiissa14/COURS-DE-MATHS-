// La version du site : l'empreinte que construire_catalogue.py met dans le nom du dossier (js-1a2b3c4d/). Vide quand on
// ouvre les sources telles quelles.
export const VERSION = (/\/js-([0-9a-f]+)\//.exec(import.meta.url) || [])[1] || '';

/** Une page laissée ouverte se recharge d'elle-même quand le site a changé, dès qu'on y revient et si `libre()`. */
export function suivreVersion(libre) {
  if (!VERSION) return;
  let vu = 0;
  const voir = async () => {
    if (document.hidden || Date.now() - vu < 20000) return;
    vu = Date.now();
    try {
      const r = await fetch('version.txt', { cache: 'no-store' });
      const v = r.ok ? (await r.text()).trim() : '';
      // (une seule fois par version : jamais de rechargement en boucle)
      if (!/^[0-9a-f]+$/.test(v) || v === VERSION || sessionStorage.getItem('version') === v || !libre()) return;
      sessionStorage.setItem('version', v);
      location.reload();
    } catch {
      /* hors ligne */
    }
  };
  document.addEventListener('visibilitychange', voir);
  window.addEventListener('pageshow', voir);
  window.addEventListener('focus', voir);
}
