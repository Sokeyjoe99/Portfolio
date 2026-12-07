/**
 * Navigation Highlighter
 * 
 * Marks the current page link with aria-current="page" based on the current
 * file name extracted from the window location path.
 * 
 * Usage: Place this script at the end of each HTML file. The script will
 * automatically determine the current page and update the navigation.
 * 
 * Source: docs/requirements.md FR-2 (navigation indicates current page)
 */

(function() {
  'use strict';

  // Get the current pathname (e.g., "/index.html")
  const currentPath = window.location.pathname;
  
  // Extract just the filename without path and query string
  const currentFileName = currentPath.split('/').pop().split('?')[0];

  // Find all nav links that point to HTML files in the src directory
  const navLinks = document.querySelectorAll('.nav-link[data-page]');

  navLinks.forEach(function(link) {
    var target = link.getAttribute('data-page');
    
    // Remove aria-current if it doesn't match the current page
    if (target === currentFileName) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

})();