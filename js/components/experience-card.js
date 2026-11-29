(() => {
  'use strict';

  class ExperienceCard extends HTMLElement {
    constructor() {
      super();
      this._experience = null;
    }

    get experience() {
      return this._experience;
    }

    set experience(value) {
      this._experience = value || null;
      if (this.isConnected) {
        this._render();
      }
    }

    connectedCallback() {
      this.classList.add('block', 'h-full');
      this._render();
    }

    _render() {
      this.textContent = '';
      if (!this._experience) {
        return;
      }

      const work = this._experience;

      const card = document.createElement('article');
      card.className =
        'group flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-slate-300 sm:flex-row sm:items-center dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-white/25 dark:hover:shadow-black/40';

      const thumbWrap = document.createElement('div');
      thumbWrap.className =
        'h-28 w-full shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-100 sm:h-24 sm:w-32 dark:border-white/10 dark:bg-slate-800';

      const img = document.createElement('img');
      img.src = work.image || '';
      img.alt = work.title || '';
      img.loading = 'lazy';
      img.className =
        'h-full w-full object-cover object-top transition-transform duration-500';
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
        roleBadge.className =
          'mt-1 inline-flex items-center rounded-full border border-slate-200/80 bg-slate-100/90 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300';
        roleBadge.textContent = role;
        contentWrap.appendChild(roleBadge);
      }

      const summaryEl = document.createElement('p');
      summaryEl.className = 'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300';
      summaryEl.textContent = summary;
      contentWrap.appendChild(summaryEl);

      card.appendChild(thumbWrap);
      card.appendChild(contentWrap);
      this.appendChild(card);
    }
  }

  if (!customElements.get('experience-card')) {
    customElements.define('experience-card', ExperienceCard);
  }
})();
