(() => {
  'use strict';

  class ExperienceList extends HTMLElement {
    static get observedAttributes() {
      return ['title', 'data-source'];
    }

    constructor() {
      super();
      this._items = null;
    }

    get items() {
      if (this._items !== null) {
        return this._items;
      }
      const source = this.getAttribute('data-source') || 'WORKS_DATA';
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

    attributeChangedCallback() {
      if (this.isConnected) {
        this._render();
      }
    }

    _render() {
      this.textContent = '';

      const title = this.getAttribute('title') || 'Work Experiences';
      const items = this.items;

      const section = document.createElement('section');
      section.id = 'work-experiences';
      section.className = 'mt-14';
      section.appendChild(
        window.PortfolioUtils.createSectionHeader(title, null)
      );

      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-1 gap-5 md:grid-cols-2';

      items.forEach((work) => {
        const card = document.createElement('experience-card');
        card.experience = work;
        grid.appendChild(card);
      });

      section.appendChild(grid);
      this.appendChild(section);
    }
  }

  if (!customElements.get('experience-list')) {
    customElements.define('experience-list', ExperienceList);
  }
})();
