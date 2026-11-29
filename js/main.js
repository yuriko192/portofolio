(() => {
  'use strict';

  window.PortfolioUtils.initTheme();

  document.addEventListener('project-select', (event) => {
    const modal = document.querySelector('project-modal');
    if (modal && event.detail && event.detail.project) {
      modal.open(event.detail.project);
    }
  });
})();
