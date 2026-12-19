function normalize(text: string) {
  return text.toLowerCase().replace(/([a-z])-([0-9])/g, '$1$2').replace(/[-%]/g, ' ').trim();
}

export function setupSearch(inputSelector: string, itemSelector: string, results?: HTMLElement | null) {
  const input = document.querySelector<HTMLInputElement>(inputSelector)!;
  const filter = document.querySelector<HTMLSelectElement>('[data-category-filter]');
  const status = document.querySelector<HTMLElement>('[data-count]')!;
  const items = Array.from(document.querySelectorAll<HTMLElement>(itemSelector), element => ({
    element,
    text: normalize([element.textContent, element.dataset.tags, element.dataset.category].join(' '))
  }));

  function update() {
    const query = normalize(input.value);
    if (results) {
      results.hidden = true;
      status.textContent = '';
      if (!query) return;
    }
    const terms = query.split(/\s+/);
    let count = 0;
    for (const { element, text } of items) {
      const matches = (!filter?.value || filter.value === element.dataset.category)
        && terms.every(term => text.includes(term));
      element.hidden = !matches;
      if (matches) count++;
    }
    if (results) {
      results.hidden = !count;
      results.scrollTop = 0;
    }
    status.textContent = count ? `${count} result${count === 1 ? '' : 's'}`
      : 'No results. Try fewer words' + (filter?.value ? ' or select All categories.' : '.');
  }
  input.addEventListener('input', update);
  filter?.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
}
