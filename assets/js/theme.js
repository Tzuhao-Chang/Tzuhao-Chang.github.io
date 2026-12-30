(function () {
    var mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function resolveTheme(pref) {
        if (pref === 'light' || pref === 'dark') return pref;
        return (mediaQuery && mediaQuery.matches) ? 'dark' : 'light';
    }

    function relayoutMasonry() {
        if (typeof Masonry === 'undefined') return;
        var grids = document.querySelectorAll('[data-masonry], .grid');
        for (var i = 0; i < grids.length; i++) {
            var msnry = Masonry.data(grids[i]);
            if (msnry) {
                msnry.layout();
            }
        }
    }

    function applyTheme(pref, persist) {
        if (pref !== 'light' && pref !== 'dark' && pref !== 'system') {
            pref = 'system';
        }
        var resolved = resolveTheme(pref);
        document.documentElement.setAttribute('data-theme-pref', pref);
        document.documentElement.setAttribute('data-theme', resolved);

        if (persist) {
            try {
                localStorage.setItem('site-theme', pref);
            } catch (e) {}
        }

        var options = document.querySelectorAll('.theme-option');
        for (var i = 0; i < options.length; i++) {
            if (options[i].getAttribute('data-set-theme') === pref) {
                options[i].classList.add('active');
            } else {
                options[i].classList.remove('active');
            }
        }

        if (window.requestAnimationFrame) {
            window.requestAnimationFrame(relayoutMasonry);
        } else {
            relayoutMasonry();
        }
    }

    function init() {
        var initialPref = document.documentElement.getAttribute('data-theme-pref') || 'system';
        applyTheme(initialPref, false);

        document.addEventListener('click', function (e) {
            var target = e.target;
            while (target && target !== document) {
                if (target.classList) {
                    if (target.classList.contains('theme-quick-toggle')) {
                        e.preventDefault();
                        var current = document.documentElement.getAttribute('data-theme') || 'light';
                        applyTheme(current === 'dark' ? 'light' : 'dark', true);
                        return;
                    }
                    if (target.classList.contains('theme-option')) {
                        e.preventDefault();
                        var selected = target.getAttribute('data-set-theme');
                        applyTheme(selected, true);
                        return;
                    }
                }
                target = target.parentNode;
            }
        });

        if (mediaQuery) {
            var onSystemChange = function () {
                var currentPref = document.documentElement.getAttribute('data-theme-pref') || 'system';
                if (currentPref === 'system') {
                    applyTheme('system', false);
                }
            };
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', onSystemChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(onSystemChange);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
