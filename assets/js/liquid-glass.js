(function () {
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function attachGlassSheen() {
        var surfaces = document.querySelectorAll('.card, div.bg-white.rounded-xl, .modal-content');
        for (var i = 0; i < surfaces.length; i++) {
            (function (el) {
                var rafId = null;
                var nextX = 0;
                var nextY = 0;

                el.addEventListener('pointerenter', function () {
                    el.classList.add('glass-hovered');
                });

                el.addEventListener('pointerleave', function () {
                    el.classList.remove('glass-hovered');
                });

                el.addEventListener('pointermove', function (e) {
                    var rect = el.getBoundingClientRect();
                    nextX = e.clientX - rect.left;
                    nextY = e.clientY - rect.top;
                    if (rafId !== null) return;
                    rafId = window.requestAnimationFrame(function () {
                        el.style.setProperty('--mx', nextX.toFixed(1) + 'px');
                        el.style.setProperty('--my', nextY.toFixed(1) + 'px');
                        rafId = null;
                    });
                }, { passive: true });
            })(surfaces[i]);
        }
    }

    function attachAmbientParallax() {
        if (reducedMotion) return;
        var bg = document.querySelector('.liquid-bg');
        if (!bg) return;
        var rafId = null;

        function updateParallax() {
            var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            var offset = Math.max(-48, Math.min(48, -scrollY * 0.05));
            bg.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0)';
            rafId = null;
        }

        window.addEventListener('scroll', function () {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(updateParallax);
        }, { passive: true });
    }

    function init() {
        attachGlassSheen();
        attachAmbientParallax();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
