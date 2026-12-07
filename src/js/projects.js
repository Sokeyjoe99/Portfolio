/**
 * Projects filtering functionality
 * 
 * Implements category-based filtering for projects.
 * - Uses addEventListener for keyboard and click events
 * - Toggles .hidden class on project cards
 * - Maintains aria-pressed state on filter buttons
 * 
 * Source: docs/requirements.md FR-7 (filtering)
 */

(function () {
  'use strict';

  // Cache DOM elements
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  /**
   * Filter projects by category
   * @param {string} category - Category to filter by ('all', 'Infrastructure', 'Software', 'Security')
   */
  function filterByCategory(category) {
    // Reset all button aria-pressed states
    filterButtons.forEach(function (btn) {
      var filtered = btn.getAttribute('data-filter') === category;
      btn.setAttribute('aria-pressed', String(filtered));
    });

    // Hide or show cards based on category
    projectCards.forEach(function (card) {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  // Initialize button event listeners for both click and keyboard events
  filterButtons.forEach(function (button) {
    // Click handler
    button.addEventListener('click', function () {
      var category = button.getAttribute('data-filter');
      filterByCategory(category);
    });

    // Keyboard handler - toggle on Enter or Space key press
    button.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  });

  // Initial filter: show all projects
  filterByCategory('all');

})();