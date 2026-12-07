/**
 * Projects filtering (FR-7)
 *
 * - Buttons are real <button> elements, so Enter and Space already trigger
 *   "click" natively; no separate keyboard handler is needed.
 * - Cards are hidden/shown with the .hidden utility class.
 * - aria-pressed on the buttons reflects the active filter.
 * - No innerHTML or inline handlers (security.md).
 */
(function () {
  'use strict';

  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  function filterByCategory(category) {
    filterButtons.forEach(function (btn) {
      var isActive = btn.getAttribute('data-filter') === category;
      btn.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach(function (card) {
      var matches = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('hidden', !matches);
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      filterByCategory(button.getAttribute('data-filter'));
    });
  });
})();
