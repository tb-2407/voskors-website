/**
 * Voskors Premium Website - Multi-Step Form
 * Form logic with validation, LocalStorage, and Web3Forms
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'voskors_form_data';

  class MultiStepForm {
    constructor(formElement) {
      this.form = formElement;
      if (!this.form) return;

      this.steps = this.form.querySelectorAll('.form-step');
      this.progressSteps = this.form.querySelectorAll('.form-progress__step');
      this.currentStep = 1;
      this.totalSteps = 3;

      this.init();
    }

    init() {
      this.loadFromStorage();
      this.bindNavigation();
      this.bindSubmission();
      this.bindAutoSave();
      this.bindServiceOptions();
      console.log('Form initialized');
    }

    // ========================================================================
    // Navigation
    // ========================================================================
    bindNavigation() {
      // Next buttons
      this.form.querySelectorAll('[data-next]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('Next clicked, current step:', this.currentStep);

          const nextStep = parseInt(btn.dataset.next, 10);

          if (this.validateStep(this.currentStep)) {
            console.log('Validation passed, going to step:', nextStep);
            this.goToStep(nextStep);
          } else {
            console.log('Validation failed');
          }
        });
      });

      // Previous buttons
      this.form.querySelectorAll('[data-prev]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const prevStep = parseInt(btn.dataset.prev, 10);
          this.goToStep(prevStep);
        });
      });
    }

    goToStep(stepNumber) {
      // Hide all steps
      this.steps.forEach((step) => {
        step.classList.remove('form-step--active');
      });

      // Show target step
      const targetStep = this.form.querySelector(`.form-step[data-step="${stepNumber}"]`);
      if (targetStep) {
        targetStep.classList.add('form-step--active');
      }

      // Update progress
      this.updateProgress(stepNumber);

      // Update current step
      this.currentStep = stepNumber;

      // Animate with GSAP if available
      if (typeof gsap !== 'undefined' && targetStep) {
        gsap.fromTo(
          targetStep,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
        );
      }
    }

    updateProgress(stepNumber) {
      this.progressSteps.forEach((step) => {
        const stepNum = parseInt(step.dataset.step, 10);

        step.classList.remove('form-progress__step--active', 'form-progress__step--completed');

        if (stepNum === stepNumber) {
          step.classList.add('form-progress__step--active');
        } else if (stepNum < stepNumber) {
          step.classList.add('form-progress__step--completed');
        }
      });
    }

    // ========================================================================
    // Validation
    // ========================================================================
    validateStep(stepNumber) {
      const step = this.form.querySelector(`.form-step[data-step="${stepNumber}"]`);
      if (!step) return true;

      // Clear previous errors
      step.querySelectorAll('.form-error').forEach(el => el.remove());
      step.querySelectorAll('.form-field--error').forEach(el => {
        el.classList.remove('form-field--error');
        el.style.borderColor = '';
      });

      let isValid = true;

      // Step 1: Check radio buttons (service selection)
      if (stepNumber === 1) {
        const radios = step.querySelectorAll('input[name="service"]');
        const anyChecked = Array.from(radios).some(r => r.checked);

        if (!anyChecked) {
          isValid = false;
          const parent = step.querySelector('.service-options');
          if (parent) {
            const error = document.createElement('p');
            error.className = 'form-error';
            error.textContent = 'Bitte wählen Sie einen Service.';
            error.style.cssText = 'color: #dc2626; font-size: 0.875rem; margin-top: 1rem; text-align: center;';
            parent.appendChild(error);
          }
        }
      }

      // Step 2: Check textarea
      if (stepNumber === 2) {
        const textarea = step.querySelector('textarea[name="message"]');
        if (textarea && !textarea.value.trim()) {
          isValid = false;
          this.showFieldError(textarea, 'Bitte beschreiben Sie Ihr Anliegen.');
        }
      }

      // Step 3: Check contact fields
      if (stepNumber === 3) {
        const name = step.querySelector('input[name="name"]');
        const email = step.querySelector('input[name="email"]');

        if (name && !name.value.trim()) {
          isValid = false;
          this.showFieldError(name, 'Bitte geben Sie Ihren Namen ein.');
        }

        if (email && !email.value.trim()) {
          isValid = false;
          this.showFieldError(email, 'Bitte geben Sie Ihre E-Mail ein.');
        } else if (email && !this.isValidEmail(email.value)) {
          isValid = false;
          this.showFieldError(email, 'Bitte geben Sie eine gültige E-Mail ein.');
        }
      }

      // Shake animation on error
      if (!isValid && typeof gsap !== 'undefined') {
        gsap.fromTo(
          step,
          { x: -10 },
          { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }
        );
      }

      return isValid;
    }

    showFieldError(field, message) {
      field.classList.add('form-field--error');
      field.style.borderColor = '#dc2626';

      const error = document.createElement('p');
      error.className = 'form-error';
      error.textContent = message;
      error.style.cssText = 'color: #dc2626; font-size: 0.875rem; margin-top: 0.25rem;';

      field.parentNode.appendChild(error);

      // Remove error on input
      field.addEventListener('input', () => {
        field.classList.remove('form-field--error');
        field.style.borderColor = '';
        const errorEl = field.parentNode.querySelector('.form-error');
        if (errorEl) errorEl.remove();
      }, { once: true });
    }

    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ========================================================================
    // Form Submission
    // ========================================================================
    bindSubmission() {
      this.form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!this.validateStep(3)) {
          return;
        }

        const submitBtn = this.form.querySelector('.form-btn--submit');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Wird gesendet...';

        try {
          const formData = new FormData(this.form);

          if (formData.get('botcheck')) {
            throw new Error('Bot detected');
          }

          const response = await fetch(this.form.action, {
            method: 'POST',
            body: formData,
          });

          const result = await response.json();

          if (result.success) {
            this.clearStorage();
            this.showSuccess();
          } else {
            throw new Error(result.message || 'Fehler beim Senden');
          }
        } catch (error) {
          console.error('Form error:', error);
          submitBtn.textContent = 'Fehler - Erneut versuchen';
          submitBtn.style.background = '#dc2626';

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
          }, 3000);
        }
      });
    }

    showSuccess() {
      this.steps.forEach((step) => {
        step.classList.remove('form-step--active');
        step.style.display = 'none';
      });

      const successStep = this.form.querySelector('[data-step="success"]');
      if (successStep) {
        successStep.style.display = 'block';
        successStep.classList.add('form-step--active');

        if (typeof gsap !== 'undefined') {
          gsap.from(successStep.children, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
          });
        }
      }

      this.progressSteps.forEach((step) => {
        step.classList.remove('form-progress__step--active');
        step.classList.add('form-progress__step--completed');
      });
    }

    // ========================================================================
    // LocalStorage
    // ========================================================================
    bindAutoSave() {
      const inputs = this.form.querySelectorAll('input, textarea, select');

      inputs.forEach((input) => {
        input.addEventListener('change', () => this.saveToStorage());
        if (input.tagName === 'TEXTAREA') {
          input.addEventListener('input', this.debounce(() => this.saveToStorage(), 500));
        }
      });
    }

    saveToStorage() {
      try {
        const data = {};
        const formData = new FormData(this.form);
        const excludeFields = ['access_key', 'subject', 'from_name', 'botcheck'];

        formData.forEach((value, key) => {
          if (!excludeFields.includes(key)) {
            data[key] = value;
          }
        });

        data._step = this.currentStep;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }
    }

    loadFromStorage() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;

        const data = JSON.parse(saved);

        Object.keys(data).forEach((key) => {
          if (key === '_step') return;

          const field = this.form.querySelector(`[name="${key}"]`);
          if (!field) return;

          if (field.type === 'radio') {
            const radio = this.form.querySelector(`[name="${key}"][value="${data[key]}"]`);
            if (radio) radio.checked = true;
          } else if (field.type === 'checkbox') {
            field.checked = data[key] === 'on';
          } else {
            field.value = data[key];
          }
        });
      } catch (e) {
        console.warn('Load error:', e);
      }
    }

    clearStorage() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }

    // ========================================================================
    // Service Options Visual Feedback
    // ========================================================================
    bindServiceOptions() {
      const options = this.form.querySelectorAll('.service-option input');

      options.forEach((input) => {
        input.addEventListener('change', () => {
          // Remove error when option selected
          const errorEl = this.form.querySelector('.service-options .form-error');
          if (errorEl) errorEl.remove();
        });
      });
    }

    debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
      };
    }
  }

  // Initialize
  function init() {
    const form = document.getElementById('contact-form');
    if (form) {
      new MultiStepForm(form);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
