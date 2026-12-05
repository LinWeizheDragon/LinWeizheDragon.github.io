(() => {
  const links = Array.from(document.querySelectorAll('.navlinks a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let pending = false;
  function update() {
    let selected = -1;
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      selected = sections.length - 1;
    } else {
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.32) selected = i;
      });
    }
    links.forEach((link, i) => {
      if (i === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
})();
