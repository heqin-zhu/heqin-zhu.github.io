(() => {
  const form = document.getElementById('publication-filters');
  const { q, year, topic } = form.elements;
  const count = document.getElementById('pub-count');
  const empty = document.getElementById('pub-no-results');
  const headings = document.querySelectorAll('.pub-year');

  function normalize(text) {
    return text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  // Index the displayed metadata and project name, excluding links and raw BibTeX.
  const papers = Array.from(document.querySelectorAll('.pub-card'), card => ({
    card,
    text: normalize([
      card.querySelector('.pub-title').textContent,
      card.querySelector('.pub-authors').textContent,
      card.querySelector('.pub-venue img').alt,
      card.dataset.year,
      card.dataset.alias
    ].join(' '))
  }));

  function filterPapers() {
    const words = normalize(q.value).split(' ').filter(Boolean);
    const visibleYears = new Set();
    let matches = 0;
    for (const { card, text } of papers) {
      const data = card.dataset;
      card.hidden = (year.value && year.value !== data.year)
        || (topic.value && topic.value !== data.topic)
        || !words.every(word => text.includes(word));
      if (!card.hidden) {
        visibleYears.add(data.year);
        matches++;
      }
    }
    headings.forEach(heading => {
      heading.hidden = !visibleYears.has(heading.dataset.year);
    });
    count.textContent = matches + (matches === 1 ? ' publication' : ' publications');
    empty.hidden = matches !== 0;
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    q.value = (params.get('q') || '').slice(0, q.maxLength);
    for (const select of [year, topic]) {
      select.value = params.get(select.name) || '';
      if (select.selectedIndex === -1) select.selectedIndex = 0;
    }
    filterPapers();
  }

  function update() {
    filterPapers();
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    for (const field of [q, year, topic]) {
      const value = field.value.trim();
      if (value) url.searchParams.set(field.name, value);
      else url.searchParams.delete(field.name);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  }

  q.addEventListener('input', update);
  year.addEventListener('change', update);
  topic.addEventListener('change', update);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(update));
  window.addEventListener('popstate', restore);
  restore();
  form.hidden = false;
})();
