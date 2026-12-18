(() => {
  const { projects, ids, studyLink, icon, controls, bindSteps, swipe, wrap, reduced, enterOnScroll } = portfolio;
  const spread = document.querySelector('.spread');
  const print = spread.querySelector('.print');
  const title = spread.querySelector('.print-title');
  const gallery = spread.querySelector('.print-navigation');
  const covers = {
    writing: 'Manuscript pages blowing past a house by the sea',
    sheetshift: 'A crane folded from a spreadsheet above terraced fields',
    coach: 'Running shoes at the foot of a mountain stairway',
    signal: 'A radio tower overlooking a city',
    osmanthus: 'An osmanthus branch in bloom above a river valley',
    'illusion-world': 'A cloaked mage facing a stone portal in the mountains',
  };
  let index = 0;
  let pending;
  gallery.innerHTML = controls('cover');

  function turn(step) {
    index = wrap(index + step);
    const id = ids[index];
    const item = projects[id];
    const art = new Image(1122, 1402);
    pending = art;
    art.src = 'prints/' + item.art + '.webp';
    art.draggable = false;
    art.alt = `Illustrated cover for ${item.title}. ${covers[id]}.`;
    art.decode().then(() => {
      if (pending !== art) return;
      const previous = print.lastElementChild;
      for (const motion of previous.getAnimations()) motion.cancel();
      print.replaceChildren(previous, art);
      if (reduced.matches) previous.remove();
      else {
        const timing = { duration: 490, easing: 'cubic-bezier(.22,.8,.2,1)' };
        art.animate([{ transform: `translateX(${step * 100}%)` }, { transform: 'translateX(0)' }], timing)
          .onfinish = () => previous.remove();
        previous.animate([{ opacity: 1 }, { opacity: .65, transform: `translateX(${step * -20}%)` }], timing);
      }
      for (const link of [print, title]) {
        link.href = studyLink(id);
        link.dataset.study = id;
      }
      print.setAttribute('aria-label', 'View ' + item.title);
      title.querySelector('span').textContent = item.title;
      spread.querySelector('.colophon p').textContent = item.kind;
    }, () => {
      if (pending === art) index = ids.indexOf(print.dataset.study);
    });
  }
  bindSteps(spread, turn);
  swipe(print, turn);

  const contents = document.querySelector('.chapters');
  const articles = [...document.querySelectorAll('.plates article')];
  for (const article of articles) {
    const id = article.dataset.project;
    const { title, summary } = projects[id];
    const link = document.createElement('a');
    link.dataset.project = id;
    link.href = '#' + article.id;
    link.innerHTML = title + icon('right');
    contents.append(link);
    const copy = document.createElement('p');
    copy.textContent = summary;
    article.querySelector('.plate-copy').append(copy);
  }
  contents.hidden = false;
  let active;
  function track() {
    const mid = window.innerHeight * .5;
    const visible = articles.filter(el => !el.hidden);
    const article = visible.findLast(el => el.getBoundingClientRect().top <= mid) || visible[0];
    if (active === article) return;
    active = article;
    for (const link of contents.children) {
      if (link.dataset.project === article.dataset.project) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  document.querySelector('.filters').addEventListener('filterchange', track);
  window.addEventListener('scroll', track, { passive: true });
  window.addEventListener('resize', track);
  track();
  enterOnScroll();
})();
