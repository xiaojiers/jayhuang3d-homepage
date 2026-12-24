(() => {
  const $ = selector => document.querySelector(selector);
  const video = $('video');
  const button = $('.play');
  const title = $('#title span');
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', async () => {
    button.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    try { await video.play(); }
    catch { video.controls = true; }
  });
  video.addEventListener('ended', () => {
    video.controls = false;
    button.hidden = false;
    if (document.activeElement === video) button.focus({ preventScroll: true });
  });
  video.addEventListener('play', () => {
    video.controls = true;
    button.hidden = true;
  });

  const split = $('.split');
  const slider = $('.split input');
  function reveal() {
    const amount = slider.valueAsNumber;
    split.style.setProperty('--position', amount + '%');
    $('.badge.left').hidden = amount < 21;
    $('.badge.right').hidden = amount > 79;
  }
  slider.addEventListener('input', reveal);
  reveal();

  const dialog = $('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const items = [...document.querySelectorAll('.enlarge, .plate')];
  const large = $('#large');
  let index = 0;
  function show(n) {
    index = (n + items.length) % items.length;
    const link = items[index];
    large.src = link.href;
    const heading = link.closest('figure')?.querySelector('h3 span:last-child') || title;
    $('#image-title').textContent = heading.textContent;
    large.alt = link.querySelector('img')?.alt || title.textContent;
    $('.actual').href = link.href;
    $('#position').textContent = (index+1) + ' / ' + items.length;
  }
  items.forEach((link, i) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    video.pause();
    show(i);
    dialog.showModal();
  }));
  $('[data-prev]').addEventListener('click', () => show(index - 1));
  $('[data-next]').addEventListener('click', () => show(index + 1));
  $('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let start;
  large.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  large.addEventListener('touchend', e => {
    if (!start || e.touches.length || window.visualViewport?.scale > 1.01) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, 1.5 * Math.abs(dy))) show(index - Math.sign(dx));
    start = null;
  }, { passive: true });
})();
