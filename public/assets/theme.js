try {
  const saved = localStorage.getItem('maspic-theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {}
