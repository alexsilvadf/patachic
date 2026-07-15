// Mobile navigation
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Header scroll effect
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Scroll animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(
  '.service-card, .product-card, .gallery-item, .contact-item, .section-header, .about-content'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Stagger animation for grid items
document.querySelectorAll('.services-grid, .products-grid, .about-gallery').forEach(grid => {
  grid.querySelectorAll('.fade-in').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`;
  });
});
