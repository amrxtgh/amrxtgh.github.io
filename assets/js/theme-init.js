// Runs in <head> before first paint so the page never flashes the wrong theme.
window.loadTheme = function () {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (saved === null) saved = matchMedia('(prefers-color-scheme: dark)').matches ? 'theme-whitehot' : '';
    document.documentElement.className = saved;
};
loadTheme();
