import { CATEGORIES, TOPICS } from '../data/index.js';
import {
  getState,
  subscribe,
  setCategory,
  setSearchQuery,
  resetFilters,
  toggleSidebar,
  setSidebarCollapsed,
  toggleTheme,
  setActiveTopicId
} from './state.js';
import {
  filterTopics,
  renderChips,
  renderSidebar,
  updateSidebarActiveLink,
  renderFeed,
  getCopyButtonMarkup
} from './render.js';

const SUN_ICON = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
`;

const MOON_ICON = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;

const topicById = new Map(TOPICS.map((topic) => [topic.id, topic]));
const copyTimers = new WeakMap();
const replayTimers = new WeakMap();
let scrollSpyObserver = null;

const dom = {
  sidebar: document.getElementById('sidebar'),
  sidebarToggle: document.getElementById('sidebar-toggle'),
  sidebarOverlay: document.getElementById('sidebar-overlay'),
  sidebarNav: document.getElementById('sidebar-nav'),
  chipsContainer: document.getElementById('category-chips'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.getElementById('theme-icon'),
  themeLabel: document.getElementById('theme-label'),
  resultsInfo: document.getElementById('results-info'),
  feed: document.getElementById('feed'),
  brandLink: document.getElementById('brand-link')
};

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  dom.themeIcon.innerHTML = isDark ? SUN_ICON : MOON_ICON;
  dom.themeLabel.textContent = isDark ? 'Sáng' : 'Tối';
  dom.themeToggle.title = isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
}

function applySidebar(collapsed) {
  dom.sidebar.classList.toggle('collapsed', collapsed);
  dom.sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
  const isMobile = window.innerWidth <= 1024;
  dom.sidebarOverlay.hidden = collapsed || !isMobile;
}

function setupScrollSpy() {
  if (scrollSpyObserver) {
    scrollSpyObserver.disconnect();
    scrollSpyObserver = null;
  }

  const cards = dom.feed.querySelectorAll('.topic-card');
  if (cards.length === 0) return;

  const visibleIds = new Set();

  scrollSpyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.dataset.topicId;
        if (!id) continue;
        if (entry.isIntersecting) {
          visibleIds.add(id);
        } else {
          visibleIds.delete(id);
        }
      }

      if (visibleIds.size > 0) {
        const firstVisible = Array.from(cards).find((card) =>
          visibleIds.has(card.dataset.topicId)
        );
        if (firstVisible) {
          setActiveTopicId(firstVisible.dataset.topicId);
        }
      }
    },
    {
      root: null,
      rootMargin: '-140px 0px -55% 0px',
      threshold: 0.01
    }
  );

  for (const card of cards) {
    scrollSpyObserver.observe(card);
  }
}

function renderFilteredView(state) {
  const filtered = filterTopics(TOPICS, state);
  renderChips(dom.chipsContainer, CATEGORIES, TOPICS, state.activeCategory);
  renderFeed(dom.feed, dom.resultsInfo, filtered, TOPICS.length, CATEGORIES, state);
  dom.searchClear.hidden = state.searchQuery.length === 0;

  if (filtered.length > 0) {
    const firstId = filtered[0].id;
    const stillVisible = filtered.some((t) => t.id === state.activeTopicId);
    if (!stillVisible) {
      setActiveTopicId(firstId);
    }
  } else {
    setActiveTopicId(null);
  }

  setupScrollSpy();
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function handleCopyClick(button) {
  const topicId = button.dataset.copyId;
  const topic = topicById.get(topicId);
  if (!topic) return;

  copyTextToClipboard(topic.code)
    .then(() => {
      const existingTimer = copyTimers.get(button);
      if (existingTimer) clearTimeout(existingTimer);

      button.classList.add('copied');
      button.innerHTML = getCopyButtonMarkup(true);

      const timer = setTimeout(() => {
        button.classList.remove('copied');
        button.innerHTML = getCopyButtonMarkup(false);
        copyTimers.delete(button);
      }, 1800);

      copyTimers.set(button, timer);
    })
    .catch(() => {
      // Clipboard failed silently
    });
}

function handleReplayTerminal(button) {
  const terminal = button.closest('.terminal-window');
  if (!terminal) return;

  const existingTimers = replayTimers.get(terminal);
  if (existingTimers) {
    for (const id of existingTimers) clearTimeout(id);
  }

  const lines = Array.from(terminal.querySelectorAll('.trace-line'));
  if (lines.length === 0) return;

  for (const line of lines) {
    line.classList.add('is-hidden');
    line.classList.remove('is-active');
  }

  button.textContent = '⏳ Đang chạy...';
  const timers = [];

  lines.forEach((line, idx) => {
    const timer = setTimeout(() => {
      lines.forEach((l) => l.classList.remove('is-active'));
      line.classList.remove('is-hidden');
      line.classList.add('is-active');

      if (idx === lines.length - 1) {
        const doneTimer = setTimeout(() => {
          line.classList.remove('is-active');
          button.textContent = '▶ Chạy lại';
          replayTimers.delete(terminal);
        }, 400);
        timers.push(doneTimer);
      }
    }, (idx + 1) * 220);

    timers.push(timer);
  });

  replayTimers.set(terminal, timers);
}

function scrollToTopic(topicId) {
  const card = document.getElementById(`topic-${topicId}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveTopicId(topicId);
  }
}

