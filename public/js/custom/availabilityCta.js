/**
 * "Check availability" button that stays on screen on every page and takes the
 * visitor to the booking calendar on the home page (#contact-form).
 *
 * Self-contained: it adds its own styles and markup, so including this one
 * script is all a page needs. The look follows the solid CTA of the Eternus
 * lead form (gold pill, moving sheen, nudging arrow).
 */
(function () {
  if (window.__availabilityCta) return;
  window.__availabilityCta = true;

  var TARGET_ID = 'contact-form';
  var HOME_URL = 'index.html#' + TARGET_ID;
  var LABELS = { en: 'Check availability', es: 'Checar disponibilidad' };

  var css =
    '.availability-cta{position:fixed;right:clamp(16px,2.2vw,36px);bottom:calc(clamp(16px,2.2vw,32px) + env(safe-area-inset-bottom,0px));' +
    'z-index:120;display:inline-flex;align-items:center;justify-content:center;gap:.8rem;min-height:52px;padding:0 1.9rem;overflow:hidden;' +
    'border:1px solid rgba(255,255,255,.22);border-radius:999px;isolation:isolate;cursor:pointer;text-decoration:none;white-space:nowrap;' +
    'font-family:inherit;font-size:.74rem;font-weight:700;line-height:1;letter-spacing:.22em;text-transform:uppercase;color:#080c14;' +
    'background:linear-gradient(110deg,#c2a984 0%,#e6d3ab 45%,#c2a984 55%,#c2a984 100%);background-size:250% 100%;' +
    'box-shadow:0 14px 38px -12px rgba(0,0,0,.65),0 0 0 1px rgba(8,12,20,.18),inset 0 1px 0 rgba(255,255,255,.35);' +
    'animation:availability-cta-sheen 4.5s cubic-bezier(.22,1,.36,1) infinite;' +
    'opacity:0;visibility:hidden;transform:translateY(14px);' +
    'transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .5s cubic-bezier(.22,1,.36,1),visibility 0s linear .5s,box-shadow .45s cubic-bezier(.22,1,.36,1);}' +
    '.availability-cta.is-visible{opacity:1;visibility:visible;transform:none;' +
    'transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .5s cubic-bezier(.22,1,.36,1),visibility 0s,box-shadow .45s cubic-bezier(.22,1,.36,1);}' +
    '.availability-cta::before{content:"";position:absolute;inset:0;z-index:-1;background:#f3eeeb;transform:scaleX(0);transform-origin:left;' +
    'transition:transform .55s cubic-bezier(.22,1,.36,1);}' +
    '.availability-cta:hover,.availability-cta:focus-visible{color:#080c14;box-shadow:0 16px 44px -10px rgba(194,169,132,.7),0 0 0 1px rgba(8,12,20,.18);}' +
    '.availability-cta:hover::before,.availability-cta:focus-visible::before{transform:scaleX(1);}' +
    '.availability-cta:focus-visible{outline:2px solid #f3eeeb;outline-offset:3px;}' +
    '.availability-cta.is-visible:active{transform:scale(.97);}' +
    '.availability-cta__dot{width:6px;height:6px;border-radius:50%;background:#080c14;opacity:.75;flex:none;' +
    'animation:availability-cta-pulse 2.4s ease-in-out infinite;}' +
    '.availability-cta__arrow{display:inline-block;font-size:1rem;letter-spacing:0;line-height:1;' +
    'animation:availability-cta-nudge 2.2s cubic-bezier(.22,1,.36,1) infinite;}' +
    '@keyframes availability-cta-sheen{0%,55%{background-position:100% 0}100%{background-position:-150% 0}}' +
    '@keyframes availability-cta-nudge{0%,60%,100%{transform:translateX(0)}75%{transform:translateX(5px)}}' +
    '@keyframes availability-cta-pulse{0%,100%{transform:scale(1);opacity:.75}50%{transform:scale(1.5);opacity:.35}}' +
    '@media (max-width:575px){.availability-cta{left:50%;right:auto;min-height:48px;padding:0 1.5rem;font-size:.68rem;letter-spacing:.18em;' +
    'transform:translate(-50%,14px);}.availability-cta.is-visible{transform:translate(-50%,0);}' +
    '.availability-cta.is-visible:active{transform:translate(-50%,0) scale(.97);}}' +
    '@media (prefers-reduced-motion:reduce){.availability-cta,.availability-cta__arrow,.availability-cta__dot{animation:none;}' +
    '.availability-cta,.availability-cta.is-visible{transition:opacity .2s,visibility 0s;}}' +
    '@media print{.availability-cta{display:none;}}';

  var style = document.createElement('style');
  style.setAttribute('data-availability-cta', '');
  style.textContent = css;
  document.head.appendChild(style);

  var link = document.createElement('a');
  // no-ajax: a normal page load, so the browser lands on the calendar anchor.
  link.className = 'availability-cta no-ajax';
  link.href = HOME_URL;
  link.innerHTML =
    '<span class="availability-cta__dot" aria-hidden="true"></span>' +
    // No data-i18n on purpose: a browser holding an older copy of the language file would
    // print the key. setLabel() asks i18n and falls back to the built-in text.
    '<span class="availability-cta__label"></span>' +
    '<span class="availability-cta__arrow" aria-hidden="true">→</span>';
  var label = link.querySelector('.availability-cta__label');

  function currentLang() {
    var lang = window.i18n && window.i18n.currentLang ? window.i18n.currentLang : document.documentElement.lang;
    return lang === 'es' ? 'es' : 'en';
  }

  function setLabel() {
    var fallback = LABELS[currentLang()];
    var text = window.i18n && window.i18n.t ? window.i18n.t('cta.checkAvailability', fallback) : fallback;
    // i18n.t returns the key itself while translations are still loading.
    label.textContent = !text || text === 'cta.checkAvailability' ? fallback : text;
  }

  var ready = false;
  var targetInView = false;
  var observer = null;

  function update() {
    link.classList.toggle('is-visible', ready && !targetInView);
    // Hidden means out of the tab order too.
    link.tabIndex = ready && !targetInView ? 0 : -1;
  }

  // On the home page the button hides while the calendar section is on screen.
  function watchTarget() {
    if (observer) observer.disconnect();
    observer = null;
    targetInView = false;
    var target = document.getElementById(TARGET_ID);
    if (target && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(function (entries) {
        targetInView = entries[entries.length - 1].isIntersecting;
        update();
      }, { threshold: 0.12 });
      observer.observe(target);
    }
    update();
  }

  link.addEventListener('click', function (event) {
    var target = document.getElementById(TARGET_ID);
    if (!target) return; // another page: follow the link to the home page
    event.preventDefault();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  function mount() {
    document.body.appendChild(link);
    setLabel();
    watchTarget();
    // Appear once the page's opening animation has had a moment.
    setTimeout(function () {
      ready = true;
      setLabel();
      update();
    }, 1800);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);

  window.addEventListener('i18n:languageChange', setLabel);
  window.addEventListener('load', setLabel);
  // Pages swapped in without a full reload may add or remove the calendar section.
  document.addEventListener('arts/barba/transition/end', function () {
    setLabel();
    watchTarget();
  });
})();
