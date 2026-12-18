// Each draft starts with ordinary links to the complete portfolio.
// Enhance those links with a short, shareable study and the original captures.
const portfolio = (() => {
  'use strict';

  const projects = {
    writing: {
      title: 'Little by Little', kind: 'Writing workspace', stage: 'In development', hosted: true,
      art: 'writing',
      summary: 'Draft chapters offline and keep character notes beside the manuscript.',
      detail: 'I built an editor that saves on the device. Writers can return to an earlier version, restore a backup or export a manuscript to Word, EPUB or PDF.',
      tools: 'TypeScript, React Native, Expo, Electron',
      links: [
        ['Visit website', 'https://little-by-little-delta.vercel.app'],
        ['Source code', 'https://github.com/Maxima01/Little-By-Little'],
      ],
      screens: [
        ['writing-desk.png', 'The writing desk keeps the manuscript and chapter notes side by side.'],
        ['story-library.png', 'The story library opens a chapter from The House by the Sea.'],
        ['chapter-context.png', 'The chapter panel keeps the cast, setting and scene close at hand.'],
        ['save-history.png', 'The history panel lists saved versions of the draft.'],
      ],
    },
    sheetshift: {
      title: 'SheetShift', kind: 'Desktop app and CLI', stage: 'In development',
      art: 'sheets',
      summary: 'Convert files into Excel workbooks without uploading the originals.',
      detail: 'The desktop app and command-line tool share a Rust conversion engine. You can review the extracted tables, edit cells and rename worksheets before exporting. I developed SheetShift with glavin.',
      tools: 'Rust, Tauri, React, TypeScript, SQLite',
      links: [['Source code', 'https://github.com/Maxima01/Sheetshift']],
      screens: [
        ['sheetshift.png', 'Browser preview of the desktop workspace. The desktop app and CLI process files locally.'],
      ],
    },
    coach: {
      title: 'Coach JM Prime', kind: 'Client website', stage: 'Live', hosted: true,
      art: 'coach',
      summary: 'A home fitness coach’s story, training advice and contact details in one place.',
      detail: 'I built a responsive site around the coach’s own photographs and story. Dated comparisons show his progress, and visitors can browse the gallery even with JavaScript turned off.',
      tools: 'HTML, CSS, JavaScript, Node.js, Cloudflare Workers',
      links: [['Visit website', 'https://coachjmprimefitness.md01.workers.dev']],
      screens: [
        ['coach-jm-prime-overview.png', 'The published homepage, captured on 8 November 2026.', 'coach-jm-prime.png'],
      ],
    },
    signal: {
      title: 'Signal Desk', kind: 'Market research', stage: 'In development', hosted: true,
      art: 'signal',
      summary: 'Compare market moves with the sources behind them. The demo uses synthetic data.',
      detail: 'I brought watchlists, asset comparisons and source context into one workspace. The hosted site requires sign-in. These images come from the local demo, with simulated prices, stories and scores.',
      tools: 'TypeScript, React Native, Expo, Supabase, PostgreSQL',
      links: [['Open sign-in page', 'https://signal-desk-nopklsq.netlify.app']],
      screens: [
        ['signal-desk-overview.png', 'Local demo overview with synthetic prices, headlines and scores.'],
        ['signal-desk-markets.png', 'Demo assets grouped by market with synthetic quotes.'],
        ['signal-desk-trends.png', 'The trend tracker groups sample stories by theme.'],
        ['signal-desk-rumor.png', 'Synthetic examples distinguish reporting from discussion.'],
        ['signal-desk-watchlist.png', 'A demo watchlist with three selected assets.'],
      ],
    },
    osmanthus: {
      title: 'Osmanthus', kind: 'Windows utility', stage: 'Local development build',
      art: 'osmanthus',
      summary: 'Replay Windows activity and trace the files an installer changed.',
      detail: 'The desktop workspace brings event recordings, installation evidence and read-only file inspection together. A Windows service records events. The command-line tool can replay exported evidence offline.',
      tools: 'Rust, Slint, SQLite, Serde, Cargo',
      links: [['Public source', 'https://github.com/Maxima01/osmanthus']],
      screens: [
        ['osmanthus-behavior.png', 'A synthetic installer replay in the local desktop build.'],
        ['osmanthus-timeline.png', 'The sample event timeline shows gaps in the capture.'],
        ['osmanthus-inspection.png', 'File inspection separates inferred clues from observed processes.'],
        ['osmanthus-installation.png', 'A synthetic installer session groups operations by file identity.'],
        ['osmanthus-event-details.png', 'A sample file creation links back to the recorded events.'],
      ],
    },
    'illusion-world': {
      title: 'Illusion World', kind: 'Survival game', stage: 'Local alpha', passion: true,
      art: 'illusion',
      summary: 'Fight through six regions as a Pure Mage or Combat Mage.',
      detail: 'My single-player survival game starts with a recruit and builds to a 600-wave campaign. I use the browser version as a reference while testing a Godot desktop build with a C# simulation.',
      tools: 'TypeScript, Three.js, Vite, Godot, C#',
      links: [],
      screens: [
        ['illusion-world-combat.webp', 'A Combat Mage in a level-100 playtest.'],
        ['illusion-world-boss.webp', 'A regional boss marks where its next attack will land.'],
        ['illusion-world-cultivation.webp', 'The cultivation screen offers new techniques and passive skills.'],
        ['illusion-world-qi-mana.webp', 'Unity of Qi and Mana brings Mana into close combat.'],
      ],
    },
  };

  const ids = Object.keys(projects);
  const inPreview = window.top !== window.self;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scrollMode = () => reduced.matches ? 'instant' : 'smooth';
  const wrap = (value, length = ids.length) => (value % length + length) % length;
  const asset = (file) => '../assets/images/' + file;
  const studyLink = (id) => '../index.html#project-' + id;
  const icon = (direction) => `<svg class="arrow ${direction}" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>`;
  const controls = (label) => `<div class="arrows">
    <button type="button" aria-label="Previous ${label}" data-step="-1">${icon('left')}</button>
    <button type="button" aria-label="Next ${label}" data-step="1">${icon('right')}</button>
  </div>`;

  // Touch gestures supplement the visible controls. Leave vertical scrolling to the browser.
  function swipe(region, onMove) {
    let origin;
    region.addEventListener('pointerdown', event => {
      if (event.isPrimary && !event.button) origin = { x: event.clientX, y: event.clientY };
    });
    region.addEventListener('pointercancel', () => { origin = null; });
    region.addEventListener('pointerup', event => {
      if (!origin || !event.isPrimary) return;
      const x = event.clientX - origin.x;
      const y = event.clientY - origin.y;
      origin = null;
      if (Math.abs(x) < 36 || Math.abs(x) < Math.abs(y) * 1.4) return;
      onMove(Math.sign(-x));
      const suppress = e => { e.preventDefault(); e.stopPropagation(); };
      region.addEventListener('click', suppress, { capture: true, once: true });
      setTimeout(() => region.removeEventListener('click', suppress, true), 300);
    });
  }

  function bindSteps(region, move) {
    region.addEventListener('click', e => {
      const step = e.target.closest('[data-step]');
      if (step) move(Number(step.dataset.step));
    });
    region.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 1 : -1);
      }
    });
  }

  // Set up once to keep keyboard focus on the same arrow as each image changes.
  function setupStudies() {
    const dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    dialog.className = 'study';
    dialog.setAttribute('aria-labelledby', 'study-title');
    dialog.innerHTML = `
      <div class="study-bar">
        <h2 id="study-title"></h2>
        <form method="dialog"><button autofocus class="close-study" aria-label="Close project">Close <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></form>
      </div>
      <div class="study-body">
        <figure class="study-gallery">
          <a class="capture" target="_blank" rel="noopener noreferrer"><img draggable="false" alt=""></a>
          <div class="gallery-tools">
            <a class="full-image" target="_blank" rel="noopener noreferrer">Full image ${icon('out')}</a>
            <span class="position"></span>
            ${controls('screenshot')}
          </div>
          <figcaption aria-live="polite" aria-atomic="true"></figcaption>
        </figure>
        <div class="study-copy">
          <p class="study-summary"></p><p class="study-detail"></p>
          <dl><div><dt>Status</dt><dd class="stage"></dd></div><div><dt>Built with</dt><dd class="tools"></dd></div></dl>
          <div class="study-links"></div>
        </div>
      </div>`;
    document.body.append(dialog);
    const find = sel => dialog.querySelector(sel);
    let current;
    let position;

    function showScreen(index) {
      const { screens } = projects[current];
      position = wrap(index, screens.length);
      const [file, caption, full] = screens[position];
      const image = find('img');
      image.src = asset(file);
      image.alt = caption;
      find('.capture').href = find('.full-image').href = asset(full || file);
      find('.capture').setAttribute('aria-label', 'Open full image in a new tab. ' + caption);
      find('figcaption').textContent = caption;
      find('.position').textContent = screens.length === 1 ? '' : `${position + 1} of ${screens.length}`;
      find('.arrows').hidden = screens.length === 1;
    }

    function display(id, index) {
      current = id;
      const data = projects[id];
      find('h2').textContent = data.title;
      find('.study-summary').textContent = data.summary;
      find('.study-detail').textContent = data.detail;
      find('.stage').textContent = data.stage;
      find('.tools').textContent = data.tools;
      const references = data.links.map(([name, href]) =>
        `<a href="${href}" target="_blank" rel="noopener noreferrer">${name} ${icon('out')}</a>`);
      references.push(`<a href="${studyLink(id)}">Full case study ${icon('right')}</a>`);
      find('.study-links').innerHTML = references.join('');
      if (inPreview) openSeparately(find('.study-links a:last-child'));
      showScreen(index);
      dialog.showModal();
      dialog.scrollTop = 0;
    }

    bindSteps(dialog, step => showScreen(position + step));
    swipe(find('.capture'), step => showScreen(position + step));
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
    });

    const fromHash = () => location.hash.slice('#study-'.length);
    const isStudy = () => location.hash.startsWith('#study-') && ids.includes(fromHash());
    function sync() {
      if (!isStudy()) {
        if (dialog.open) dialog.close();
        return;
      }
      if (!dialog.open || current !== fromHash()) display(fromHash(), history.state?.image || 0);
    }

    dialog.addEventListener('close', () => {
      // Back can queue this event, then Forward can reopen the study before it fires.
      if (dialog.open || !isStudy()) return;
      if (history.state?.openedStudy) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    });
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
      const link = event.target.closest('a[data-study]');
      if (!link || !ids.includes(link.dataset.study)) return;
      const index = Number(link.dataset.image || 0);
      const id = link.dataset.study;
      event.preventDefault();
      history.pushState({ openedStudy: true, image: index }, '', '#study-' + id);
      display(id, index);
    });
    sync();
  }

  function setupFilters() {
    const filters = document.querySelector('.filters');
    if (!filters) return;
    const matches = {
      all: () => true,
      hosted: item => item.hosted,
      development: item => item.stage !== 'Live',
      passion: item => item.passion,
    };
    const groups = [['all', 'All'], ['hosted', 'Hosted'], ['development', 'In development'], ['passion', 'Passion']];
    filters.innerHTML = groups.map(([key, title]) => {
      const count = Object.values(projects).filter(matches[key]).length;
      return `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${title} <span>${count}</span></button>`;
    }).join('') + '<span class="sr-only" role="status"></span>';
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const chosen = event.target.closest('button');
      if (!chosen) return;
      for (const button of filters.querySelectorAll('button')) button.setAttribute('aria-pressed', button === chosen);
      const shown = ids.filter(id => matches[chosen.dataset.filter](projects[id]));
      for (const row of document.querySelectorAll('[data-project]')) row.hidden = !shown.includes(row.dataset.project);
      filters.querySelector('[role="status"]').textContent = shown.length + (shown.length === 1 ? ' project shown' : ' projects shown');
      filters.dispatchEvent(new CustomEvent('filterchange', { detail: shown }));
    });
  }

  function enterOnScroll() {
    if (!('IntersectionObserver' in window) || reduced.matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced.matches) continue;
        const elements = entry.target.querySelectorAll('[data-enter]');
        elements.forEach((el, i) => {
          el.style.setProperty('--delay', Math.min(i, 4) * 70 + 'ms');
          el.classList.add('entered');
        });
      }
    }, { rootMargin: '0px 0px 18px' });
    for (const group of document.querySelectorAll('[data-reveal]')) observer.observe(group);
  }

  function openSeparately(link) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  setupStudies();
  setupFilters();
  // Keep the comparison toolbar usable when a project points outside the preview.
  if (inPreview) {
    const links = document.querySelectorAll('a[href^="https:"], a[href^="../index.html"]:not([data-study])');
    for (const link of links) openSeparately(link);
  }
  return { projects, ids, asset, studyLink, icon, controls, wrap, swipe, bindSteps, scrollMode, reduced, enterOnScroll };
})();
