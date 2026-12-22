// The full case studies stay readable when JavaScript is unavailable.
(() => {
  const portfolio = document.querySelector('.social-portfolio');
  const clients = [...portfolio.querySelectorAll('.social-case-study')];
  const sections = clients.map(client => [...client.querySelectorAll('.social-panel')]);

  function makeTabs(panels, label, className, activate) {
    const list = document.createElement('div');
    list.className = 'social-tabs ' + className;
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', label);
    const tabs = panels.map((panel, index) => {
      const heading = panel.querySelector('h2, h3');
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = panel.id + '-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      tab.textContent = heading.textContent;
      if (panel.dataset.shortName) {
        tab.setAttribute('aria-label', heading.textContent);
        tab.dataset.shortName = panel.dataset.shortName;
      }
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', event => {
        const next = {
          ArrowLeft: (index + panels.length - 1) % panels.length,
          ArrowRight: (index + 1) % panels.length,
          Home: 0,
          End: panels.length - 1
        }[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        tabs[next].focus();
        activate(next);
      });
      list.append(tab);
      return tab;
    });
    panels[0].before(list);

    return selected => tabs.forEach((tab, index) => {
      tab.tabIndex = index === selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(index === selected));
      panels[index].hidden = index !== selected;
    });
  }

  // Keep the same section selected when comparing clients.
  let currentClient;
  let currentSection;
  const showClient = makeTabs(clients, 'Instagram clients', 'social-client-tabs',
    index => select(index, currentSection));
  const showSections = sections.map((panels, i) =>
    makeTabs(panels, clients[i].querySelector('h2').textContent + ' sections',
      'social-section-tabs', index => select(i, index)));

  function select(client, section, updateUrl = true) {
    currentClient = client;
    currentSection = section;
    showClient(client);
    showSections.forEach(show => show(section));
    if (updateUrl && location.protocol !== 'file:') {
      const target = section === 0 ? clients[client] : sections[client][section];
      history.replaceState(null, '', '#' + target.id);
    }
  }

  // Preserve old links to SMC's #selected-content and #performance.
  function openLinkedSection() {
    const target = document.getElementById(location.hash.slice(1));
    const client = clients.indexOf(target?.closest('.social-case-study'));
    if (client < 0) {
      select(clients.indexOf(document.getElementById('a-la-vieille-russie')), 0, false);
      return;
    }
    const section = sections[client].indexOf(target.closest('.social-panel'));
    select(client, Math.max(section, 0), false);
  }

  // On phones the same three photos act as selectors for a single caption.
  portfolio.querySelectorAll('.social-content-grid').forEach(grid => {
    const cards = [...grid.querySelectorAll('.social-content-card')];
    const picker = document.createElement('div');
    picker.className = 'social-thumbs';
    picker.setAttribute('role', 'group');
    picker.setAttribute('aria-label', 'Choose a post');
    const buttons = cards.map((card, index) => {
      const button = document.createElement('button');
      const preview = card.querySelector('img').cloneNode();
      card.id = grid.closest('.social-panel').id + '-post-' + index;
      button.type = 'button';
      button.setAttribute('aria-controls', card.id);
      button.setAttribute('aria-label', 'Show ' + card.querySelector('h4').textContent);
      preview.alt = '';
      button.append(preview);
      button.addEventListener('click', () => choose(index));
      picker.append(button);
      return button;
    });
    function choose(index) {
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === index));
        cards[i].classList.toggle('is-current', i === index);
      });
    }
    choose(0);
    grid.before(picker);
  });

  openLinkedSection();
  window.addEventListener('hashchange', openLinkedSection);
})();
