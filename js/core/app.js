const IT = window.IT || {};
IT.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    IT.router.init();
  },
  applyTheme() {
    let t = IT.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = IT.storage.getSettings(); s.theme = theme; IT.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    IT.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for InvoiceTrack' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    IT.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    IT.utils.toast('Sample data loaded', 'success');
    IT.router.navigate('dashboard');
  }
};
window.IT = IT;
