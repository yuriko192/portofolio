(() => {
  'use strict';

  class PortfolioNavbar extends HTMLElement {
    static get observedAttributes() {
      return ['brand', 'github-url', 'cv-url'];
    }

    constructor() {
      super();
      this._toggleBtn = null;
      this._onThemeChange = this._syncThemeButton.bind(this);
    }

    connectedCallback() {
      this.classList.add('block');
      this._render();
      window.addEventListener('theme-change', this._onThemeChange);
    }

    disconnectedCallback() {
      window.removeEventListener('theme-change', this._onThemeChange);
    }

    attributeChangedCallback() {
      if (this.isConnected) {
        this._render();
      }
    }

    _syncThemeButton() {
      if (this._toggleBtn) {
        this._toggleBtn.setAttribute(
          'aria-pressed',
          String(window.PortfolioUtils.isDarkTheme())
        );
      }
    }

    _render() {
      const brand = this.getAttribute('brand') || 'IVAN.W';
      const githubUrl = this.getAttribute('github-url') || '#';
      const cvUrl = this.getAttribute('cv-url') || '#';

      this.textContent = '';

      const header = document.createElement('header');
      header.className = 'my-4 flex items-center';

      const brandWrap = document.createElement('div');
      brandWrap.className = 'flex grow items-center font-bold';
      const brandSpan = document.createElement('span');
      brandSpan.textContent = brand;
      brandWrap.appendChild(brandSpan);

      const actions = document.createElement('div');
      actions.className = 'flex items-center';

      const githubLink = document.createElement('a');
      githubLink.href = githubUrl;
      githubLink.className =
        'mx-4 flex items-center gap-2 rounded-lg border border-black bg-transparent px-3 py-1 text-black transition hover:bg-slate-800 hover:text-slate-300 hover:shadow-sm dark:border-white dark:text-white dark:hover:bg-slate-300 dark:hover:text-slate-700';
      githubLink.appendChild(window.PortfolioUtils.createGithubIcon());
      githubLink.appendChild(document.createTextNode(' Github'));

      const cvLink = document.createElement('a');
      cvLink.href = cvUrl;
      cvLink.className =
        'mr-4 inline-flex items-center rounded-lg bg-slate-800 px-3 py-1 text-white shadow-lg transition hover:bg-slate-600 hover:shadow-sm dark:bg-slate-300 dark:font-semibold dark:text-black dark:shadow-slate-500 dark:hover:bg-slate-400';
      cvLink.textContent = 'Get CV';

      const toggleBtn = document.createElement('button');
      toggleBtn.id = 'theme-toggle';
      toggleBtn.type = 'button';
      toggleBtn.setAttribute('aria-label', 'Toggle dark mode');
      toggleBtn.setAttribute('aria-pressed', String(window.PortfolioUtils.isDarkTheme()));
      toggleBtn.className =
        'inline-flex h-8 w-14 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-transparent p-0 transition-transform duration-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800';

      const iconsWrap = document.createElement('div');
      iconsWrap.className = 'relative flex translate-x-1 transition-all dark:translate-x-0';
      iconsWrap.appendChild(
        window.PortfolioUtils.createMoonIcon(
          'h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100'
        )
      );
      iconsWrap.appendChild(
        window.PortfolioUtils.createSunIcon(
          'h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0'
        )
      );
      toggleBtn.appendChild(iconsWrap);

      toggleBtn.addEventListener('click', () => {
        window.PortfolioUtils.applyTheme(!window.PortfolioUtils.isDarkTheme(), true);
      });

      this._toggleBtn = toggleBtn;

      actions.appendChild(githubLink);
      actions.appendChild(cvLink);
      actions.appendChild(toggleBtn);

      header.appendChild(brandWrap);
      header.appendChild(actions);
      this.appendChild(header);
    }
  }

  if (!customElements.get('portfolio-navbar')) {
    customElements.define('portfolio-navbar', PortfolioNavbar);
  }
})();
