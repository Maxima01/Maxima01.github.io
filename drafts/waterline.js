(() => {
  const { projects, ids, asset, studyLink, controls, bindSteps, wrap, reduced, enterOnScroll } = portfolio;
  const tide = document.querySelector('.tide');
  const level = tide.querySelector('.level');
  const input = level.querySelector('input');
  level.hidden = false;
  function adjust() {
    // Keep the masthead and the copy legible over the full travel of the slider.
    const height = 34 + .4 * (100 - input.valueAsNumber);
    tide.style.setProperty('--divide', height + '%');
    input.setAttribute('aria-valuetext', Math.round(100 - height) + '% pink');
  }
  input.addEventListener('input', adjust);
  adjust();

  const gallery = document.querySelector('.feature');
  const links = [...document.querySelectorAll('.names a')];
  const image = gallery.querySelector('.excerpt img');
  let available = ids;
  let current = available[0];
  gallery.querySelector('.feature-arrows').innerHTML = controls('project');

  function preview(id) {
    current = id;
    const { title, summary, screens } = projects[id];
    for (const link of links) {
      if (link.dataset.study === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    gallery.querySelector('h3').textContent = title;
    gallery.querySelector('p').textContent = summary;
    for (const link of gallery.querySelectorAll('[data-study]')) {
      link.href = studyLink(id);
      link.dataset.study = id;
    }
    image.src = asset(screens[0][0]);
    image.alt = screens[0][1];
    if (!reduced.matches && image.animate) {
      image.animate([{ opacity: .68, transform: 'scale(.98)' }, { opacity: 1, transform: 'none' }],
        { duration: 320, easing: 'ease-out' });
    }
  }

  for (const link of links) {
    const show = () => { if (link.dataset.study !== current) preview(link.dataset.study); };
    link.addEventListener('focus', show);
    link.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); });
  }
  document.querySelector('.filters').addEventListener('filterchange', e => {
    available = e.detail;
    gallery.querySelector('.feature-arrows').hidden = available.length < 2;
    if (!available.includes(current)) preview(available[0]);
  });
  bindSteps(gallery, step => preview(available[wrap(available.indexOf(current) + step, available.length)]));
  preview(current);
  enterOnScroll();
})();
