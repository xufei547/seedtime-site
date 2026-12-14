(() => {
  const full = document.querySelector('.auditions audio');
  const sample = document.createElement('audio');
  sample.preload = 'none';
  sample.hidden = true;
  full.after(sample);
  let active;
  function reset() {
    if (active) active.removeAttribute('aria-current');
    active = null;
  }
  full.addEventListener('play', () => { sample.pause(); reset(); });
  sample.addEventListener('ended', reset);
  document.querySelectorAll('.auditions a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const same = link === active;
      full.pause();
      sample.pause();
      reset();
      if (same) return;
      sample.src = link.href;
      active = link;
      link.setAttribute('aria-current','true');
      sample.play().catch(err => {
        if (err.name !== 'AbortError' && active === link) { reset(); location.href = link.href; }
      });
    });
  });
  window.addEventListener('pagehide', () => { full.pause(); sample.pause(); reset(); });
})();
