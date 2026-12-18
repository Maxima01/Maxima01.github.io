(() => {
  const { projects, ids, asset, studyLink, controls, bindSteps, wrap, scrollMode, enterOnScroll } = portfolio;

  const strip = document.querySelector('.filmstrip');
  const rail = strip.querySelector('.frames');
  const title = strip.querySelector('.film-title');
  const kind = strip.querySelector('.film-kind');
  const credits = strip.querySelector('.credits');
  const frames = [...rail.children];
  const offset = 2;
  let current = offset;
  let timer, drag, destination;

  // The two covers beyond either end keep the middle frame centered at wraparound.
  function clone(frame) {
    const copy = frame.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.tabIndex = -1;
    return copy;
  }
  rail.prepend(...frames.slice(-offset).map(clone));
  rail.append(...frames.slice(0, offset).map(clone));
  rail.classList.add('enhanced');
  const all = [...rail.children];
  credits.insertAdjacentHTML('beforeend', controls('project'));
  credits.hidden = false;

  function pitch() {
    return parseFloat(getComputedStyle(frames[0]).width) + parseFloat(getComputedStyle(rail).columnGap);
  }
  function select(index) {
    current = index;
    const id = ids[wrap(index - offset)];
    const { title: name, kind: medium } = projects[id];
    for (const [i, frame] of all.entries()) {
      frame.classList.toggle('selected', i === current);
      frame.tabIndex = i === current && !frame.hasAttribute('aria-hidden') ? 0 : -1;
    }
    title.dataset.study = id;
    title.href = studyLink(id);
    title.querySelector('span').textContent = name;
    kind.textContent = medium;
  }
  function center(index, behavior = scrollMode()) {
    const safe = index < 0 || index >= all.length ? offset + wrap(index - offset) : index;
    destination = behavior === 'instant' ? undefined : safe;
    rail.scrollTo({ left: pitch() * safe, behavior });
    if (behavior === 'instant') select(safe);
  }
  function settle() {
    if (drag) return;
    destination = undefined;
    const real = wrap(current - offset) + offset;
    if (real !== current) center(real, 'instant');
  }
  rail.addEventListener('scroll', () => {
    const index = Math.max(0, Math.min(all.length - 1, Math.round(rail.scrollLeft / pitch())));
    if (index !== current) select(index);
    clearTimeout(timer);
    timer = setTimeout(settle, 170);
  }, { passive: true });

  bindSteps(strip, step => {
    const focused = document.activeElement.matches('.frame');
    if (focused) rail.focus({ preventScroll: true });
    center((destination ?? current) + step);
  });
  rail.addEventListener('keydown', e => {
    if (e.target === rail && e.key === 'Enter') all[current].click();
  });
  rail.addEventListener('click', e => {
    const card = e.target.closest('.frame');
    if (!card) return;
    if (card !== all[current]) {
      e.preventDefault();
      center(all.indexOf(card));
    }
  });

  // Native touch scrolling and trackpad momentum. Mouse drag uses the same scroll position.
  rail.addEventListener('pointerdown', event => {
    destination = undefined;
    if (event.pointerType === 'mouse' && !event.button) {
      drag = { start: event.clientX, scroll: rail.scrollLeft, index: current };
    }
  });
  rail.addEventListener('pointermove', event => {
    if (!drag || !event.buttons) return;
    const delta = drag.start - event.clientX;
    if (Math.abs(delta) < 5 && !drag.moved) return;
    rail.setPointerCapture(event.pointerId);
    rail.classList.add('dragging');
    drag.moved = true;
    rail.scrollLeft = drag.scroll + delta;
  });
  function finish(event) {
    if (!drag) return;
    const { start, index, moved } = drag;
    drag = null;
    if (!moved) return;
    const distance = start - event.clientX;
    const steps = Math.round(distance / pitch()) || (Math.abs(distance) > 42 ? Math.sign(distance) : 0);
    rail.classList.remove('dragging');
    center(index + steps);
  }
  rail.addEventListener('pointerup', finish);
  rail.addEventListener('pointercancel', finish);
  rail.addEventListener('pointerleave', () => { if (!drag?.moved) drag = null; });
  window.addEventListener('resize', () => center(current, 'instant'));
  center(offset, 'instant');

  for (const article of document.querySelectorAll('.sequences article')) {
    const id = article.dataset.project;
    const { screens, summary, stage, kind, title } = projects[id];
    const bar = article.querySelector('.project-bar');
    const strip = article.querySelector('.screens');
    const text = document.createElement('p');
    text.textContent = id === 'signal' ? 'Demo with synthetic data' : stage === 'Live' ? 'Live client website' : kind;
    bar.append(text);
    screens.forEach(([file, caption], index) => {
      if (index === 0) return;
      const link = document.createElement('a');
      link.href = studyLink(id);
      link.dataset.study = id;
      link.dataset.image = index;
      link.setAttribute('aria-label', title + '. ' + caption);
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.src = asset(file);
      image.alt = caption;
      link.append(image);
      strip.append(link);
    });
    if (screens.length === 1) {
      const description = document.createElement('p');
      description.textContent = summary;
      strip.append(description);
    }
  }
  enterOnScroll();
})();
