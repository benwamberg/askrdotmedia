(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  var toggles = document.querySelectorAll('[data-theme-toggle]');

  function currentTheme() {
    var stored = localStorage.getItem('askr-theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('askr-theme', next);
    });
  });

  /* ---------- Fullscreen menu ---------- */
  var menu = document.querySelector('[data-fullscreen-menu]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var menuLinks = menu ? menu.querySelectorAll('a') : [];

  function openMenu() {
    if (!menu) return;
    menu.classList.add('is-open');
    document.body.classList.add('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    // Focus first link after transition
    var firstLink = menu.querySelector('a');
    if (firstLink) setTimeout(function () { firstLink.focus(); }, 320);
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  }
  function toggleMenu() {
    if (!menu) return;
    if (menu.classList.contains('is-open')) closeMenu();
    else openMenu();
  }

  if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
  menuLinks.forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.classList.contains('is-open')) closeMenu();
  });

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeader = function () {
      if (window.scrollY > 32) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group], [data-emphasis]');
  if ('IntersectionObserver' in window && revealTargets.length) {
    var revealObs = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    revealTargets.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Hero wordmark reveal (motion #1) ---------- */
  var markReveal = document.querySelectorAll('[data-mark-reveal]');
  if (markReveal.length && 'IntersectionObserver' in window) {
    var markObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    markReveal.forEach(function (el) { markObs.observe(el); });
  } else {
    markReveal.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Reel one-shot pulse when in view (motion #7) ---------- */
  var reels = document.querySelectorAll('[data-reel]');
  if (reels.length && 'IntersectionObserver' in window) {
    var reelObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          entry.target.classList.add('pulse-once');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    reels.forEach(function (el) { reelObs.observe(el); });
  } else {
    reels.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- CTA arrival pulse (motion #12) ---------- */
  var ctaArrivals = document.querySelectorAll('.cta-arrival');
  if (ctaArrivals.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    var ctaObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    ctaArrivals.forEach(function (el) { ctaObs.observe(el); });
  }

  /* ---------- Portrait entry (motion #9) ---------- */
  var portraits = document.querySelectorAll('.portrait-frame');
  if (portraits.length && 'IntersectionObserver' in window) {
    var portraitObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    portraits.forEach(function (el) { portraitObs.observe(el); });
  }

  /* ---------- Progressive disclosure: tier cards ---------- */
  var tiers = document.querySelectorAll('[data-tier]');
  tiers.forEach(function (tier) {
    var toggle = tier.querySelector('[data-tier-toggle]');
    var body = tier.querySelector('.tier-body-inner');
    if (!toggle || !body) return;
    var bodyId = tier.getAttribute('data-tier') + '-body';
    body.id = bodyId;
    toggle.setAttribute('aria-controls', bodyId);
    toggle.setAttribute('aria-expanded', 'false');
    tier.setAttribute('data-expanded', 'false');

    toggle.addEventListener('click', function () {
      var isOpen = tier.getAttribute('data-expanded') === 'true';
      tier.setAttribute('data-expanded', isOpen ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      var label = toggle.querySelector('[data-tier-toggle-label]');
      if (label) label.textContent = isOpen ? 'See what’s included' : 'Hide details';
    });
  });

  /* ---------- Interactive step tabs (How I Work) ---------- */
  var stepGroups = document.querySelectorAll('[data-steps]');
  stepGroups.forEach(function (group) {
    var tabs = group.querySelectorAll('[data-step-tab]');
    var panels = group.querySelectorAll('[data-step-panel]');
    if (!tabs.length || !panels.length) return;

    function select(idx) {
      tabs.forEach(function (t, i) {
        var selected = i === idx;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach(function (p, i) {
        p.setAttribute('data-active', i === idx ? 'true' : 'false');
      });
    }

    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      t.setAttribute('tabindex', i === 0 ? '0' : '-1');
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          var next = (i + 1) % tabs.length;
          tabs[next].focus();
          select(next);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = (i - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          select(prev);
        } else if (e.key === 'Home') {
          e.preventDefault();
          tabs[0].focus();
          select(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          tabs[tabs.length - 1].focus();
          select(tabs.length - 1);
        }
      });
    });
    panels.forEach(function (p, i) {
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('data-active', i === 0 ? 'true' : 'false');
    });
    var list = group.querySelector('.step-list');
    if (list) list.setAttribute('role', 'tablist');
  });
})();
