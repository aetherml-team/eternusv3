/**
 * Going back never replays a page's intro animation.
 *
 * The intro is skipped when the visitor arrives with the browser's Back or Forward button, or
 * from the Terms or Privacy page (their "Back to home" button and logo are ordinary links, so
 * the browser reports them as a new visit, not as going back).
 *
 * Must run right after the #js-preloader element and before js/app.js. The intro is skipped by
 * taking its element out of the page, which is how pages without one (Terms, Privacy) already
 * load, so it works whichever copy of app.js the browser has cached.
 */
(function () {
  try {
    var el = document.getElementById('js-preloader');
    if (!el) return;

    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var wentBack = !!nav && nav.type === 'back_forward';

    var fromLegalPage = false;
    if (document.referrer) {
      var from = new URL(document.referrer);
      fromLegalPage = from.origin === location.origin && /\/(terms|privacy)(\.html)?$/.test(from.pathname);
    }

    if (wentBack || fromLegalPage) {
      el.parentNode.removeChild(el);
    }
  } catch (e) { }
})();
