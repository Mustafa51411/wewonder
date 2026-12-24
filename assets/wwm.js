/* Baby Monitor with Screen: gallery, tabs and the bar at the bottom */
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const head = document.querySelector('sticky-header');
  if (head) {
    const set = () => root.style.setProperty('--wwm-top', Math.round(head.getBoundingClientRect().height) + 'px');
    new ResizeObserver(set).observe(head);
    set();
  }

  const gal = document.querySelector('.wwm-gal');
  if (gal) {
    const stage = gal.querySelector('.wwm-stage');
    const strip = gal.querySelector('.wwm-thumbs');
    const thumbs = [...strip.children];
    let now = 0;
    const go = (i) => stage.scrollTo({ left: ((i + thumbs.length) % thumbs.length) * stage.clientWidth, behavior: calm });
    thumbs.forEach((b, i) => b.addEventListener('click', () => go(i)));
    gal.querySelector('.wwm-arrow--p').addEventListener('click', () => go(now - 1));
    gal.querySelector('.wwm-arrow--n').addEventListener('click', () => go(now + 1));
    stage.addEventListener('scroll', () => {
      const i = Math.round(stage.scrollLeft / stage.clientWidth);
      if (i === now || !thumbs[i]) return;
      thumbs[now].removeAttribute('aria-current');
      now = i;
      thumbs[now].setAttribute('aria-current', 'true');
      strip.scrollTo({ left: thumbs[now].offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + 30, behavior: calm });
    }, { passive: true });
  }

  const bar = document.querySelector('.wwm-bar');
  const buy = document.querySelector('.wwm-form');
  if (bar && buy) {
    // The tall bottom margin makes "not in view" mean "scrolled past", also after a long jump
    new IntersectionObserver(([e]) => {
      bar.classList.toggle('on', !e.isIntersecting);
      bar.inert = e.isIntersecting;
    }, { rootMargin: '0px 0px 100000px 0px' }).observe(buy);
  }

  const tabs = [...document.querySelectorAll('.wwm-tabs a')];
  const spots = tabs.map((a) => document.querySelector(a.hash)).filter(Boolean);
  if (spots.length) {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      tabs.forEach((a) => (a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }), { rootMargin: '-30% 0px -65% 0px' });
    spots.forEach((s) => seen.observe(s));
  }
})();
