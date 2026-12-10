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

  /* Guestbook (Supabase REST API; the publishable key is meant to be public,
     access is restricted by row level security: read and insert only) */
  var SUPABASE_URL = 'https://nxdkouzxtfwbqridxsto.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_ZkRN3sdPrNckyt8EJsFxVg_UZC-HvDf';
  var gbForm = document.getElementById('guestbook-form');
  var gbList = document.getElementById('guestbook-list');
  var gbStatus = document.getElementById('gb-status');

  if (gbForm && gbList) {
    var gbUrl = SUPABASE_URL + '/rest/v1/guestbook';
    var gbHeaders = { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' };

    var renderEntries = function (entries) {
      gbList.textContent = '';
      if (!entries.length) {
        var empty = document.createElement('li');
        empty.textContent = 'Noch keine Einträge. Sei die erste Person!';
        gbList.appendChild(empty);
        return;
      }
      entries.forEach(function (e) {
        var li = document.createElement('li');
        li.className = 'gb-entry';
        var meta = document.createElement('div');
        meta.className = 'gb-meta';
        var strong = document.createElement('strong');
        strong.textContent = e.name;
        var date = document.createElement('span');
        date.textContent = ' · ' + new Date(e.created_at).toLocaleDateString('de-DE');
        meta.appendChild(strong);
        meta.appendChild(date);
        var msg = document.createElement('p');
        msg.textContent = e.message;
        li.appendChild(meta);
        li.appendChild(msg);
        gbList.appendChild(li);
      });
    };

    var loadEntries = function () {
      return fetch(gbUrl + '?select=name,message,created_at&order=created_at.desc&limit=100', { headers: gbHeaders })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(renderEntries)
        .catch(function () { gbStatus.textContent = 'Einträge konnten nicht geladen werden.'; });
    };

    gbForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = gbForm.elements.name.value.trim();
      var message = gbForm.elements.message.value.trim();
      if (!name || !message) { gbStatus.textContent = 'Bitte Name und Nachricht ausfüllen.'; return; }
      var btn = gbForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      gbStatus.textContent = 'Wird gesendet …';
      fetch(gbUrl, {
        method: 'POST',
        headers: Object.assign({ Prefer: 'return=minimal' }, gbHeaders),
        body: JSON.stringify({ name: name, message: message })
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        gbForm.reset();
        gbStatus.textContent = 'Danke für deinen Eintrag!';
        return loadEntries();
      }).catch(function () {
        gbStatus.textContent = 'Eintrag konnte nicht gespeichert werden.';
      }).then(function () { btn.disabled = false; });
    });

    loadEntries();
  }
})();
