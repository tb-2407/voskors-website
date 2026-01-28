/**
 * Voskors Premium Website - Main JS
 * GSAP + Lenis Initialization
 */

(function () {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================================================================
  // Lenis Smooth Scroll
  // ============================================================================
  let lenis = null;

  function initLenis() {
    if (prefersReducedMotion) return;

    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          lenis.scrollTo(target, {
            offset: -80,
            duration: 1.5,
          });
        }
      });
    });
  }

  // ============================================================================
  // Header Scroll Effect
  // ============================================================================
  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    ScrollTrigger.create({
      start: 'top -80',
      onUpdate: (self) => {
        const scrollY = self.scroll();

        // Add scrolled class after 80px
        if (scrollY > 80) {
          header.classList.add('header--scrolled');
        } else {
          header.classList.remove('header--scrolled');
        }

        lastScroll = scrollY;
      },
    });
  }

  // ============================================================================
  // Scroll Progress Indicator
  // ============================================================================
  function initScrollProgress() {
    if (prefersReducedMotion) return;

    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    gsap.to(progressBar, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });
  }

  // ============================================================================
  // Mobile Menu Toggle
  // ============================================================================
  function initMobileMenu() {
    const toggle = document.querySelector('.header__menu-toggle');
    const nav = document.querySelector('.header__nav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !isOpen);
      nav.classList.toggle('header__nav--open');

      // Animate hamburger
      const spans = toggle.querySelectorAll('span');
      if (!isOpen) {
        gsap.to(spans[0], { rotation: 45, y: 7, duration: 0.3 });
        gsap.to(spans[1], { opacity: 0, duration: 0.3 });
        gsap.to(spans[2], { rotation: -45, y: -7, duration: 0.3 });
      } else {
        gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
        gsap.to(spans[1], { opacity: 1, duration: 0.3 });
        gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
      }
    });

    // Close menu on link click
    nav.querySelectorAll('.header__nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('header__nav--open');
        gsap.to(toggle.querySelectorAll('span'), {
          rotation: 0,
          y: 0,
          opacity: 1,
          duration: 0.3,
        });
      });
    });
  }

  // ============================================================================
  // Current Year
  // ============================================================================
  function setCurrentYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // ============================================================================
  // Magnetic Button Effect
  // ============================================================================
  function initMagneticButtons() {
    if (prefersReducedMotion) return;

    const buttons = document.querySelectorAll('.magnetic-btn');

    buttons.forEach((btn) => {
      const inner = btn.querySelector('.magnetic-btn__inner') || btn;
      const strength = 0.3;
      const innerStrength = 0.5;

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * strength,
          y: y * strength,
          duration: 0.4,
          ease: 'power2.out',
        });

        gsap.to(inner, {
          x: x * innerStrength,
          y: y * innerStrength,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.3)',
        });

        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.3)',
        });
      });
    });
  }

  // ============================================================================
  // Initialize
  // ============================================================================
  function init() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize features
    initLenis();
    initHeader();
    initScrollProgress();
    initMobileMenu();
    initMagneticButtons();
    setCurrentYear();

    // Expose lenis for other scripts
    window.lenis = lenis;

    console.log('Voskors Website initialized');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
