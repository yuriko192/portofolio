(() => {
  'use strict';

  const DARK = 'dark';
  const LIGHT = 'light';
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function storageGet(key) {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      if (typeof localStorage === 'undefined') {
        return false;
      }
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function createArrowUpRightIcon(className) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('xmlns', SVG_NS);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', className);

    const path1 = document.createElementNS(SVG_NS, 'path');
    path1.setAttribute('d', 'M7 7h10v10');
    const path2 = document.createElementNS(SVG_NS, 'path');
    path2.setAttribute('d', 'M7 17 17 7');

    svg.appendChild(path1);
    svg.appendChild(path2);
    return svg;
  }

  function createSectionHeader(title, badgeText) {
    const header = document.createElement('div');
    header.className = 'mb-6 flex items-baseline justify-between gap-4 border-b border-slate-200/70 pb-3 dark:border-white/10';

    const heading = document.createElement('h2');
    heading.className = 'text-2xl font-bold tracking-tight text-slate-900 dark:text-white';
    heading.textContent = title;

    const badge = document.createElement('span');
    badge.className = 'rounded-full border border-slate-200/80 bg-white/70 px-3 py-0.5 text-xs font-medium text-slate-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300';
    badge.textContent = badgeText;

    header.appendChild(heading);
    header.appendChild(badge);
    return header;
  }

  let isDarkMode = document.documentElement.classList.contains(DARK);

  const themeToggleBtn = document.getElementById('theme-toggle');
  const appEl = document.getElementById('app');
  const blobEl = document.getElementById('blob');
  const subjobsGrid = document.getElementById('subjobs-grid');
  const featuredProjectsEl = document.getElementById('featured-projects');
  const workExperiencesEl = document.getElementById('work-experiences');

  const modalEl = document.getElementById('showcase-modal');
  const modalBannerBg = document.getElementById('modal-banner-bg');
  const modalTitleEl = document.getElementById('modal-title');
  const modalDescEl = document.getElementById('modal-desc');
  const modalMetaEl = document.getElementById('modal-meta');
  const modalCloseBtn = document.getElementById('modal-close');

  function syncThemeUI() {
    document.documentElement.classList.toggle(DARK, isDarkMode);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(isDarkMode));
    }
  }

  function initTheme() {
    const stored = storageGet('theme');
    if (stored === DARK || (stored === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      isDarkMode = true;
    } else {
      isDarkMode = false;
    }
    syncThemeUI();
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      isDarkMode = !isDarkMode;
      storageSet('theme', isDarkMode ? DARK : LIGHT);
      syncThemeUI();
    });
  }

  let prevCapture = 0;
  if (appEl) {
    appEl.addEventListener('pointermove', (event) => {
      if (!isDarkMode || !blobEl || typeof blobEl.animate !== 'function') {
        return;
      }
      const currTime = Date.now();
      if (currTime - prevCapture < 20) {
        return;
      }
      prevCapture = currTime;
      blobEl.animate(
        {
          left: `${event.clientX}px`,
          top: `${event.clientY}px`
        },
        { duration: 3000, fill: 'forwards' }
      );
    });
  }

  let currScrText = null;

  function renderSubjobs() {
    if (!subjobsGrid) {
      return;
    }
    const items = (window.SUBJOBS_DATA || []).map((item) => ({
      spans: item.spans || '',
      icon: item.icon,
      originalDesc: String(item.desc || '').toUpperCase()
    }));

    items.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3.5 shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white/90 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/10${item.spans ? ` ${item.spans}` : ''}`;

      const iconBadge = document.createElement('span');
      iconBadge.className = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100/90 text-xl dark:bg-white/10';
      iconBadge.textContent = item.icon;

      const labelEl = document.createElement('span');
      labelEl.className = 'truncate text-sm font-semibold tracking-wider text-slate-800 dark:text-slate-100';
      labelEl.textContent = item.originalDesc;

      card.appendChild(iconBadge);
      card.appendChild(labelEl);

      card.addEventListener('mouseenter', () => {
        let iteration = 0;

        if (currScrText) {
          clearInterval(currScrText.interval);
          currScrText.labelEl.textContent = currScrText.item.originalDesc;
        }

        const interval = setInterval(() => {
          const scrambled = item.originalDesc
            .split('')
            .map((_, index) => {
              if (index < iteration) {
                return item.originalDesc[index];
              }
              if (index < iteration + 5) {
                return LETTERS[Math.floor(Math.random() * LETTERS.length)];
              }
              return '';
            })
            .join('');

          labelEl.textContent = scrambled;

          if (iteration >= item.originalDesc.length) {
            clearInterval(interval);
            if (currScrText && currScrText.interval === interval) {
              currScrText = null;
            }
          }
          iteration += 1 / 3;
        }, 20);

        currScrText = { idx, interval, labelEl, item };
      });

      card.addEventListener('mouseleave', () => {
        if (currScrText && currScrText.idx === idx) {
          clearInterval(currScrText.interval);
          currScrText = null;
        }
        labelEl.textContent = item.originalDesc;
      });

      subjobsGrid.appendChild(card);
    });
  }

  function openModal(showcase) {
    if (!modalEl || !showcase || !showcase.details) {
      return;
    }

    const details = showcase.details;
    const bannerImage = Array.isArray(details.images) && details.images.length > 0 ? details.images[0] : showcase.image;

    if (modalBannerBg) {
      modalBannerBg.style.backgroundImage = `url('${bannerImage}')`;
    }
    if (modalTitleEl) {
      modalTitleEl.textContent = showcase.title || '';
    }
    if (modalDescEl) {
      modalDescEl.textContent = details.desc || '';
    }

    if (modalMetaEl) {
      modalMetaEl.textContent = '';

      if (details.client && details.client.name) {
        const clientGroup = document.createElement('div');
        const clientHeading = document.createElement('h3');
        clientHeading.className = 'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
        clientHeading.textContent = 'Client';
        clientGroup.appendChild(clientHeading);

        const clientName = document.createElement('p');
        clientName.className = 'mt-1 text-sm font-medium text-slate-900 dark:text-white';
        clientName.textContent = details.client.name;
        clientGroup.appendChild(clientName);

        modalMetaEl.appendChild(clientGroup);
      }

      if (Array.isArray(details.frameworks) && details.frameworks.length > 0) {
        const fwGroup = document.createElement('div');
        const fwHeading = document.createElement('h3');
        fwHeading.className = 'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
        fwHeading.textContent = 'Tech Stack';
        fwGroup.appendChild(fwHeading);

        const fwList = document.createElement('div');
        fwList.className = 'mt-2 flex flex-wrap gap-1.5';

        details.frameworks.forEach((framework) => {
          const fwItem = document.createElement('span');
          fwItem.className = 'rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200';
          fwItem.textContent = framework;
          fwList.appendChild(fwItem);
        });

        fwGroup.appendChild(fwList);
        modalMetaEl.appendChild(fwGroup);
      }

      if (details.showcase && details.showcase.url) {
        const scGroup = document.createElement('div');
        const scHeading = document.createElement('h3');
        scHeading.className = 'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
        scHeading.textContent = 'Showcase';
        scGroup.appendChild(scHeading);

        const link = document.createElement('a');
        link.className = 'mt-2 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300';
        link.href = details.showcase.url;

        const linkText = document.createElement('span');
        linkText.textContent = details.showcase.title || details.showcase.url;
        link.appendChild(linkText);
        link.appendChild(createArrowUpRightIcon('h-4 w-4 shrink-0'));

        scGroup.appendChild(link);
        modalMetaEl.appendChild(scGroup);
      }
    }

    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalEl || modalEl.classList.contains('hidden')) {
      return;
    }
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalEl) {
    modalEl.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) {
        closeModal();
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  function renderProjectsSection(container, title, items) {
    if (!container) {
      return;
    }

    container.appendChild(createSectionHeader(title, `${items.length} projects`));

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3';

    items.forEach((showcase) => {
      const hasDetails = Boolean(showcase.details);
      const card = document.createElement('article');
      card.className = 'group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-white/25 dark:hover:shadow-black/40' +
        (hasDetails ? ' cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400' : '');

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800';

      const img = document.createElement('img');
      img.src = showcase.image || '';
      img.alt = showcase.title || '';
      img.loading = 'lazy';
      img.className = 'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105';
      mediaWrap.appendChild(img);

      const mediaGradient = document.createElement('div');
      mediaGradient.className = 'pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent';
      mediaWrap.appendChild(mediaGradient);

      if (showcase.details && showcase.details.client && showcase.details.client.name) {
        const clientBadge = document.createElement('span');
        clientBadge.className = 'absolute top-3 left-3 max-w-[65%] truncate rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md';
        clientBadge.textContent = showcase.details.client.name;
        mediaWrap.appendChild(clientBadge);
      }

      if (showcase.details && showcase.details.showcase && showcase.details.showcase.url) {
        const playableBadge = document.createElement('span');
        playableBadge.className = 'absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md';

        const dot = document.createElement('span');
        dot.className = 'h-1.5 w-1.5 rounded-full bg-white';
        const label = document.createElement('span');
        label.textContent = 'Playable';

        playableBadge.appendChild(dot);
        playableBadge.appendChild(label);
        mediaWrap.appendChild(playableBadge);
      }

      card.appendChild(mediaWrap);

      const body = document.createElement('div');
      body.className = 'flex flex-1 flex-col p-5';

      const titleRow = document.createElement('div');
      titleRow.className = 'flex items-start justify-between gap-2';

      const cardTitle = document.createElement('h3');
      cardTitle.className = 'text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-slate-700 dark:text-white dark:group-hover:text-teal-200';
      cardTitle.textContent = showcase.title || '';
      titleRow.appendChild(cardTitle);

      if (hasDetails) {
        titleRow.appendChild(
          createArrowUpRightIcon(
            'mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-teal-300'
          )
        );
      }

      body.appendChild(titleRow);

      const descText = document.createElement('p');
      descText.className = 'mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300';
      descText.textContent = showcase.desc || '';
      body.appendChild(descText);

      const frameworks = showcase.details && Array.isArray(showcase.details.frameworks)
        ? showcase.details.frameworks
        : [];
      if (frameworks.length > 0) {
        const tagsRow = document.createElement('div');
        tagsRow.className = 'mt-auto flex flex-wrap items-center gap-1.5 pt-4';

        frameworks.slice(0, 4).forEach((framework) => {
          const tag = document.createElement('span');
          tag.className = 'rounded-full border border-slate-200/90 bg-slate-100/80 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300';
          tag.textContent = framework;
          tagsRow.appendChild(tag);
        });

        if (frameworks.length > 4) {
          const moreTag = document.createElement('span');
          moreTag.className = 'rounded-full border border-slate-200/70 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400';
          moreTag.textContent = `+${frameworks.length - 4}`;
          tagsRow.appendChild(moreTag);
        }

        body.appendChild(tagsRow);
      }

      card.appendChild(body);

      if (hasDetails) {
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${showcase.title || 'project'}`);
        card.addEventListener('click', () => openModal(showcase));
        card.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openModal(showcase);
          }
        });
      }

      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  function renderWorksSection(container, title, items) {
    if (!container) {
      return;
    }

    container.appendChild(createSectionHeader(title, `${items.length} roles`));

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 gap-5 md:grid-cols-2';

    items.forEach((work) => {
      const card = document.createElement('article');
      card.className = 'group flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:flex-row sm:items-center dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-white/25 dark:hover:shadow-black/40';

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'h-28 w-full shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-100 sm:h-24 sm:w-32 dark:border-white/10 dark:bg-slate-800';

      const img = document.createElement('img');
      img.src = work.image || '';
      img.alt = work.title || '';
      img.loading = 'lazy';
      img.className = 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105';
      thumbWrap.appendChild(img);

      const contentWrap = document.createElement('div');
      contentWrap.className = 'min-w-0 flex-1';

      const companyEl = document.createElement('h3');
      companyEl.className = 'text-lg font-bold tracking-tight text-slate-900 dark:text-white';
      companyEl.textContent = work.title || '';
      contentWrap.appendChild(companyEl);

      const rawDesc = String(work.desc || '');
      let role = '';
      let summary = rawDesc;
      if (rawDesc.includes(' - ')) {
        const parts = rawDesc.split(' - ');
        role = parts[0];
        summary = parts.slice(1).join(' - ');
      }

      if (role) {
        const roleBadge = document.createElement('span');
        roleBadge.className = 'mt-1 inline-flex items-center rounded-full border border-slate-200/80 bg-slate-100/90 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300';
        roleBadge.textContent = role;
        contentWrap.appendChild(roleBadge);
      }

      const summaryEl = document.createElement('p');
      summaryEl.className = 'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300';
      summaryEl.textContent = summary;
      contentWrap.appendChild(summaryEl);

      card.appendChild(thumbWrap);
      card.appendChild(contentWrap);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  initTheme();
  renderSubjobs();
  renderProjectsSection(featuredProjectsEl, 'Featured Projects', window.PROJECTS_DATA || []);
  renderWorksSection(workExperiencesEl, 'Work Experiences', window.WORKS_DATA || []);
})();
