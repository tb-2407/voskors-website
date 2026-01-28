/**
 * Voskors Premium Website - Animations
 * GSAP ScrollTrigger Animations
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================================================================
  // Split Text Animation
  // ============================================================================
  function initSplitText() {
    if (prefersReducedMotion) return;

    const headlines = document.querySelectorAll('[data-split="words"]');

    headlines.forEach((headline) => {
      const text = headline.textContent;
      const words = text.split(' ');

      // Clear existing content safely
      while (headline.firstChild) {
        headline.removeChild(headline.firstChild);
      }

      // Create word spans using DOM methods (safe, no innerHTML)
      words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'split-word';
        span.textContent = word;
        headline.appendChild(span);

        // Add space between words
        if (index < words.length - 1) {
          headline.appendChild(document.createTextNode(' '));
        }
      });

      const wordSpans = headline.querySelectorAll('.split-word');

      gsap.to(wordSpans, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headline,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });
  }

  // ============================================================================
  // Fade Animations
  // ============================================================================
  function initFadeAnimations() {
    if (prefersReducedMotion) {
      // Make all elements visible immediately
      document.querySelectorAll('[data-animate]').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Fade Up
    gsap.utils.toArray('[data-animate="fade-up"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Fade Down
    gsap.utils.toArray('[data-animate="fade-down"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Fade Left
    gsap.utils.toArray('[data-animate="fade-left"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Fade Right
    gsap.utils.toArray('[data-animate="fade-right"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Scale
    gsap.utils.toArray('[data-animate="scale"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Fade Only
    gsap.utils.toArray('[data-animate="fade"]').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });
  }

  // ============================================================================
  // Stagger Animations
  // ============================================================================
  function initStaggerAnimations() {
    if (prefersReducedMotion) return;

    gsap.utils.toArray('[data-animate="stagger"]').forEach((container) => {
      const children = container.children;

      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });
  }

  // ============================================================================
  // Parallax Effects
  // ============================================================================
  function initParallax() {
    if (prefersReducedMotion) return;

    gsap.utils.toArray('.parallax-element').forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0.1;

      gsap.to(el, {
        y: () => ScrollTrigger.maxScroll(window) * speed * -1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
  }

  // ============================================================================
  // Services Cards Animation
  // ============================================================================
  function initServicesAnimation() {
    const cards = document.querySelectorAll('.services__card');
    if (cards.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }

  // ============================================================================
  // Counter Animation
  // ============================================================================
  function initCounters() {
    if (prefersReducedMotion) {
      // Show final values immediately
      document.querySelectorAll('.counter').forEach((counter) => {
        const target = parseInt(counter.dataset.count, 10);
        if (!isNaN(target)) {
          counter.textContent = target;
        }
      });
      return;
    }

    gsap.utils.toArray('.counter').forEach((counter) => {
      const target = parseInt(counter.dataset.count, 10);
      if (isNaN(target)) return;

      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          counter.textContent = Math.round(obj.val);
        },
      });
    });
  }

  // ============================================================================
  // Hero Animation Sequence
  // ============================================================================
  function initHeroAnimation() {
    if (prefersReducedMotion) {
      // Show all hero elements immediately
      const hero = document.querySelector('.hero');
      if (hero) {
        gsap.set(hero.querySelectorAll('.hero__headline-word, .hero__subline, .hero__cta'), {
          opacity: 1,
          y: 0,
        });
      }
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      delay: 0.3,
    });

    // Hero subline
    const subline = document.querySelector('.hero__subline');
    if (subline) {
      tl.to(subline, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, '-=0.3');
    }

    // Hero CTA
    const cta = document.querySelector('.hero__cta');
    if (cta) {
      tl.to(cta, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, '-=0.5');
    }
  }

  // ============================================================================
  // Footer Animation
  // ============================================================================
  function initFooterAnimation() {
    if (prefersReducedMotion) return;

    const footer = document.querySelector('.footer');
    if (!footer) return;

    gsap.from(footer.children, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    });
  }

  // ============================================================================
  // Initialize All Animations
  // ============================================================================
  function init() {
    // Wait for GSAP to be available
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP or ScrollTrigger not loaded');
      return;
    }

    // Initialize animations
    initSplitText();
    initFadeAnimations();
    initStaggerAnimations();
    initParallax();
    initServicesAnimation();
    initCounters();
    initHeroAnimation();
    initFooterAnimation();

    // Refresh ScrollTrigger after all animations are set up
    ScrollTrigger.refresh();

    console.log('Animations initialized');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // Small delay to ensure GSAP is loaded
    setTimeout(init, 100);
  }
})();
