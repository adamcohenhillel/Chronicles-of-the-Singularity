(() => {
  const catalog = document.querySelector('.catalog');
  const search = catalog.querySelector('input[type=search]');
  const filters = [...catalog.querySelectorAll('[data-subject]')];
  const status = catalog.querySelector('#found');
  const clear = catalog.querySelector('.clear-filters');
  const params = new URL(location.href).searchParams;
  const subjects = filters.map(button => button.dataset.subject);
  let subject = subjects.includes(params.get('subject')) ? params.get('subject') : '';
  let loading;

  // Match "Salai" to "Salaì" and ignore the shape of an apostrophe.
  function normalize(value) {
    return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
      .replace(/['’]/g, '').replace(/\s+/g, ' ').trim();
  }

  const entries = [...catalog.querySelectorAll('.post-item')].map(item => ({
    item,
    path: item.querySelector('a').getAttribute('href'),
    topics: item.dataset.topics.split('|'),
    text: normalize(item.textContent + ' ' + item.dataset.tags)
  }));

  // Only request article bodies once the reader starts searching.
  async function loadText() {
    try {
      const response = await fetch(catalog.dataset.index);
      if (!response.ok) throw new Error('Search index unavailable');
      const bodies = await response.json();
      for (const entry of entries) {
        entry.text += ' ' + normalize(bodies[entry.path] || '');
      }
    } catch {
      catalog.querySelector('#search-error').hidden = false;
    }
  }

  async function update() {
    const query = search.value.trim();
    const url = new URL(location.href);
    for (const [key, value] of [['q', query], ['subject', subject]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(null, '', url);

    for (const button of filters) {
      button.setAttribute('aria-pressed', button.dataset.subject === subject);
    }
    clear.hidden = !query && !subject;

    if (query && !loading) {
      status.textContent = 'Searching…';
      loading = loadText();
    }
    if (query) await loading;

    // Read current controls again in case the query changed during the fetch.
    const terms = normalize(search.value).split(' ').filter(Boolean);
    let count = 0;
    for (const { item, topics, text } of entries) {
      item.hidden = (subject !== '' && !topics.includes(subject)) || !terms.every(term => text.includes(term));
      if (!item.hidden) count++;
    }
    if (!terms.length && !subject) status.textContent = '';
    else if (count) status.textContent = count + (count === 1 ? ' result' : ' results');
    else if (terms.length) status.textContent = 'No matches. Try another search or subject.';
    else status.textContent = 'No entries in ' + subject + ' yet.';
  }

  search.value = params.get('q') || '';
  search.addEventListener('input', update);
  for (const button of filters) {
    button.addEventListener('click', () => {
      subject = button.dataset.subject;
      update();
    });
  }
  clear.addEventListener('click', () => {
    subject = '';
    search.value = '';
    update();
    search.focus();
  });
  catalog.querySelector('.subjects').hidden = false;
  catalog.querySelector('.catalog-search').hidden = false;
  update();
})();
