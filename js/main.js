(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* Mobile menu toggle */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var mq = window.matchMedia('(min-width: 40rem)');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.hidden = !open;
  }

  if (toggle && nav) {
    setMenu(false);
    if (mq.matches) nav.hidden = false;

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && !mq.matches) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true' && !mq.matches) {
        setMenu(false);
        toggle.focus();
      }
    });
    var onChange = function () {
      if (mq.matches) { nav.hidden = false; toggle.setAttribute('aria-expanded', 'false'); }
      else setMenu(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
  }

  /* Scroll fade-in */
  var reveals = document.querySelectorAll('.reveal');
  if (!hasIO || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Active nav highlight */
  if (hasIO && nav) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    }).filter(Boolean);

    var setActive = function (id) {
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* Like button: count is stored in this browser's localStorage */
  var likeBtn = document.querySelector('.like-button');
  if (likeBtn) {
    var KEY = 'likeCount';
    var countEl = likeBtn.querySelector('.like-count');
    var read = function () {
      try {
        var n = parseInt(localStorage.getItem(KEY), 10);
        return n > 0 ? n : 0;
      } catch (e) { return 0; }
    };
    var count = read();
    var render = function () {
      countEl.textContent = String(count);
      likeBtn.classList.toggle('is-liked', count > 0);
    };
    render();
    likeBtn.hidden = false;
    likeBtn.addEventListener('click', function () {
      count += 1;
      try { localStorage.setItem(KEY, String(count)); } catch (e) {}
      render();
    });
  }
})();
