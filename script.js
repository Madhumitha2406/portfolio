/* Madhumitha Rameshbabu — portfolio interactions */

(() => {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.nav__burger');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (burger) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      const expanded = nav.classList.contains('is-open');
      burger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    document.querySelectorAll('.nav__mobile a').forEach((a) => {
      a.addEventListener('click', () => nav.classList.remove('is-open'));
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------- Stat count-up ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      if (reduced) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }
      const dur = 1100;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = target * eased;
        el.textContent = `${prefix}${Number.isInteger(target) ? Math.round(v) : v.toFixed(1)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          tick(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---------------- Contact form ---------------- */
  const form = document.querySelector('.form');
  const msg = document.querySelector('.form__msg');
  const T = (window.__I18N__ && window.__I18N__.form) || {
    invalid: 'Please fill in all fields with valid values.',
    success: 'Thanks — your message is ready. Opening your email client now.',
    spam: 'Submission rejected.'
  };
  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.className = 'form__msg';
      msg.textContent = '';

      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') {
        msg.classList.add('is-error');
        msg.textContent = T.spam;
        return;
      }
      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const message = form.querySelector('[name="message"]').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || !message) {
        msg.classList.add('is-error');
        msg.textContent = T.invalid;
        return;
      }

      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:madhumitha.rameshbabu93@gmail.com?subject=${subject}&body=${body}`;

      msg.classList.add('is-success');
      msg.textContent = T.success;
      form.reset();
    });
  }

  /* ---------------- Year ---------------- */
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
