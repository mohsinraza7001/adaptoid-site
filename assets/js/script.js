(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var menu = document.querySelector('[data-menu]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var revealItems = document.querySelectorAll('.reveal');
  var counters = document.querySelectorAll('[data-counter]');
  var contactForm = document.querySelector('[data-contact-form]');
  var formStatus = document.querySelector('[data-form-status]');

  // ========== HEADER SCROLL ==========
  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 16);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // ========== MOBILE MENU ==========
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
      });
    });
  }

  // ========== SCROLL REVEAL ==========
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .14, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach(function (item, index) {
    if (!prefersReducedMotion) {
      item.style.transitionDelay = Math.min(index % 6, 5) * 60 + 'ms';
    }
    revealObserver.observe(item);
  });

  // ========== COUNTER ANIMATION ==========
  function formatCounter(element, value) {
    var text = element.dataset.original || element.textContent.trim();
    if (text.includes('$') && text.includes('M')) return '$' + value + 'M+';
    if (text.includes('$') && text.includes('K')) return '$' + value + 'K+';
    if (text.includes('360')) return value + '°';
    if (text.includes('+')) return value + '+';
    if (text.includes('%')) return value + '%';
    return String(value);
  }

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var element = entry.target;
      element.dataset.original = element.textContent.trim();
      var target = Number(element.dataset.counter);
      var duration = 1400;
      var start = performance.now();

      if (prefersReducedMotion) {
        element.textContent = formatCounter(element, target);
        counterObserver.unobserve(element);
        return;
      }

      function tick(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = Math.round(target * eased);
        element.textContent = formatCounter(element, value);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          element.textContent = formatCounter(element, target);
        }
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(element);
    });
  }, { threshold: .65 });

  counters.forEach(function (counter) {
    counterObserver.observe(counter);
  });

  // ========== CONTACT FORM ==========
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (event) {
      var action = contactForm.getAttribute('action') || '';
      if (action.includes('formsubmit.co') || action.includes('formspree.io')) {
        formStatus.textContent = 'Sending your audit request...';
        return;
      }
      event.preventDefault();
      formStatus.textContent = 'Thank you. Your audit request has been received. Mohsin will personally review your account and reply within one business day.';
      contactForm.reset();
    });
  }

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
