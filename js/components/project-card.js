(() => {
  'use strict';

  class ProjectCard extends HTMLElement {
    constructor() {
      super();
      this._project = null;
    }

    get project() {
      return this._project;
    }

    set project(value) {
      this._project = value || null;
      if (this.isConnected) {
        this._render();
      }
    }

    connectedCallback() {
      this.classList.add('block', 'h-full');
      this._render();
    }

    _selectProject() {
      if (!this._project || !this._project.details) {
        return;
      }
      this.dispatchEvent(
        new CustomEvent('project-select', {
          bubbles: true,
          composed: true,
          detail: { project: this._project }
        })
      );
    }

    _render() {
      this.textContent = '';
      if (!this._project) {
        return;
      }

      const showcase = this._project;
      const hasDetails = Boolean(showcase.details);

      const card = document.createElement('article');
      card.className =
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-white/25 dark:hover:shadow-black/40' +
        (hasDetails
          ? ' cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400'
          : '');

      const mediaWrap = document.createElement('div');
      mediaWrap.className =
        'relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800';

      const img = document.createElement('img');
      img.src = showcase.image || '';
      img.alt = showcase.title || '';
      img.loading = 'lazy';
      img.className =
        'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105';
      mediaWrap.appendChild(img);

      const mediaGradient = document.createElement('div');
      mediaGradient.className =
        'pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent';
      mediaWrap.appendChild(mediaGradient);

      if (showcase.details && showcase.details.client && showcase.details.client.name) {
        const clientBadge = document.createElement('span');
        clientBadge.className =
          'absolute top-3 left-3 max-w-[65%] truncate rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md';
        clientBadge.textContent = showcase.details.client.name;
        mediaWrap.appendChild(clientBadge);
      }

      if (showcase.details && showcase.details.showcase && showcase.details.showcase.url) {
        const playableBadge = document.createElement('span');
        playableBadge.className =
          'absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md';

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
      cardTitle.className =
        'text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-slate-700 dark:text-white dark:group-hover:text-teal-200';
      cardTitle.textContent = showcase.title || '';
      titleRow.appendChild(cardTitle);

      if (hasDetails) {
        titleRow.appendChild(
          window.PortfolioUtils.createArrowUpRightIcon(
            'mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-teal-300'
          )
        );
      }

      body.appendChild(titleRow);

      const descText = document.createElement('p');
      descText.className =
        'mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300';
      descText.textContent = showcase.desc || '';
      body.appendChild(descText);

      const frameworks =
        showcase.details && Array.isArray(showcase.details.frameworks)
          ? showcase.details.frameworks
          : [];
      if (frameworks.length > 0) {
        const tagsRow = document.createElement('div');
        tagsRow.className = 'mt-auto flex flex-wrap items-center gap-1.5 pt-4';

        frameworks.slice(0, 4).forEach((framework) => {
          const tag = document.createElement('span');
          tag.className =
            'rounded-full border border-slate-200/90 bg-slate-100/80 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300';
          tag.textContent = framework;
          tagsRow.appendChild(tag);
        });

        if (frameworks.length > 4) {
          const moreTag = document.createElement('span');
          moreTag.className =
            'rounded-full border border-slate-200/70 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400';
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
        card.addEventListener('click', () => this._selectProject());
        card.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this._selectProject();
          }
        });
      }

      this.appendChild(card);
    }
  }

  if (!customElements.get('project-card')) {
    customElements.define('project-card', ProjectCard);
  }
})();
