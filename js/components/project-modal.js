(() => {
  'use strict';

  class ProjectModal extends HTMLElement {
    constructor() {
      super();
      this._modalEl = null;
      this._bannerBgEl = null;
      this._titleEl = null;
      this._descEl = null;
      this._metaEl = null;
      this._rendered = false;
      this._onKeyDown = (event) => {
        if (event.key === 'Escape') {
          this.close();
        }
      };
    }

    connectedCallback() {
      this.classList.add('block');
      if (!this._rendered) {
        this._render();
        this._rendered = true;
      }
      document.addEventListener('keydown', this._onKeyDown);
    }

    disconnectedCallback() {
      document.removeEventListener('keydown', this._onKeyDown);
      document.body.style.overflow = '';
    }

    open(showcase) {
      if (!this._modalEl || !showcase || !showcase.details) {
        return;
      }

      const details = showcase.details;
      const bannerImage =
        Array.isArray(details.images) && details.images.length > 0
          ? details.images[0]
          : showcase.image;

      if (this._bannerBgEl) {
        this._bannerBgEl.style.backgroundImage = `url('${bannerImage}')`;
      }
      if (this._titleEl) {
        this._titleEl.textContent = showcase.title || '';
      }
      if (this._descEl) {
        this._descEl.textContent = details.desc || '';
      }

      if (this._metaEl) {
        this._metaEl.textContent = '';

        if (details.client && details.client.name) {
          const clientGroup = document.createElement('div');
          clientGroup.className = 'min-[350px]:col-span-2 md:col-span-1';
          const clientHeading = document.createElement('h3');
          clientHeading.className =
            'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
          clientHeading.textContent = 'Client';
          clientGroup.appendChild(clientHeading);

          const clientName = document.createElement('p');
          clientName.className = 'mt-1 text-sm font-medium text-slate-900 dark:text-white';
          clientName.textContent = details.client.name;
          clientGroup.appendChild(clientName);

          this._metaEl.appendChild(clientGroup);
        }

        if (Array.isArray(details.frameworks) && details.frameworks.length > 0) {
          const fwGroup = document.createElement('div');
          fwGroup.className = 'min-[350px]:col-span-2 md:col-span-1';
          const fwHeading = document.createElement('h3');
          fwHeading.className =
            'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
          fwHeading.textContent = 'Tech Stack';
          fwGroup.appendChild(fwHeading);

          const fwList = document.createElement('div');
          fwList.className = 'mt-2 flex flex-wrap gap-1.5';

          details.frameworks.forEach((framework) => {
            const fwItem = document.createElement('span');
            fwItem.className =
              'rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200';
            fwItem.textContent = framework;
            fwList.appendChild(fwItem);
          });

          fwGroup.appendChild(fwList);
          this._metaEl.appendChild(fwGroup);
        }

        if (details.showcase && details.showcase.url) {
          const scGroup = document.createElement('div');
          scGroup.className = 'min-[350px]:flex min-[350px]:flex-col min-[350px]:items-start md:block';
          const scHeading = document.createElement('h3');
          scHeading.className =
            'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
          scHeading.textContent = 'Showcase';
          scGroup.appendChild(scHeading);

          const link = document.createElement('a');
          link.className =
            'mt-2 flex w-full items-center justify-center min-[350px]:inline-flex min-[350px]:w-auto min-[350px]:flex-1 gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300';
          link.href = details.showcase.url;

          const linkText = document.createElement('span');
          linkText.textContent = details.showcase.title || details.showcase.url;
          link.appendChild(linkText);
          link.appendChild(
            window.PortfolioUtils.createArrowUpRightIcon('h-4 w-4 shrink-0')
          );

          scGroup.appendChild(link);
          this._metaEl.appendChild(scGroup);
        }

        if (details.repository && details.repository.url) {
          const repoGroup = document.createElement('div');
          repoGroup.className = 'min-[350px]:flex min-[350px]:flex-col min-[350px]:items-start md:block';
          const repoHeading = document.createElement('h3');
          repoHeading.className =
            'text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400';
          repoHeading.textContent = 'Source Code';
          repoGroup.appendChild(repoHeading);

          const repoLink = document.createElement('a');
          repoLink.className =
            'mt-2 flex w-full items-center justify-center min-[350px]:inline-flex min-[350px]:w-auto min-[350px]:flex-1 gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10';
          repoLink.href = details.repository.url;
          repoLink.target = '_blank';
          repoLink.rel = 'noopener noreferrer';

          const repoText = document.createElement('span');
          repoText.textContent = details.repository.title || details.repository.url;
          repoLink.appendChild(repoText);
          repoLink.appendChild(
            window.PortfolioUtils.createArrowUpRightIcon('h-4 w-4 shrink-0')
          );

          repoGroup.appendChild(repoLink);
          this._metaEl.appendChild(repoGroup);
        }
      }

      this._modalEl.classList.remove('hidden');
      this._modalEl.classList.add('flex');
      this._modalEl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    close() {
      if (!this._modalEl || this._modalEl.classList.contains('hidden')) {
        return;
      }
      this._modalEl.classList.add('hidden');
      this._modalEl.classList.remove('flex');
      this._modalEl.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    _render() {
      this.textContent = '';

      const backdrop = document.createElement('div');
      backdrop.id = 'showcase-modal';
      backdrop.className =
        'fixed inset-0 z-50 hidden h-screen w-screen items-center justify-center bg-black/70 p-4 backdrop-blur-md';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.setAttribute('aria-labelledby', 'modal-title');
      backdrop.addEventListener('click', (event) => {
        if (event.target === event.currentTarget) {
          this.close();
        }
      });

      const panel = document.createElement('div');
      panel.className =
        'relative z-50 flex min-h-[78vh] max-h-[92vh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95';

      const banner = document.createElement('div');
      banner.className =
        'relative h-72 w-full shrink-0 overflow-hidden bg-slate-200 sm:h-96 dark:bg-slate-800';

      const bannerBg = document.createElement('div');
      bannerBg.id = 'modal-banner-bg';
      bannerBg.className = 'absolute inset-0 bg-cover bg-top bg-no-repeat';

      const gradient = document.createElement('div');
      gradient.className =
        'pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent';

      const closeWrap = document.createElement('div');
      closeWrap.className = 'absolute top-4 right-4 z-10';

      const closeBtn = document.createElement('button');
      closeBtn.id = 'modal-close';
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Close modal');
      closeBtn.className =
        'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/65';
      closeBtn.appendChild(window.PortfolioUtils.createCloseIcon());
      closeBtn.addEventListener('click', () => this.close());
      closeWrap.appendChild(closeBtn);

      banner.appendChild(bannerBg);
      banner.appendChild(gradient);
      banner.appendChild(closeWrap);

      const body = document.createElement('div');
      body.className = 'grid flex-1 grid-cols-1 gap-6 p-8 pb-32 md:p-6 md:grid-cols-3 ';

      const mainCol = document.createElement('div');
      mainCol.className = 'md:col-span-2';

      const titleEl = document.createElement('h2');
      titleEl.id = 'modal-title';
      titleEl.className =
        'mb-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white';

      const descEl = document.createElement('p');
      descEl.id = 'modal-desc';
      descEl.className =
        'text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300';

      mainCol.appendChild(titleEl);
      mainCol.appendChild(descEl);

      const metaEl = document.createElement('aside');
      metaEl.id = 'modal-meta';
      metaEl.className =
        'grid grid-cols-1 content-start min-[350px]:grid-cols-2 gap-5 border-t border-slate-200/80 pt-5 md:grid-cols-1 md:border-t-0 md:border-l md:pt-0 md:pl-6 dark:border-white/10';

      body.appendChild(mainCol);
      body.appendChild(metaEl);

      panel.appendChild(banner);
      panel.appendChild(body);
      backdrop.appendChild(panel);
      this.appendChild(backdrop);

      this._modalEl = backdrop;
      this._bannerBgEl = bannerBg;
      this._titleEl = titleEl;
      this._descEl = descEl;
      this._metaEl = metaEl;
    }
  }

  if (!customElements.get('project-modal')) {
    customElements.define('project-modal', ProjectModal);
  }
})();
