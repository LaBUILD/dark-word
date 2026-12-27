// Dark Word: modo escuro no Wordle e no Spelling Bee, cada um com seu interruptor.
(() => {
  const game = location.pathname.startsWith('/games/wordle') ? 'wordle' : 'bee';
  const root = document.documentElement;
  const rootClasses = ['dark-word', 'dw-' + game, 'display-settings-enabled'];
  // Lembrete local para não piscar branco enquanto a configuração carrega.
  const CACHE = 'darkWord-' + game;
  let enabled = true;
  try { enabled = localStorage.getItem(CACHE) !== 'off'; } catch (e) {}
  const original = new Map(); // o que o site tinha antes de mexermos

  function setClass(el, name) {
    if (el.classList.contains(name)) return;
    el.classList.add(name);
    if (!original.has(el)) original.set(el, { classes: new Set(), mode: undefined });
    original.get(el).classes.add(name);
  }

  function setMode(el) {
    const current = el.getAttribute('data-mode');
    if (current === 'dark') return;
    if (!original.has(el)) original.set(el, { classes: new Set(), mode: undefined });
    original.get(el).mode = current;
    el.setAttribute('data-mode', 'dark');
  }

  function apply() {
    if (!enabled) return;
    // "Trava" oficial do Dark Reader
    if (document.head && !document.querySelector('meta[name="darkreader-lock"]')) {
      const lock = document.createElement('meta');
      lock.name = 'darkreader-lock';
      lock.dataset.darkWord = '';
      document.head.appendChild(lock);
    }
    rootClasses.forEach((c) => setClass(root, c));
    setMode(root);
    if (document.body) {
      // O modo escuro do NYT só vale se o body tiver estas marcas.
      setMode(document.body);
      setClass(document.body, 'display-settings-enabled');
      setClass(document.body, 'dark');
    }
  }

  function remove() {
    document.querySelector('meta[data-dark-word]')?.remove();
    for (const [el, before] of original) {
      before.classes.forEach((c) => el.classList.remove(c));
      if (before.mode === null) el.removeAttribute('data-mode');
      else if (before.mode !== undefined) el.setAttribute('data-mode', before.mode);
    }
    original.clear();
  }

  function setEnabled(value) {
    enabled = value;
    try { localStorage.setItem(CACHE, value ? 'on' : 'off'); } catch (e) {}
    value ? apply() : remove();
  }

  // O site reescreve essas marcas depois de carregar, então vigiamos.
  const watched = new Set();
  const observer = new MutationObserver(() => { watch(); apply(); });
  function watch() {
    const options = { attributes: true, attributeFilter: ['class', 'data-mode'] };
    for (const [el, extra] of [[root, { childList: true }], [document.head, { childList: true }], [document.body, {}]]) {
      if (el && !watched.has(el)) {
        watched.add(el);
        observer.observe(el, el === document.head ? extra : { ...options, ...extra });
      }
    }
  }

  watch();
  apply();
  chrome.storage.local.get({ wordle: true, bee: true }, (s) => setEnabled(s[game]));
  chrome.storage.onChanged.addListener((changes) => {
    if (changes[game]) setEnabled(changes[game].newValue);
  });
})();
