(() => {
  'use strict';

  class PortfolioBackground extends HTMLElement {
    constructor() {
      super();
      this._prevCapture = 0;
      this._blobEl = null;
      this._rendered = false;
      this._onPointerMove = this._handlePointerMove.bind(this);
    }

    connectedCallback() {
      this.classList.add('block');
      if (!this._rendered) {
        this._render();
        this._rendered = true;
      }
      document.addEventListener('pointermove', this._onPointerMove);
    }

    disconnectedCallback() {
      document.removeEventListener('pointermove', this._onPointerMove);
    }

    _handlePointerMove(event) {
      if (
        !window.PortfolioUtils.isDarkTheme() ||
        !this._blobEl ||
        typeof this._blobEl.animate !== 'function'
      ) {
        return;
      }
      const currTime = Date.now();
      if (currTime - this._prevCapture < 20) {
        return;
      }
      this._prevCapture = currTime;
      this._blobEl.animate(
        {
          left: `${event.clientX}px`,
          top: `${event.clientY}px`
        },
        { duration: 3000, fill: 'forwards' }
      );
    }

    _render() {
      this.textContent = '';

      const layer = document.createElement('div');
      layer.className =
        'fixed inset-0 z-[-99] h-screen w-screen overflow-hidden bg-white dark:bg-slate-800';
      layer.setAttribute('aria-hidden', 'true');

      const darkWrap = document.createElement('div');
      darkWrap.className = 'relative hidden h-full w-full dark:block';

      const blob = document.createElement('div');
      blob.id = 'blob';
      this._blobEl = blob;

      const blur = document.createElement('div');
      blur.id = 'blur';

      darkWrap.appendChild(blob);
      darkWrap.appendChild(blur);

      const lightWrap = document.createElement('div');
      lightWrap.className = 'relative block h-full w-full dark:hidden';

      const circles = document.createElement('ul');
      circles.className = 'circles';
      for (let i = 0; i < 10; i += 1) {
        circles.appendChild(document.createElement('li'));
      }
      lightWrap.appendChild(circles);

      layer.appendChild(darkWrap);
      layer.appendChild(lightWrap);
      this.appendChild(layer);
    }
  }

  if (!customElements.get('portfolio-background')) {
    customElements.define('portfolio-background', PortfolioBackground);
  }
})();
