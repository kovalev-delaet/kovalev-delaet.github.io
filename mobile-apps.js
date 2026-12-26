(() => {
  'use strict';
  const root = document.getElementById('mobile-apps');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[data-kd-app-tab]')];
  const panes = [...root.querySelectorAll('[data-kd-app-pane]')];
  if (tabs.length !== 3 || panes.length !== 3) return;
  const allowed = new Set(panes.map(pane => pane.dataset.kdAppPane));
  function show(name, focusTab = false) {
    if (!allowed.has(name)) return;
    tabs.forEach(tab => {
      const active = tab.dataset.kdAppTab === name;
      tab.setAttribute('aria-pressed', String(active));
      if (active && focusTab) tab.focus({ preventScroll: true });
    });
    panes.forEach(pane => {
      const active = pane.dataset.kdAppPane === name;
      pane.hidden = !active;
      if (active) pane.scrollTop = 0;
    });
  }
  root.addEventListener('click', event => {
    const tab = event.target.closest('[data-kd-app-tab]');
    const go = event.target.closest('[data-kd-app-go]');
    if (tab && root.contains(tab)) show(tab.dataset.kdAppTab);
    else if (go && root.contains(go)) {
      if (go.hasAttribute('data-kd-app-choose')) {
        const name = go.querySelector('strong')?.textContent;
        const bookedName = root.querySelector('[data-kd-app-booked-name]');
        if (name && bookedName) bookedName.textContent = name;
      }
      show(go.dataset.kdAppGo, true);
    }
  });
  show('home');
})();
