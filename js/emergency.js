/**
 * Voskors Premium Website - Emergency Button
 * Click-to-call with business hours display
 */

(function () {
  'use strict';

  // ========================================================================
  // Business Hours Configuration
  // ========================================================================
  const BUSINESS_HOURS = {
    // Day: { open: 'HH:MM', close: 'HH:MM' }
    // 0 = Sunday, 1 = Monday, etc.
    1: { open: '07:30', close: '17:00' }, // Monday
    2: { open: '07:30', close: '17:00' }, // Tuesday
    3: { open: '07:30', close: '17:00' }, // Wednesday
    4: { open: '07:30', close: '17:00' }, // Thursday
    5: { open: '07:30', close: '16:00' }, // Friday
    // Saturday & Sunday: closed (not in object)
  };

  const PHONE_NUMBER = '+49 591 4278';

  class EmergencyButton {
    constructor() {
      this.button = document.getElementById('emergency-btn');
      this.statusEl = document.getElementById('emergency-status');

      if (!this.button) return;

      this.init();
    }

    init() {
      // Update status immediately
      this.updateStatus();

      // Update every minute
      setInterval(() => this.updateStatus(), 60000);

      // Add entrance animation
      this.animateEntrance();

      // Track visibility for pulse effect
      this.setupVisibilityTracking();
    }

    // ========================================================================
    // Business Hours Check
    // ========================================================================
    isBusinessOpen() {
      const now = new Date();
      const day = now.getDay();
      const hours = BUSINESS_HOURS[day];

      if (!hours) {
        return false; // Weekend or undefined
      }

      const currentTime = now.getHours() * 60 + now.getMinutes();

      const [openHour, openMin] = hours.open.split(':').map(Number);
      const [closeHour, closeMin] = hours.close.split(':').map(Number);

      const openTime = openHour * 60 + openMin;
      const closeTime = closeHour * 60 + closeMin;

      return currentTime >= openTime && currentTime < closeTime;
    }

    getNextOpenTime() {
      const now = new Date();
      let checkDay = now.getDay();
      let daysChecked = 0;

      // Check up to 7 days ahead
      while (daysChecked < 7) {
        checkDay = (checkDay + 1) % 7;
        daysChecked++;

        if (BUSINESS_HOURS[checkDay]) {
          const dayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
          return `${dayNames[checkDay]} ${BUSINESS_HOURS[checkDay].open}`;
        }
      }

      return 'bald';
    }

    getClosingTime() {
      const day = new Date().getDay();
      const hours = BUSINESS_HOURS[day];

      if (hours) {
        return hours.close;
      }

      return null;
    }

    // ========================================================================
    // Status Update
    // ========================================================================
    updateStatus() {
      if (!this.statusEl) return;

      const isOpen = this.isBusinessOpen();

      if (isOpen) {
        const closingTime = this.getClosingTime();
        this.statusEl.textContent = `Erreichbar bis ${closingTime}`;
        this.button.classList.add('emergency-btn--open');
        this.button.classList.remove('emergency-btn--closed');
      } else {
        const nextOpen = this.getNextOpenTime();
        this.statusEl.textContent = `Notfall-Hotline`;
        this.button.classList.add('emergency-btn--closed');
        this.button.classList.remove('emergency-btn--open');
      }
    }

    // ========================================================================
    // Entrance Animation
    // ========================================================================
    animateEntrance() {
      if (typeof gsap === 'undefined') {
        this.button.style.opacity = '1';
        return;
      }

      // Start hidden
      gsap.set(this.button, {
        opacity: 0,
        scale: 0.8,
        y: 20,
      });

      // Animate in after page load
      gsap.to(this.button, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        delay: 1.5,
        ease: 'back.out(1.7)',
      });
    }

    // ========================================================================
    // Visibility Tracking (pause animation when not visible)
    // ========================================================================
    setupVisibilityTracking() {
      // Reduce animation when tab is not visible
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.button.style.animationPlayState = 'paused';
        } else {
          this.button.style.animationPlayState = 'running';
        }
      });
    }
  }

  // ========================================================================
  // Initialize
  // ========================================================================
  function init() {
    new EmergencyButton();
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
