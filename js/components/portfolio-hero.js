(() => {
  'use strict';

  class PortfolioHero extends HTMLElement {
    static get observedAttributes() {
      return ['name', 'avatar', 'subtitle'];
    }

    constructor() {
      super();
      this._bio = undefined;
    }

    connectedCallback() {
      this.classList.add('block');
      if (this._bio === undefined) {
        this._bio = this.textContent.trim();
      }
      this._render();
    }

    attributeChangedCallback() {
      if (this.isConnected && this._bio !== undefined) {
        this._render();
      }
    }

    _render() {
      const name = this.getAttribute('name') || '';
      const avatar = this.getAttribute('avatar') || '';
      const subtitle = this.getAttribute('subtitle') || '';

      this.textContent = '';

      const section = document.createElement('section');
      section.className = 'flex flex-col py-5 align-middle sm:flex-row';

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'm-auto mb-8 shrink-0 px-8';

      const img = document.createElement('img');
      img.className = 'aspect-square w-full max-w-[32rem] rounded-full';
      img.src = avatar;
      img.alt = name.toLowerCase() || 'profile picture';
      avatarWrap.appendChild(img);

      const content = document.createElement('div');
      content.className = 'my-auto sm:pr-32';

      const h1 = document.createElement('h1');
      h1.className = 'mb-4 text-justify text-6xl font-bold';
      h1.textContent = name;

      const subtitleEl = document.createElement('p');
      subtitleEl.className = 'mb-4 text-2xl';
      subtitleEl.textContent = subtitle;

      const bioEl = document.createElement('p');
      bioEl.className = 'text-justify text-base';
      bioEl.textContent = this._bio || '';

      content.appendChild(h1);
      content.appendChild(subtitleEl);
      content.appendChild(bioEl);

      section.appendChild(avatarWrap);
      section.appendChild(content);
      this.appendChild(section);
    }
  }

  if (!customElements.get('portfolio-hero')) {
    customElements.define('portfolio-hero', PortfolioHero);
  }
})();
