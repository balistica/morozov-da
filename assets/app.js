/* ==========================================================================
   DENIS MOROZOV — SILK MOTION & GENTLE PARALLAX CONTROLLER
   ========================================================================== */
(function () {
  // 1. Soft IntersectionObserver Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
    observer.observe(el);
  });

  // 2. Delicate Ambient Orb Parallax on Pointer Move
  const orbs = document.querySelectorAll('.aurora-orb');
  if (orbs.length) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 24;
      targetY = (e.clientY / window.innerHeight - 0.5) * 24;
    }, { passive: true });

    const tick = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.55;
        orb.style.transform = `translate3d(${currentX * factor}px, ${currentY * factor}px, 0)`;
      });
      requestAnimationFrame(tick);
    };
    tick();
  }

  // 3. Dynamic Current Year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
