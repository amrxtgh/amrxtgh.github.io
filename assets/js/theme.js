(function () {
    var themes = [
        ['', 'CRT::STANDARD'],
        ['theme-phosphor', 'NVG::PHOSPHOR'],
        ['theme-amber', 'P3::AMBER'],
        ['theme-red', 'THREAT::RED'],
        ['theme-blue', 'SONAR::BLUE'],
        ['theme-whitehot', 'THERMAL::WHITE']
    ];
    var root = document.documentElement;

    function index() {
        for (var i = 0; i < themes.length; i++) if (themes[i][0] === root.className) return i;
        return 0;
    }

    function render() {
        document.querySelectorAll('[data-theme-label]').forEach(function (el) {
            el.textContent = themes[index()][1];
        });
        document.querySelector('meta[name=theme-color]').content =
            getComputedStyle(root).getPropertyValue('--bg').trim();
    }

    function sync() { loadTheme(); render(); }

    document.querySelectorAll('[data-theme-cycle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            root.className = themes[(index() + 1) % themes.length][0];
            try { localStorage.setItem('theme', root.className); } catch (e) {}
            render();
        });
    });

    // keep other tabs, and pages restored by the back button, on the current theme
    addEventListener('storage', sync);
    addEventListener('pageshow', function (e) { if (e.persisted) sync(); });

    render();
})();