function bindEvents() {
  dom.sidebarToggle.addEventListener('click', () => {
    toggleSidebar();
  });

  dom.sidebarOverlay.addEventListener('click', () => {
    setSidebarCollapsed(true);
  });

  dom.themeToggle.addEventListener('click', () => {
    toggleTheme();
  });

  dom.brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    resetFilters();
    dom.searchInput.value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  dom.chipsContainer.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip-btn');
    if (!chip) return;
    setCategory(chip.dataset.category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  dom.sidebarNav.addEventListener('click', (e) => {
    const link = e.target.closest('.sidebar-link');
    if (!link) return;
    e.preventDefault();

    const topicId = link.dataset.topicId;
    if (!topicId) return;

    if (!document.getElementById(`topic-${topicId}`)) {
      dom.searchInput.value = '';
      resetFilters();
    }

    scrollToTopic(topicId);

    if (window.innerWidth <= 1024) {
      setSidebarCollapsed(true);
    }
  });

  dom.searchInput.addEventListener('input', (e) => {
    setSearchQuery(e.target.value);
  });

  dom.searchClear.addEventListener('click', () => {
    dom.searchInput.value = '';
    setSearchQuery('');
    dom.searchInput.focus();
  });

  const handleResetAction = (e) => {
    const btn = e.target.closest('[data-action="reset-filters"]');
    if (!btn) return;
    dom.searchInput.value = '';
    resetFilters();
  };

  dom.resultsInfo.addEventListener('click', handleResetAction);

  dom.feed.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.copy-btn');
    if (copyBtn) {
      handleCopyClick(copyBtn);
      return;
    }

    const replayBtn = e.target.closest('.btn-replay-terminal');
    if (replayBtn) {
      handleReplayTerminal(replayBtn);
      return;
    }

    const tagBtn = e.target.closest('.tag-btn');
    if (tagBtn) {
      const tag = tagBtn.dataset.tag || '';
      dom.searchInput.value = tag;
      setCategory('all');
      setSearchQuery(tag);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    handleResetAction(e);
  });

  document.addEventListener('keydown', (e) => {
    const isCtrlK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
    const targetTag = e.target?.tagName;
    const isTyping =
      targetTag === 'INPUT' || targetTag === 'TEXTAREA' || e.target?.isContentEditable;
    const isSlashShortcut = e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey;

    if (isCtrlK || isSlashShortcut) {
      e.preventDefault();
      dom.searchInput.focus();
      dom.searchInput.select();
      return;
    }

    if (e.key === 'Escape') {
      if (document.activeElement === dom.searchInput && dom.searchInput.value !== '') {
        dom.searchInput.value = '';
        setSearchQuery('');
      } else if (document.activeElement === dom.searchInput) {
        dom.searchInput.blur();
      } else if (window.innerWidth <= 1024 && !getState().sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    }
  });

  window.addEventListener('resize', () => {
    applySidebar(getState().sidebarCollapsed);
  });
}

function init() {
  const initialState = getState();
  applyTheme(initialState.theme);
  applySidebar(initialState.sidebarCollapsed);

  renderSidebar(dom.sidebarNav, CATEGORIES, TOPICS, initialState.activeTopicId);
  renderFilteredView(initialState);
  updateSidebarActiveLink(dom.sidebarNav, getState().activeTopicId);

  subscribe((nextState, changeType) => {
    if (changeType === 'theme') {
      applyTheme(nextState.theme);
    } else if (changeType === 'sidebar') {
      applySidebar(nextState.sidebarCollapsed);
    } else if (changeType === 'filter') {
      renderFilteredView(nextState);
    } else if (changeType === 'scroll-spy') {
      updateSidebarActiveLink(dom.sidebarNav, nextState.activeTopicId);
    }
  });

  bindEvents();
}

init();
