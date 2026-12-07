/**
 * Navigation and shared page behavior
 *
 * 1. Marks the current page link with aria-current="page" based on the file name.
 * 2. Toggles the mobile menu (button + aria-expanded + Escape to close).
 * 3. Writes the current year into the footer (done here, not inline, because
 *    the page CSP blocks inline scripts).
 *
 * Usage: include at the end of each HTML file with <script src="js/nav.js">.
 * Source: docs/requirements.md FR-2 (navigation indicates current page), US-9
 */

(function () {
  'use strict';

  // --- 1. Current page marker -------------------------------------------
  // "/" (what run.bat opens) has an empty file name; treat it as the Home page.
  var currentFileName = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link[data-page]').forEach(function (link) {
    if (link.getAttribute('data-page') === currentFileName) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // --- 2. Mobile menu -----------------------------------------------------
  var menuButton = document.querySelector('.mobile-menu-btn');
  var menuList = document.getElementById('main-nav');

  if (menuButton && menuList) {
    var setOpen = function (open) {
      menuList.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };

    menuButton.addEventListener('click', function () {
      setOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuList.classList.contains('open')) {
        setOpen(false);
        menuButton.focus();
      }
    });

    // Reset state when the viewport grows to the desktop layout.
    window.matchMedia('(min-width: 768px)').addEventListener('change', function (event) {
      if (event.matches) { setOpen(false); }
    });
  }

  // --- 3. Footer year -----------------------------------------------------
  var yearEl = document.getElementById('current-year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }
})();
