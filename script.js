// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const targets = document.querySelectorAll(
  '.hero-inner, .project-card, .feature, .step, .about-grid > *, .proj-card, .projects-intro, .exp-item, .bg-grid > div, .cert, .contact-card, .sub-heading, .section-label'
);
targets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

targets.forEach(el => io.observe(el));

// Soft parallax on background orbs (skipped if reduced motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const orbs = document.querySelectorAll('.orb');
  let raf = 0;
  let scrollY = 0;
  const onScroll = () => {
    scrollY = window.scrollY;
    if (!raf) {
      raf = requestAnimationFrame(() => {
        orbs.forEach((o, i) => {
          const speed = (i + 1) * 0.04;
          o.style.transform = `translateY(${scrollY * speed}px)`;
        });
        raf = 0;
      });
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}
