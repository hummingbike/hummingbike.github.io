// hummingbike — minimal shared behavior
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll('.project-card, .writing-card, .repo-row');

  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('revealed'));
  }
});
