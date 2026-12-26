document.addEventListener('DOMContentLoaded', () => {
  IT.router.register('dashboard', el => IT.modules.dashboard.render(el));
  IT.router.register('items', el => IT.modules.items.render(el));
  IT.router.register('logs', el => IT.modules.logs.render(el));
  IT.router.register('settings', el => IT.modules.settings.render(el));
  IT.app.init();
});
