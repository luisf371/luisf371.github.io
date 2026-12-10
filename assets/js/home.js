/**
 * tekky.cc - Homepage project renderer
 *
 * Reads data/projects.json and builds the project grid and its filter tabs.
 * Everything is created with DOM APIs (no innerHTML with data) so untrusted
 * fields can never inject markup. To change what shows up, edit the JSON.
 */
(function () {
  'use strict';

  var DATA_URL = './data/projects.json';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // --- project card --------------------------------------------------------
  function projectCard(project, index, badge) {
    var card = el('article', 'project-card');
    card.setAttribute('data-category', project.category);

    if (badge) card.appendChild(el('span', 'project-ribbon', badge));

    // Decorative: the title link below names the card and covers all of it.
    var img = el('img', project.banner ? 'project-banner' : 'project-banner project-banner--icon');
    img.alt = '';
    img.decoding = 'async';
    if (index > 1) img.loading = 'lazy'; // set before src, or the fetch starts eagerly
    img.src = project.banner || project.icon;
    card.appendChild(img);

    var body = el('div', 'project-body');

    var titleRow = el('div', 'project-title-row');
    var title = el('h3', 'project-title');
    var link = el('a', null, project.name);
    link.href = project.page;
    title.appendChild(link);
    titleRow.appendChild(title);
    if (project.version) {
      titleRow.appendChild(el('span', 'project-version', 'v' + project.version));
    }
    body.appendChild(titleRow);

    body.appendChild(el('p', 'project-desc', project.tagline));

    if (project.store) {
      var store = el('a', 'project-store', 'Chrome Web Store');
      store.href = project.store;
      store.target = '_blank';
      store.rel = 'noopener noreferrer';
      body.appendChild(store);
    } else if (project.category === 'extension') {
      body.appendChild(el('p', 'project-note', 'Coming soon to the Chrome Web Store'));
    }

    card.appendChild(body);
    return card;
  }

  // --- filtering -----------------------------------------------------------
  function buildFilters(bar, grid, categories, projects) {
    var buttons = [];

    function setActive(active) {
      buttons.forEach(function (b) {
        var on = b === active;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function make(id, label) {
      var btn = el('button', 'filter-btn', label);
      btn.type = 'button';
      btn.addEventListener('click', function () {
        setActive(btn);
        applyFilter(grid, id);
      });
      buttons.push(btn);
      bar.appendChild(btn);
    }

    make('all', 'All');
    categories.forEach(function (c) {
      // only show a category tab if at least one project uses it
      if (projects.some(function (p) { return p.category === c.id; })) {
        make(c.id, c.label);
      }
    });
    setActive(buttons[0]);
  }

  function applyFilter(grid, id) {
    var visible = 0;
    var cards = grid.querySelectorAll('.project-card');
    cards.forEach(function (card) {
      var show = id === 'all' || card.getAttribute('data-category') === id;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    // Tell assistive tech what the filter did; the grid changes silently otherwise.
    var status = document.getElementById('filter-status');
    if (status) {
      status.textContent = 'Showing ' + visible + ' of ' + cards.length + ' projects';
    }
  }

  // --- boot ----------------------------------------------------------------
  function render(grid, data) {
    var projects = data.projects || [];
    var categories = data.categories || [];
    var badges = {};
    categories.forEach(function (c) { badges[c.id] = c.badge; });
    projects.forEach(function (p, i) { grid.appendChild(projectCard(p, i, badges[p.category])); });

    var bar = document.getElementById('filter-bar');
    if (bar) buildFilters(bar, grid, categories, projects);
  }

  function showError(grid) {
    var note = el('p', 'load-error', 'The project list could not load. Reload the page, or ');
    var link = el('a', null, 'browse the projects on GitHub');
    link.href = 'https://github.com/luisf371';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    note.appendChild(link);
    note.appendChild(document.createTextNode('.'));
    grid.appendChild(note);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('project-grid');
    if (!grid) return; // not the homepage

    fetch(DATA_URL, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) { render(grid, data); })
      .catch(function (err) {
        console.error('tekky.cc: could not load projects.json', err);
        showError(grid);
      });
  });
})();
