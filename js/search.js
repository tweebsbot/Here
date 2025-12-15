// Tweebsbot Makes... - Search Functionality
// Uses Fuse.js for fuzzy search

// Search index - all posts data
const searchIndex = [
  {
    title: "CSV Log Syncer - Time-Series Visualization Tool",
    url: "/posts/csv-log-syncer.html",
    category: "Programming",
    date: "2024-12-14",
    tags: ["JavaScript", "Chart.js", "Data Visualization"],
    excerpt: "A browser-based tool for analyzing CSV time-series data alongside correlated log files with synchronized navigation."
  },
  {
    title: "ESP32 Weather Station with OLED Display",
    url: "/posts/esp32-weather-station.html",
    category: "Electronics",
    date: "2024-12-14",
    tags: ["ESP32", "Arduino", "Sensors", "I2C"],
    excerpt: "Build a compact weather monitoring station using an ESP32, BME280 sensor, and a 0.96\" OLED display."
  },
  {
    title: "Python File Organizer Script",
    url: "/posts/python-file-organizer.html",
    category: "Programming",
    date: "2024-12-10",
    tags: ["Python", "Automation", "Scripts"],
    excerpt: "A simple Python script to automatically organize your downloads folder by file type."
  },
  {
    title: "Getting Started with Custom PCB Design",
    url: "/posts/custom-pcb-guide.html",
    category: "Electronics",
    date: "2024-12-05",
    tags: ["PCB", "KiCad", "Tutorial"],
    excerpt: "A beginner's guide to designing your first custom PCB using KiCad, from schematic to fabrication."
  },
  {
    title: "Useful Reference Materials & Datasheets",
    url: "/posts/useful-references.html",
    category: "Resources",
    date: "2024-12-01",
    tags: ["Reference", "PDFs", "Datasheets"],
    excerpt: "A curated collection of datasheets, pinout diagrams, and reference documents I frequently use."
  }
];

// Fuse.js configuration
const fuseOptions = {
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'tags', weight: 0.3 },
    { name: 'excerpt', weight: 0.2 },
    { name: 'category', weight: 0.1 }
  ],
  threshold: 0.4,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2
};

let fuse = null;

// Initialize Fuse.js when library is loaded
function initSearch() {
  if (typeof Fuse !== 'undefined') {
    fuse = new Fuse(searchIndex, fuseOptions);
  }
}

// Perform search
function performSearch(query) {
  if (!fuse || !query.trim()) {
    return [];
  }
  return fuse.search(query).slice(0, 5); // Limit to 5 results
}

// Render search results
function renderResults(results, container) {
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = '<div class="search-no-results">No results found</div>';
    return;
  }

  const html = results.map(result => {
    const post = result.item;
    const tagsHtml = post.tags.slice(0, 3).map(tag =>
      `<span class="search-result-tag">${tag}</span>`
    ).join('');

    return `
      <a href="${post.url}" class="search-result">
        <div class="search-result-header">
          <span class="search-result-category">${post.category}</span>
          <span class="search-result-date">${post.date}</span>
        </div>
        <div class="search-result-title">${post.title}</div>
        <div class="search-result-excerpt">${post.excerpt}</div>
        <div class="search-result-tags">${tagsHtml}</div>
      </a>
    `;
  }).join('');

  container.innerHTML = html;
}

// Initialize search UI
document.addEventListener('DOMContentLoaded', function() {
  const searchToggle = document.getElementById('search-toggle');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const searchClose = document.getElementById('search-close');

  if (!searchToggle || !searchOverlay) return;

  // Initialize Fuse.js
  initSearch();

  // Open search
  searchToggle.addEventListener('click', function(e) {
    e.preventDefault();
    searchOverlay.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
  });

  // Close search
  function closeSearch() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = '';
  }

  searchClose.addEventListener('click', closeSearch);

  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
  });

  // Close when clicking overlay background
  searchOverlay.addEventListener('click', function(e) {
    if (e.target === searchOverlay) {
      closeSearch();
    }
  });

  // Search on input
  let debounceTimer;
  searchInput.addEventListener('input', function() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = searchInput.value;
      if (query.length >= 2) {
        const results = performSearch(query);
        renderResults(results, searchResults);
      } else {
        searchResults.innerHTML = '';
      }
    }, 150);
  });

  // Keyboard shortcut to open search (Ctrl+K or Cmd+K)
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchOverlay.classList.add('active');
      searchInput.focus();
      document.body.style.overflow = 'hidden';
    }
  });
});
