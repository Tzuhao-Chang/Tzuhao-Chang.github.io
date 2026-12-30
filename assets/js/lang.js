(function () {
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

    function syncTitles(lang) {
        var nodes = document.querySelectorAll('[data-title-en][data-title-zh]');
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            var text = el.getAttribute('data-title-' + lang);
            if (!text) continue;
            if (el.getAttribute('data-toggle') === 'tooltip') {
                el.setAttribute('data-original-title', text);
                if (el.hasAttribute('title') && el.getAttribute('title') !== '') {
                    el.setAttribute('title', text);
                }
            } else {
                el.setAttribute('title', text);
                el.setAttribute('aria-label', text);
            }
        }
    }

    function applyLanguage(lang, persist) {
        lang = lang === 'zh' ? 'zh' : 'en';
        document.documentElement.setAttribute('data-lang', lang);
        document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

        if (persist) {
            try {
                localStorage.setItem('site-lang', lang);
            } catch (e) {}
        }

        if (document.body) {
            var titleAttr = document.body.getAttribute('data-title-' + lang);
            if (titleAttr) {
                document.title = titleAttr;
            }
        }

        var options = document.querySelectorAll('.lang-option');
        for (var i = 0; i < options.length; i++) {
            if (options[i].getAttribute('data-set-lang') === lang) {
                options[i].classList.add('active');
            } else {
                options[i].classList.remove('active');
            }
        }

        syncTitles(lang);

        if (window.requestAnimationFrame) {
            window.requestAnimationFrame(relayoutMasonry);
        } else {
            relayoutMasonry();
        }
    }

    function init() {
        var initialLang = document.documentElement.getAttribute('data-lang') || 'en';
        applyLanguage(initialLang, false);

        document.addEventListener('click', function (e) {
            var target = e.target;
            while (target && target !== document) {
                if (target.classList && target.classList.contains('lang-option')) {
                    e.preventDefault();
                    var selected = target.getAttribute('data-set-lang');
                    applyLanguage(selected, true);
                    return;
                }
                target = target.parentNode;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.addEventListener('load', function () {
        var currentLang = document.documentElement.getAttribute('data-lang') || 'en';
        syncTitles(currentLang);
        relayoutMasonry();
    });
})();
