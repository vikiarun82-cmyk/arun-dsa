/* ============================================================
   ARUN DSA — app.js
   Progress tracker: renders DSA_DATA, localStorage persistence,
   search + difficulty filter, sidebar nav, reset.
   ============================================================ */

(function () {
  'use strict';

  /* ---- Storage helpers ---- */
  const STORAGE_KEY = 'arun_dsa_progress';

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch { return {}; }
  }

  function saveProgress(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  /* ---- State ---- */
  let progress = loadProgress(); // { "problemKey": true, ... }
  let openCards = {};            // { "subtopicKey": true }

  /* ---- Helpers ---- */
  function problemKey(topicId, subtopicId, problemName) {
    return `${topicId}|${subtopicId}|${problemName}`;
  }

  function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  /* ---- Compute total counts ---- */
  function computeTotals() {
    let total = 0, done = 0;
    const byTopic = {};
    DSA_DATA.forEach(topic => {
      let tTotal = 0, tDone = 0;
      topic.subtopics.forEach(sub => {
        sub.problems.forEach(p => {
          const k = problemKey(topic.id, sub.id, p.name);
          tTotal++;
          if (progress[k]) tDone++;
        });
      });
      byTopic[topic.id] = { total: tTotal, done: tDone };
      total += tTotal;
      done += tDone;
    });
    return { total, done, byTopic };
  }

  /* ---- Render sidebar nav ---- */
  function renderNav(byTopic) {
    const nav = document.getElementById('topicNav');
    nav.innerHTML = '';
    DSA_DATA.forEach(topic => {
      const { total, done } = byTopic[topic.id];
      const item = document.createElement('div');
      item.className = 'nav-item';
      item.dataset.topicId = topic.id;
      item.innerHTML = `
        <span class="nav-item-name">${topic.name}</span>
        <span class="nav-item-count">${done}/${total}</span>
      `;
      item.addEventListener('click', () => {
        const el = document.getElementById('topic-' + topic.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Close sidebar on mobile
          if (window.innerWidth < 768) closeSidebar();
        }
      });
      nav.appendChild(item);
    });
  }

  /* ---- Update overall progress bar ---- */
  function updateOverall() {
    const { total, done, byTopic } = computeTotals();
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('overallCount').textContent =
      String(done).padStart(3, '0') + '/' + String(total).padStart(3, '0');
    document.getElementById('overallBar').style.width = pct + '%';
    renderNav(byTopic);
    return byTopic;
  }

  /* ---- Update topic-level trace bar & counter ---- */
  function updateTopicTrace(topicId) {
    const topicEl = document.getElementById('topic-' + topicId);
    if (!topicEl) return;
    const topic = DSA_DATA.find(t => t.id === topicId);
    if (!topic) return;
    let total = 0, done = 0;
    topic.subtopics.forEach(sub => {
      sub.problems.forEach(p => {
        total++;
        if (progress[problemKey(topicId, sub.id, p.name)]) done++;
      });
    });
    const pct = total ? (done / total) * 100 : 0;
    const fill = topicEl.querySelector('.topic-trace-fill');
    if (fill) fill.style.width = pct + '%';
    const label = topicEl.querySelector('.topic-count-label');
    if (label) label.textContent = `${done} / ${total}`;
  }

  /* ---- Update subtopic card counter & trace ---- */
  function updateSubtopicCard(topicId, subId) {
    const cardEl = document.getElementById(`sub-${topicId}-${subId}`);
    if (!cardEl) return;
    const topic = DSA_DATA.find(t => t.id === topicId);
    if (!topic) return;
    const sub = topic.subtopics.find(s => s.id === subId);
    if (!sub) return;
    let total = sub.problems.length, done = 0;
    sub.problems.forEach(p => {
      if (progress[problemKey(topicId, subId, p.name)]) done++;
    });
    const pct = total ? (done / total) * 100 : 0;
    const counter = cardEl.querySelector('.subtopic-counter');
    if (counter) counter.textContent = `${done}/${total}`;
    const fill = cardEl.querySelector('.sub-trace-fill');
    if (fill) fill.style.width = pct + '%';
    if (done === total && total > 0) cardEl.classList.add('completed');
    else cardEl.classList.remove('completed');
  }

  /* ---- Toggle a single problem ---- */
  function toggleProblem(topicId, subId, problemName, itemEl) {
    const key = problemKey(topicId, subId, problemName);
    progress[key] = !progress[key];
    saveProgress(progress);
    if (progress[key]) itemEl.classList.add('done');
    else itemEl.classList.remove('done');
    updateSubtopicCard(topicId, subId);
    updateTopicTrace(topicId);
    updateOverall();
  }

  /* ---- Build a problem item element ---- */
  function buildProblemItem(p, topicId, subId) {
    const key = problemKey(topicId, subId, p.name);
    const isDone = !!progress[key];
    const item = document.createElement('div');
    item.className = 'problem-item' + (isDone ? ' done' : '');
    item.dataset.name = p.name.toLowerCase();
    item.dataset.difficulty = p.difficulty;

    item.innerHTML = `
      <div class="problem-check" aria-hidden="true"></div>
      <span class="diff-badge diff-${p.difficulty}">${p.difficulty[0]}</span>
      <span class="problem-label">${p.name}</span>
      ${p.link ? `<a class="problem-link" href="${p.link}" target="_blank" rel="noopener" title="Open on LeetCode" onclick="event.stopPropagation()">↗</a>` : ''}
    `;

    item.addEventListener('click', () => toggleProblem(topicId, subId, p.name, item));

    return item;
  }

  /* ---- Build a subtopic card ---- */
  function buildSubtopicCard(sub, topicId) {
    const subKey = `${topicId}|${sub.id}`;
    const isOpen = !!openCards[subKey];
    const total = sub.problems.length;
    let done = 0;
    sub.problems.forEach(p => {
      if (progress[problemKey(topicId, sub.id, p.name)]) done++;
    });
    const pct = total ? (done / total) * 100 : 0;
    const isCompleted = done === total && total > 0;

    const card = document.createElement('div');
    card.className = 'subtopic-card' + (isOpen ? ' open' : '') + (isCompleted ? ' completed' : '');
    card.id = `sub-${topicId}-${sub.id}`;

    const head = document.createElement('div');
    head.className = 'subtopic-head';
    head.innerHTML = `
      <span class="subtopic-name">${sub.name}</span>
      <span class="subtopic-meta">
        <span class="subtopic-counter">${done}/${total}</span>
        <span class="subtopic-toggle">▼</span>
      </span>
    `;

    const trace = document.createElement('div');
    trace.className = 'sub-trace';
    trace.innerHTML = `<div class="sub-trace-fill" style="width:${pct}%"></div>`;

    const list = document.createElement('div');
    list.className = 'problem-list';

    sub.problems.forEach(p => {
      list.appendChild(buildProblemItem(p, topicId, sub.id));
    });

    head.addEventListener('click', () => {
      const wasOpen = card.classList.contains('open');
      card.classList.toggle('open');
      openCards[subKey] = !wasOpen;
    });

    card.appendChild(head);
    card.appendChild(trace);
    card.appendChild(list);

    return card;
  }

  /* ---- Build full content ---- */
  function renderContent(filter = '', difficulty = 'all') {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const query = filter.toLowerCase().trim();
    let anyVisible = false;

    DSA_DATA.forEach(topic => {
      const section = document.createElement('div');
      section.className = 'topic-section';
      section.id = 'topic-' + topic.id;

      // Compute topic totals for this render pass
      let tTotal = 0, tDone = 0;
      topic.subtopics.forEach(sub => {
        sub.problems.forEach(p => {
          tTotal++;
          if (progress[problemKey(topic.id, sub.id, p.name)]) tDone++;
        });
      });
      const tPct = tTotal ? (tDone / tTotal) * 100 : 0;

      // Header
      section.innerHTML = `
        <div class="topic-header">
          <div class="topic-icon">${topic.icon}</div>
          <div class="topic-title-wrap">
            <div class="topic-title">${topic.name}</div>
            <div class="topic-sub">${topic.subtopics.length} pattern${topic.subtopics.length !== 1 ? 's' : ''}</div>
          </div>
          <div class="topic-summary">
            <span class="topic-count-label">${tDone} / ${tTotal}</span>
            <div class="topic-trace"><div class="topic-trace-fill" style="width:${tPct}%"></div></div>
          </div>
        </div>
      `;

      const grid = document.createElement('div');
      grid.className = 'subtopics-grid';
      let sectionVisible = false;

      topic.subtopics.forEach(sub => {
        const card = buildSubtopicCard(sub, topic.id);

        // Apply search + difficulty filter
        if (query || difficulty !== 'all') {
          const items = card.querySelectorAll('.problem-item');
          let cardHasVisible = false;
          items.forEach(item => {
            const nameMatch = !query || item.dataset.name.includes(query) ||
                              sub.name.toLowerCase().includes(query) ||
                              topic.name.toLowerCase().includes(query);
            const diffMatch = difficulty === 'all' || item.dataset.difficulty === difficulty;
            if (nameMatch && diffMatch) {
              item.classList.remove('hidden');
              cardHasVisible = true;
            } else {
              item.classList.add('hidden');
            }
          });
          if (cardHasVisible) {
            card.classList.add('open'); // auto-expand on filter
            sectionVisible = true;
          } else {
            card.style.display = 'none';
          }
        } else {
          sectionVisible = true;
        }

        grid.appendChild(card);
      });

      if (sectionVisible) {
        section.appendChild(grid);
        content.appendChild(section);
        anyVisible = true;
      }
    });

    if (!anyVisible) {
      content.innerHTML = `
        <div class="empty-state">
          <h2>No problems found</h2>
          <p>Try a different search term or difficulty level.</p>
        </div>
      `;
    }
  }

  /* ---- Sidebar open/close ---- */
  function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('overlay').classList.add('active');
  }

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
  }

  /* ---- Scroll spy for sidebar nav ---- */
  function initScrollSpy() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace('topic-', '');
          document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.toggle('active', el.dataset.topicId === id);
          });
        }
      });
    }, {
      rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h') || '56')}px 0px -60% 0px`,
      threshold: 0
    });

    document.querySelectorAll('.topic-section').forEach(el => observer.observe(el));
  }

  /* ---- Init ---- */
  function init() {
    // Footer year
    const yr = document.getElementById('year');
    if (yr) yr.textContent = new Date().getFullYear();

    // Initial render
    renderContent();
    updateOverall();

    // Add overlay element
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.id = 'overlay';
    overlay.addEventListener('click', closeSidebar);
    document.body.appendChild(overlay);

    // Scroll spy
    initScrollSpy();

    // Menu toggle
    document.getElementById('menuToggle').addEventListener('click', () => {
      const sidebar = document.getElementById('sidebar');
      if (sidebar.classList.contains('open')) closeSidebar();
      else openSidebar();
    });

    // Search
    let searchTimer;
    document.getElementById('searchInput').addEventListener('input', e => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        renderContent(e.target.value, document.getElementById('difficultyFilter').value);
        updateOverall();
        initScrollSpy();
      }, 200);
    });

    // Difficulty filter
    document.getElementById('difficultyFilter').addEventListener('change', e => {
      renderContent(document.getElementById('searchInput').value, e.target.value);
      updateOverall();
      initScrollSpy();
    });

    // Reset
    document.getElementById('resetBtn').addEventListener('click', () => {
      if (confirm('Reset all progress? This cannot be undone.')) {
        progress = {};
        openCards = {};
        saveProgress(progress);
        renderContent();
        updateOverall();
        initScrollSpy();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);

})();
