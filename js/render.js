import { escapeHtml, highlightCpp } from './highlighter.js';

const COPY_ICON = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
`;

const CHECK_ICON = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
`;

export function getCopyButtonMarkup(copied = false) {
  return copied
    ? `${CHECK_ICON}<span>Đã copy!</span>`
    : `${COPY_ICON}<span>Copy</span>`;
}

function formatInlineText(text) {
  const escaped = escapeHtml(text);
  return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function renderVisual(visual) {
  if (!visual || !visual.src) return '';
  return `
    <figure class="topic-visual">
      <img
        src="${escapeHtml(visual.src)}"
        alt="${escapeHtml(visual.alt || '')}"
        loading="lazy"
        onerror="this.closest('.topic-visual').style.display='none'"
      />
      <figcaption>${formatInlineText(visual.caption || '')}</figcaption>
    </figure>
  `;
}

function renderTerminal(terminal) {
  if (!terminal) return '';
  const traceItems = (terminal.trace || [])
    .map((line) => `<li class="trace-line">${escapeHtml(line)}</li>`)
    .join('');

  return `
    <div class="terminal-window">
      <div class="terminal-header">
        <div class="terminal-title-group">
          <span class="terminal-dots" aria-hidden="true">
            <span class="terminal-dot dot-red"></span>
            <span class="terminal-dot dot-yellow"></span>
            <span class="terminal-dot dot-green"></span>
          </span>
          <span class="terminal-title">bash — C++ Execution</span>
        </div>
        <button class="btn-replay-terminal" type="button">▶ Chạy lại</button>
      </div>
      <div class="terminal-body">
        <div class="terminal-cmd">
          <span class="terminal-prompt">$</span>
          <code>${escapeHtml(terminal.command || '')}</code>
        </div>
        <div class="terminal-section">
          <span class="terminal-badge badge-stdin">Input (Stdin)</span>
          <pre class="terminal-io"><code>${escapeHtml(terminal.input || '(Không có dữ liệu nhập)')}</code></pre>
        </div>
        <div class="terminal-section">
          <span class="terminal-badge badge-trace">Execution Trace</span>
          <ol class="terminal-trace">${traceItems}</ol>
        </div>
        <div class="terminal-section">
          <span class="terminal-badge badge-stdout">Output (Stdout)</span>
          <pre class="terminal-io terminal-stdout"><code>${escapeHtml(terminal.output || '')}</code></pre>
        </div>
      </div>
    </div>
  `;
}

export function filterTopics(topics, { activeCategory, searchQuery }) {
  const normalized = searchQuery.trim().toLowerCase();
  const terms = normalized ? normalized.split(/\s+/) : [];

  return topics.filter((topic) => {
    if (activeCategory !== 'all' && topic.category !== activeCategory) {
      return false;
    }

    if (terms.length === 0) {
      return true;
    }

    const haystack = [
      topic.title,
      topic.summary,
      topic.complexity,
      topic.tags.join(' '),
      topic.keyPoints.join(' '),
      topic.code
    ]
      .join('\n')
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}

export function renderChips(container, categories, topics, activeCategory) {
  const counts = new Map();
  for (const topic of topics) {
    counts.set(topic.category, (counts.get(topic.category) || 0) + 1);
  }

  const allChip = {
    id: 'all',
    label: 'Tất cả',
    count: topics.length
  };

  const items = [
    allChip,
    ...categories.map((cat) => ({
      id: cat.id,
      label: cat.label,
      count: counts.get(cat.id) || 0
    }))
  ];

  container.innerHTML = items
    .map((item) => {
      const isActive = item.id === activeCategory;
      return `
        <button
          type="button"
          class="chip-btn${isActive ? ' active' : ''}"
          data-category="${escapeHtml(item.id)}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span>${escapeHtml(item.label)}</span>
          <span class="chip-count">(${item.count})</span>
        </button>
      `;
    })
    .join('');
}

export function renderSidebar(container, categories, topics, activeTopicId) {
  const topicsByCategory = new Map(categories.map((cat) => [cat.id, []]));
  for (const topic of topics) {
    if (topicsByCategory.has(topic.category)) {
      topicsByCategory.get(topic.category).push(topic);
    }
  }

  const sections = new Map();
  for (const cat of categories) {
    const groupName = cat.group || 'Danh mục';
    if (!sections.has(groupName)) {
      sections.set(groupName, []);
    }
    sections.get(groupName).push(cat);
  }

  container.innerHTML = Array.from(sections.entries())
    .map(([groupName, groupCategories]) => {
      const groupsHtml = groupCategories
        .map((cat) => {
          const catTopics = topicsByCategory.get(cat.id) || [];
          const linksHtml = catTopics
            .map((topic) => {
              const isActive = topic.id === activeTopicId;
              return `
                <li>
                  <a
                    href="#topic-${escapeHtml(topic.id)}"
                    class="sidebar-link${isActive ? ' active' : ''}"
                    data-topic-id="${escapeHtml(topic.id)}"
                  >${escapeHtml(topic.title)}</a>
                </li>
              `;
            })
            .join('');

          return `
            <section class="sidebar-group">
              <h3 class="sidebar-group-title">${escapeHtml(cat.label)}</h3>
              <ul class="sidebar-list">${linksHtml}</ul>
            </section>
          `;
        })
        .join('');

      return `
        <div class="sidebar-section">
          <div class="sidebar-section-title">${escapeHtml(groupName)}</div>
          ${groupsHtml}
        </div>
      `;
    })
    .join('');
}

export function updateSidebarActiveLink(container, activeTopicId) {
  const links = container.querySelectorAll('.sidebar-link');
  for (const link of links) {
    const isMatch = link.dataset.topicId === activeTopicId;
    link.classList.toggle('active', isMatch);
  }
}

export function renderFeed(feedContainer, resultsInfoEl, filteredTopics, totalCount, categories, state) {
  const categoryMap = new Map(categories.map((c) => [c.id, c.label]));
  const hasFilter = state.activeCategory !== 'all' || state.searchQuery.trim() !== '';

  const statusText = hasFilter
    ? `Tìm thấy <strong>${filteredTopics.length}</strong> / ${totalCount} chủ đề phù hợp`
    : `Hiển thị toàn bộ <strong>${totalCount}</strong> chủ đề tra cứu C++`;

  resultsInfoEl.innerHTML = `
    <span>${statusText}</span>
    ${hasFilter ? '<button type="button" class="reset-btn" data-action="reset-filters">Hiển thị tất cả</button>' : ''}
  `;

  if (filteredTopics.length === 0) {
    feedContainer.innerHTML = `
      <div class="empty-state">
        <h3>Không tìm thấy kiến thức phù hợp</h3>
        <p>Thử từ khóa ngắn gọn hơn (ví dụ: <code>binpow</code>, <code>multiset</code>, <code>gcd</code>, <code>fast-io</code>) hoặc đặt lại bộ lọc.</p>
        <button type="button" class="reset-btn" data-action="reset-filters">Xóa bộ lọc</button>
      </div>
    `;
    return;
  }

  feedContainer.innerHTML = filteredTopics
    .map((topic) => {
      const catLabel = categoryMap.get(topic.category) || topic.category;
      const keyPointsHtml = topic.keyPoints
        .map((point) => `<li>${formatInlineText(point)}</li>`)
        .join('');
      const tagsHtml = topic.tags
        .map(
          (tag) =>
            `<button type="button" class="tag-btn" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`
        )
        .join('');

      return `
        <article
          class="topic-card"
          id="topic-${escapeHtml(topic.id)}"
          data-topic-id="${escapeHtml(topic.id)}"
          data-category="${escapeHtml(topic.category)}"
        >
          <header class="topic-header">
            <div class="topic-meta">
              <span class="category-badge">${escapeHtml(catLabel)}</span>
              <span class="complexity-badge">${escapeHtml(topic.complexity)}</span>
            </div>
            <h2 class="topic-title">${escapeHtml(topic.title)}</h2>
          </header>

          <p class="topic-summary">${formatInlineText(topic.summary)}</p>

          <ul class="topic-keypoints">
            ${keyPointsHtml}
          </ul>

          ${renderVisual(topic.visual)}

          <div class="code-block">
            <div class="code-header">
              <span class="code-lang">C++17</span>
              <button
                type="button"
                class="copy-btn"
                data-copy-id="${escapeHtml(topic.id)}"
                aria-label="Copy mã nguồn ${escapeHtml(topic.title)}"
              >
                ${getCopyButtonMarkup(false)}
              </button>
            </div>
            <pre class="code-pre"><code class="language-cpp">${highlightCpp(topic.code)}</code></pre>
          </div>

          ${renderTerminal(topic.terminal)}

          <div class="topic-tags">
            ${tagsHtml}
          </div>
        </article>
      `;
    })
    .join('');
}
