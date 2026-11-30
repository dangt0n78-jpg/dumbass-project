const STORAGE_KEYS = {
  THEME: 'cpp-cp-theme',
  SIDEBAR: 'cpp-cp-sidebar-collapsed'
};

function readStorage(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function getInitialTheme() {
  const saved = readStorage(STORAGE_KEYS.THEME, 'dark');
  return saved === 'light' ? 'light' : 'dark';
}

function getInitialSidebarCollapsed() {
  if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
    return true;
  }
  return readStorage(STORAGE_KEYS.SIDEBAR, 'false') === 'true';
}

const state = {
  activeCategory: 'all',
  searchQuery: '',
  sidebarCollapsed: getInitialSidebarCollapsed(),
  theme: getInitialTheme(),
  activeTopicId: null
};

const listeners = new Set();

function notify(changeType) {
  const snapshot = getState();
  for (const listener of listeners) {
    listener(snapshot, changeType);
  }
}

export function getState() {
  return { ...state };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setCategory(categoryId) {
  const next = categoryId || 'all';
  if (state.activeCategory === next) return;
  state.activeCategory = next;
  notify('filter');
}

export function setSearchQuery(query) {
  const next = String(query ?? '');
  if (state.searchQuery === next) return;
  state.searchQuery = next;
  notify('filter');
}

export function resetFilters() {
  if (state.activeCategory === 'all' && state.searchQuery === '') return;
  state.activeCategory = 'all';
  state.searchQuery = '';
  notify('filter');
}

export function setSidebarCollapsed(collapsed) {
  const next = Boolean(collapsed);
  if (state.sidebarCollapsed === next) return;
  state.sidebarCollapsed = next;
  if (typeof window !== 'undefined' && window.innerWidth > 1024) {
    writeStorage(STORAGE_KEYS.SIDEBAR, String(next));
  }
  notify('sidebar');
}

export function toggleSidebar() {
  setSidebarCollapsed(!state.sidebarCollapsed);
}

export function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  writeStorage(STORAGE_KEYS.THEME, state.theme);
  notify('theme');
}

export function setActiveTopicId(topicId) {
  if (state.activeTopicId === topicId) return;
  state.activeTopicId = topicId;
  notify('scroll-spy');
}
