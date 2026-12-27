const games = ['wordle', 'bee'];
const all = document.getElementById('all');
const box = (g) => document.getElementById(g);

function refreshAll() {
  const on = games.filter((g) => box(g).checked).length;
  all.checked = on === games.length;
  all.indeterminate = on === 1;
}

chrome.storage.local.get({ wordle: true, bee: true }, (s) => {
  games.forEach((g) => { box(g).checked = s[g]; });
  refreshAll();
});

games.forEach((g) => box(g).addEventListener('change', () => {
  chrome.storage.local.set({ [g]: box(g).checked });
  refreshAll();
}));

all.addEventListener('change', () => {
  games.forEach((g) => { box(g).checked = all.checked; });
  chrome.storage.local.set({ wordle: all.checked, bee: all.checked });
});
