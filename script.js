// Tab Switcher and Interactivity Script
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Feather icons
  if (window.feather) {
    feather.replace();
  }

  // Handle URL hash navigation on load
  const currentHash = window.location.hash.replace('#', '');
  if (currentHash && ['home', 'work-projects'].includes(currentHash)) {
    switchTab(currentHash);
  }
});

// Global tab switching function
function switchTab(tabId) {
  // Update nav buttons
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    if (tab.getAttribute('data-tab') === tabId) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  // Update tab content panes
  const panes = document.querySelectorAll('.tab-pane');
  panes.forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Update URL Hash without scrolling unexpectedly
  history.replaceState(null, null, `#${tabId}`);

  // Scroll to top smooth
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-initialize icons if necessary
  if (window.feather) {
    feather.replace();
  }
}
