(() => {
  'use strict';

  class ProjectList extends HTMLElement {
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
      const source = this.getAttribute('data-source') || 'PROJECTS_DATA';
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

      const title = this.getAttribute('title') || 'Featured Projects';
      const items = this.items;

      const section = document.createElement('section');
      section.id = 'featured-projects';
      section.className = 'mt-14';
      section.appendChild(
        window.PortfolioUtils.createSectionHeader(title, `${items.length} projects`)
      );

      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3';

      items.forEach((showcase) => {
        const card = document.createElement('project-card');
        card.project = showcase;
        grid.appendChild(card);
      });

      section.appendChild(grid);
      this.appendChild(section);
    }
  }

  if (!customElements.get('project-list')) {
    customElements.define('project-list', ProjectList);
  }
})();
