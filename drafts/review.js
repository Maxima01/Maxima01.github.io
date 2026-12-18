(() => {
  'use strict';

  const overview = document.querySelector('#overview');
  const viewer = document.querySelector('#viewer');
  const stage = document.querySelector('#stage');
  const pages = [...viewer.querySelectorAll('[data-view]')];
  const modes = document.querySelectorAll('[data-device]');
  const originalTitle = document.title;
  let current, device;
  let lastLink;

  function fit() {
    const iframe = stage.querySelector('iframe');
    if (!iframe) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    let width = w;
    let height = h;
    let scale = 1;
    if (device === 'phone' && w > 440) {
      width = 390;
      height = 844;
      scale = Math.min(1, (h - 30) / height);
    }
    if (device === 'desktop' && w < 980) {
      width = 1440;
      height = 900;
      scale = Math.min(w / width, h / height);
    }
    iframe.width = width;
    iframe.height = height;
    iframe.style.setProperty('--scale', scale);
  }

  function render() {
    const [key, size] = location.hash.slice(1).split('/');
    const page = pages.find(link => link.dataset.view === key);
    const defaultPhone = !key && window.innerWidth <= 760;
    device = size === 'phone' || defaultPhone ? 'phone' : 'desktop';
    document.body.dataset.device = device;
    for (const mode of modes) mode.setAttribute('aria-pressed', mode.dataset.device === device);
    for (const link of pages) {
      if (link === page) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    overview.hidden = !!page;
    viewer.hidden = !page;
    if (page && current !== key) {
      document.title = page.textContent + ' | Portfolio drafts';
      viewer.querySelector('.expand').href = page.href;
      const frame = document.createElement('iframe');
      frame.title = page.textContent + ' portfolio draft';
      frame.src = page.href;
      stage.replaceChildren(frame);
      if (!current) {
        window.scrollTo(0, 0);
        page.focus({ preventScroll: true });
      }
    }
    if (!page) {
      document.title = originalTitle;
      stage.replaceChildren();
      if (current) lastLink?.focus();
    }
    current = page?.dataset.view;
    fit();
  }

  function navigate(key, size, replace = false) {
    const hash = '#' + (key || 'all') + (size === 'phone' ? '/phone' : '');
    history[replace ? 'replaceState' : 'pushState'](null, '', hash);
    render();
  }

  for (const group of document.querySelectorAll('.devices')) group.hidden = false;
  for (const mode of modes) mode.addEventListener('click', () => navigate(current, mode.dataset.device, true));
  for (const link of document.querySelectorAll('[data-view],.back')) {
    link.addEventListener('click', event => {
      if (event.button || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
      event.preventDefault();
      if (!current) lastLink = link;
      navigate(link.dataset.view, device, !!current);
    });
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('resize', fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  render();
})();
