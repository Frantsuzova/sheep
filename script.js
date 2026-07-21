
(() => {
  const mobileMq = matchMedia('(max-width: 768px), (orientation: portrait)');
  const notes = [...document.querySelectorAll('.hero__note')];
  let timer;

  notes.forEach((note) => {
    note.addEventListener('pointerdown', (event) => {
      if (!mobileMq.matches) return;
      event.stopPropagation();

      clearTimeout(timer);
      notes.forEach((item) => item.classList.remove('is-active'));

      // Force restart of the pulse animation on repeated taps.
      void note.offsetWidth;
      note.classList.add('is-active');

      timer = setTimeout(() => {
        note.classList.remove('is-active');
      }, 900);
    }, { passive: true });
  });
})();
