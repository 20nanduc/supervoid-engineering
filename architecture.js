(() => {
  const cards = [...document.querySelectorAll('.component')];
  const search = document.getElementById('component-search');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.getElementById('filter-count');
  const none = document.getElementById('no-results');
  let group = 'All';
  function apply() {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const haystack = card.textContent.toLowerCase();
      card.hidden = !(group === 'All' || card.dataset.group === group) || !terms.every(term => haystack.includes(term));
      if (!card.hidden) visible++;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(group === button.dataset.filter));
    count.textContent = visible + (visible === 1 ? ' component' : ' components') + (visible === cards.length ? '' : ' of ' + cards.length);
    none.hidden = visible !== 0;
  }
  search.addEventListener('input', apply);
  for (const button of buttons) button.addEventListener('click', () => { group = button.dataset.filter; apply(); });
  function reveal(anchor) {
    if (!anchor.startsWith('#')) return;
    let element;
    try { element = document.getElementById(decodeURIComponent(anchor.slice(1))); } catch { return; }
    if (!element) return;
    if (element.matches('.component') && element.hidden) {
      search.value = ''; group = 'All'; apply();
    }
    for (const link of document.querySelectorAll('.sidebar a')) link.classList.toggle('active', link.getAttribute('href') === anchor);
  }
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#"]');
    if (a) reveal(a.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
})();
