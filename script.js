(() => {
  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector('.lightbox-img');
  const caption = dialog.querySelector('.lightbox-caption');
  const closeBtn = dialog.querySelector('.lightbox-close');
  const prevBtn = dialog.querySelector('.lightbox-prev');
  const nextBtn = dialog.querySelector('.lightbox-next');
  const buttons = Array.from(document.querySelectorAll('[data-lightbox]'));
  let index = 0;

  function pageBase() {
    return document.documentElement.dataset.base || '';
  }

  function show(i) {
    index = (i + buttons.length) % buttons.length;
    const trigger = buttons[index];
    const small = trigger.dataset.src;
    const large = trigger.dataset.full;
    const alt = trigger.dataset.alt || '';
    img.src = large || small;
    img.srcset = small && large ? `${small} 800w, ${large} 1600w` : '';
    img.alt = alt;
    caption.textContent = `${index + 1} / ${buttons.length} — ${alt}`;
  }

  buttons.forEach((button, i) => {
    button.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      show(i);
      dialog.showModal();
    });
  });

  closeBtn.addEventListener('click', () => dialog.close());
  prevBtn.addEventListener('click', () => show(index - 1));
  nextBtn.addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  // Keep base unused warning away while allowing future asset prefixes.
  void pageBase;
})();
