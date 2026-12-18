/* ===== Fixora Mobile Care — shared interactions (all pages) ===== */

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Sticky header shadow + back-to-top button
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

if (header && backToTop) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// FAQ accordion (FAQ page only)
const accordionHeaders = document.querySelectorAll('.accordion-header');
if (accordionHeaders.length) {
  accordionHeaders.forEach(headerBtn => {
    headerBtn.addEventListener('click', () => {
      const item = headerBtn.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.accordion-body').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        const body = item.querySelector('.accordion-body');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// Contact form validation + demo success message (Contact page only)
const form = document.getElementById('repairForm');
const success = document.getElementById('formSuccess');

if (form && success) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'name', test: v => v.trim().length >= 2, message: 'Please enter your name.' },
      { id: 'phone', test: v => /^[\d\s()+\-]{7,}$/.test(v.trim()), message: 'Enter a valid phone number.' },
      { id: 'device', test: v => v.trim().length >= 2, message: 'Please enter your device model.' },
      { id: 'service', test: v => v !== '', message: 'Please select a service.' }
    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.id + '-error');
      const ok = field.test(input.value);

      input.classList.toggle('invalid', !ok);
      error.textContent = ok ? '' : field.message;
      if (!ok) valid = false;
    });

    if (!valid) {
      success.classList.remove('show');
      const firstError = form.querySelector('.invalid');
      if (firstError) firstError.focus();
      return;
    }

    // Demo mode: in a real site, send this data to a backend / form service.
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  form.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('invalid');
      const error = document.getElementById(input.id + '-error');
      if (error) error.textContent = '';
    });
  });
}

// Scroll reveal animation
const revealTargets = document.querySelectorAll(
  '.section-head, .service-card, .preview-card, .feature-list, .why-card-main, .step-card, .price-card, .review-card, .accordion, .contact-info, .contact-form, .cta-band'
);
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Current year in footer
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
