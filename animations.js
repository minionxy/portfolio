/* Local scroll animations: content stays visible if JavaScript is unavailable. */
(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const effects = {
        'fade-up': ['translateY(40px)', 'translateY(0)'],
        'fade-down': ['translateY(-24px)', 'translateY(0)'],
        'fade-right': ['translateX(-24px)', 'translateX(0)'],
        'zoom-in': ['scale(0.85)', 'scale(1)'],
        'flip-left': ['perspective(1200px) rotateY(-65deg)', 'perspective(1200px) rotateY(0deg)']
    };
    const active = new Map();
    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) {
                active.get(target)?.cancel();
                active.delete(target);
                return;
            }
            if (active.has(target)) return;

            const transforms = effects[target.dataset.animate] || effects['fade-up'];
            const frames = reducedMotion.matches
                ? [{ opacity: 0.35 }, { opacity: 1 }]
                : [
                    { opacity: 0, transform: transforms[0] },
                    { opacity: 1, transform: transforms[1] }
                ];
            const siblings = Array.from(target.parentElement.children);
            const stagger = target.matches('.skill, .project') ? (siblings.indexOf(target) % 4) * 90 : 0;
            active.set(target, target.animate(frames, {
                duration: reducedMotion.matches ? 500 : 1000,
                delay: reducedMotion.matches ? 0 : stagger,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards'
            }));
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('[data-animate]').forEach(element => observer.observe(element));
    reducedMotion.addEventListener('change', () => {
        active.forEach(animation => animation.cancel());
        active.clear();
        observer.disconnect();
        document.querySelectorAll('[data-animate]').forEach(element => observer.observe(element));
    });
})();
