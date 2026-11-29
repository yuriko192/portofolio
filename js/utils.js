(() => {
  'use strict';

  const DARK = 'dark';
  const LIGHT = 'light';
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

  function isDarkTheme() {
    return document.documentElement.classList.contains(DARK);
  }

  function applyTheme(isDark, persist = true) {
    document.documentElement.classList.toggle(DARK, Boolean(isDark));
    if (persist) {
      storageSet('theme', isDark ? DARK : LIGHT);
    }
    window.dispatchEvent(
      new CustomEvent('theme-change', {
        detail: {isDark: Boolean(isDark)}
      })
    );
  }

  function initTheme() {
    const stored = storageGet('theme');
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored === DARK || (stored === null && Boolean(prefersDark));
    applyTheme(isDark, false);
  }

  function createSvg(attrs, children) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    Object.entries(attrs || {}).forEach(([key, value]) => {
      svg.setAttribute(key, String(value));
    });
    (children || []).forEach(({tag, attrs: childAttrs}) => {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(childAttrs || {}).forEach(([key, value]) => {
        node.setAttribute(key, String(value));
      });
      svg.appendChild(node);
    });
    return svg;
  }

  function createGithubIcon() {
    return createSvg(
      {
        xmlns: SVG_NS,
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true'
      },
      [
        {
          tag: 'path',
          attrs: {
            d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4'
          }
        },
        {
          tag: 'path',
          attrs: {d: 'M9 18c-4.51 2-5-2-7-2'}
        }
      ]
    );
  }

  function createMoonIcon(className) {
    return createSvg(
      {
        xmlns: SVG_NS,
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
        class: className || ''
      },
      [{tag: 'path', attrs: {d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'}}]
    );
  }

  function createSunIcon(className) {
    return createSvg(
      {
        xmlns: SVG_NS,
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
        class: className || ''
      },
      [
        {tag: 'circle', attrs: {cx: 12, cy: 12, r: 4}},
        {tag: 'path', attrs: {d: 'M12 2v2'}},
        {tag: 'path', attrs: {d: 'M12 20v2'}},
        {tag: 'path', attrs: {d: 'm4.93 4.93 1.41 1.41'}},
        {tag: 'path', attrs: {d: 'm17.66 17.66 1.41 1.41'}},
        {tag: 'path', attrs: {d: 'M2 12h2'}},
        {tag: 'path', attrs: {d: 'M20 12h2'}},
        {tag: 'path', attrs: {d: 'm6.34 17.66-1.41 1.41'}},
        {tag: 'path', attrs: {d: 'm19.07 4.93-1.41 1.41'}}
      ]
    );
  }

  function createCloseIcon() {
    return createSvg(
      {
        xmlns: SVG_NS,
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true'
      },
      [
        {tag: 'path', attrs: {d: 'M18 6 6 18'}},
        {tag: 'path', attrs: {d: 'm6 6 12 12'}}
      ]
    );
  }

  function createArrowUpRightIcon(className) {
    return createSvg(
      {
        xmlns: SVG_NS,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
        class: className || ''
      },
      [
        {tag: 'path', attrs: {d: 'M7 7h10v10'}},
        {tag: 'path', attrs: {d: 'M7 17 17 7'}}
      ]
    );
  }

  function createSectionHeader(title, badgeText) {
    const header = document.createElement('div');
    header.className =
      'mb-6 flex items-baseline justify-between gap-4 border-b border-slate-200/70 pb-3 dark:border-white/10';

    const heading = document.createElement('h2');
    heading.className = 'text-2xl font-bold tracking-tight text-slate-900 dark:text-white';
    heading.textContent = title;
    header.appendChild(heading);

    if (badgeText != null) {
      const badge = document.createElement('span');
      badge.className =
        'rounded-full border border-slate-200/80 bg-white/70 px-3 py-0.5 text-xs font-medium text-slate-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300';
      badge.textContent = badgeText;
      header.appendChild(badge);
    }

    return header;
  }

  window.PortfolioUtils = {
    storageGet,
    storageSet,
    isDarkTheme,
    applyTheme,
    initTheme,
    createSvg,
    createGithubIcon,
    createMoonIcon,
    createSunIcon,
    createCloseIcon,
    createArrowUpRightIcon,
    createSectionHeader
  };
})();
