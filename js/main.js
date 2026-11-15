/* DEDAL DES COULEURS : interactions du site
   Aucune dépendance externe. Le site reste utilisable sans JavaScript. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- 1. Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu-principal');

  function closeMenu(returnFocus) {
    if (!toggle || !nav) { return; }
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    if (returnFocus) { toggle.focus(); }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      nav.classList.toggle('is-open', !open);
      if (!open) {
        var first = nav.querySelector('a');
        if (first) { first.focus(); }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(true); }
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu(false);
      }
    });
  }

  /* ---------- 2. Apparition progressive des blocs ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3. Filtres du catalogue ---------- */
  var filterBar = document.querySelector('.filters');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('.filter');
    var works = document.querySelectorAll('.work');
    var status = document.querySelector('.filter-status');
    filterBar.hidden = false;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        var shown = 0;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        works.forEach(function (w) {
          var match = cat === 'toutes' || w.getAttribute('data-category') === cat;
          w.hidden = !match;
          if (match) {
            shown += 1;
            w.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('is-in'); });
          }
        });
        if (status) {
          status.textContent = shown + (shown > 1 ? ' œuvres affichées' : ' œuvre affichée') +
            (cat === 'toutes' ? '.' : ' : ' + btn.textContent.trim().toLowerCase() + '.');
        }
      });
    });
  }

  /* ---------- 4. Visionneuse d'œuvre (élément dialog natif) ---------- */
  var viewer = document.getElementById('viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var vImg = viewer.querySelector('.viewer-img');
    var vTitle = viewer.querySelector('.viewer-title');
    var vNum = viewer.querySelector('.viewer-num');
    var vMeta = viewer.querySelector('.viewer-meta');
    var vClose = viewer.querySelector('.viewer-close');
    var lastTrigger = null;

    document.querySelectorAll('.work-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        lastTrigger = link;
        vImg.src = link.getAttribute('href');
        vImg.alt = link.getAttribute('data-alt') || '';
        var thumb = link.querySelector('img');
        if (thumb) {
          vImg.width = 1000;
          vImg.height = Math.round(1000 * thumb.getAttribute('height') / thumb.getAttribute('width'));
        }
        vTitle.textContent = link.getAttribute('data-title');
        vNum.textContent = link.getAttribute('data-num');
        vMeta.textContent = link.getAttribute('data-cat') + ', huile sur toile';
        viewer.showModal();
        vClose.focus();
      });
    });

    vClose.addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer) { viewer.close(); }
    });
    viewer.addEventListener('close', function () {
      if (lastTrigger) { lastTrigger.focus(); }
    });
  }

  /* ---------- 5. Formulaire d'inscription (démonstration locale) ---------- */
  var form = document.getElementById('signup-form');
  if (form) {
    var summary = document.getElementById('form-errors');
    var summaryList = summary.querySelector('ul');
    var success = document.getElementById('form-success');
    var resetBtn = document.getElementById('form-reset');
    /* Format courant : partie locale, @, domaine avec au moins un point */
    var emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    var rules = [
      { id: 'nom', label: 'Nom', check: function (v) { return v ? '' : 'Veuillez indiquer votre nom.'; } },
      { id: 'prenom', label: 'Prénom', check: function (v) { return v ? '' : 'Veuillez indiquer votre prénom.'; } },
      {
        id: 'email', label: 'Adresse mail', check: function (v) {
          if (!v) { return 'Veuillez indiquer votre adresse mail.'; }
          if (!emailPattern.test(v)) { return 'L\'adresse mail n\'est pas valide. Exemple attendu : prenom.nom@exemple.fr'; }
          return '';
        }
      }
    ];

    form.setAttribute('novalidate', '');

    function setError(rule, message) {
      var input = document.getElementById(rule.id);
      var error = document.getElementById(rule.id + '-erreur');
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        error.textContent = message;
        error.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
        error.hidden = true;
      }
    }

    function validate(rule) {
      var input = document.getElementById(rule.id);
      var msg = rule.check(input.value.trim());
      setError(rule, msg);
      return msg;
    }

    /* Vérification à la sortie d'un champ déjà signalé, pour ne pas gêner la saisie */
    rules.forEach(function (rule) {
      var input = document.getElementById(rule.id);
      input.addEventListener('blur', function () {
        if (input.getAttribute('aria-invalid') === 'true') { validate(rule); }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      summaryList.innerHTML = '';
      var firstInvalid = null;

      rules.forEach(function (rule) {
        var msg = validate(rule);
        if (msg) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = '#' + rule.id;
          a.textContent = rule.label + ' : ' + msg;
          a.addEventListener('click', function (ev) {
            ev.preventDefault();
            document.getElementById(rule.id).focus();
          });
          li.appendChild(a);
          summaryList.appendChild(li);
          if (!firstInvalid) { firstInvalid = rule.id; }
        }
      });

      if (firstInvalid) {
        summary.hidden = false;
        summary.focus();
        return;
      }

      /* Toutes les vérifications passent : rien n'est enregistré ni envoyé */
      summary.hidden = true;
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    resetBtn.addEventListener('click', function () {
      success.hidden = true;
      form.hidden = false;
      document.getElementById('nom').focus();
    });
  }
}());
