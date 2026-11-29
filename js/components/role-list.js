(() => {
  'use strict';

  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  class RoleList extends HTMLElement {
    static get observedAttributes() {
      return ['data-source'];
    }

    constructor() {
      super();
      this._items = null;
      this._currScrText = null;
    }

    get items() {
      if (this._items !== null) {
        return this._items;
      }
      const source = this.getAttribute('data-source') || 'SUBJOBS_DATA';
      return Array.isArray(window[source]) ? window[source] : [];
    }

    set items(value) {
      this._items = Array.isArray(value) ? value : [];
      if (this.isConnected) {
        this._render();
      }
    }

    connectedCallback() {
      this.classList.add('block');
      this._render();
    }

    disconnectedCallback() {
      this._clearActiveScramble(false);
    }

    attributeChangedCallback() {
      if (this.isConnected && this._items === null) {
        this._render();
      }
    }

    _clearActiveScramble(restoreText) {
      if (this._currScrText) {
        clearInterval(this._currScrText.interval);
        if (restoreText && this._currScrText.labelEl) {
          this._currScrText.labelEl.textContent = this._currScrText.originalDesc;
        }
        this._currScrText = null;
      }
    }

    _render() {
      this._clearActiveScramble(false);
      this.textContent = '';

      const section = document.createElement('section');
      section.id = 'subjobs-grid';
      section.className = 'my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4';
      section.setAttribute('aria-label', 'Roles');

      const normalized = this.items.map((item) => ({
        spans: item.spans || '',
        icon: item.icon || '',
        originalDesc: String(item.desc || '').toUpperCase()
      }));

      normalized.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/20 px-4 py-3.5 shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white/90 hover:shadow-md dark:border-white/10 dark:bg-black/10 dark:hover:border-white/20 dark:hover:bg-black/30${
          item.spans ? ` ${item.spans}` : ''
        }`;

        const iconBadge = document.createElement('span');
        iconBadge.className =
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100/90 text-xl dark:bg-white/10';
        iconBadge.textContent = item.icon;

        const labelEl = document.createElement('span');
        labelEl.className =
          'truncate text-sm font-semibold tracking-wider text-slate-800 dark:text-slate-100';
        labelEl.textContent = item.originalDesc;

        card.appendChild(iconBadge);
        card.appendChild(labelEl);

        card.addEventListener('mouseenter', () => {
          let iteration = 0;
          this._clearActiveScramble(true);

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
              if (this._currScrText && this._currScrText.interval === interval) {
                this._currScrText = null;
              }
            }
            iteration += 1 / 3;
          }, 20);

          this._currScrText = {
            idx,
            interval,
            labelEl,
            originalDesc: item.originalDesc
          };
        });

        card.addEventListener('mouseleave', () => {
          if (this._currScrText && this._currScrText.idx === idx) {
            clearInterval(this._currScrText.interval);
            this._currScrText = null;
          }
          labelEl.textContent = item.originalDesc;
        });

        section.appendChild(card);
      });

      this.appendChild(section);
    }
  }

  if (!customElements.get('role-list')) {
    customElements.define('role-list', RoleList);
  }
})();
