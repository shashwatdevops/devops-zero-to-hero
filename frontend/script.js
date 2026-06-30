/* ============================================================
   TaskFlow — Application Logic
   Vanilla JavaScript, organized into small reusable functions.
   No frameworks. State is held in-memory (demo only).
============================================================ */

/* ------------------------------------------------------------
   1. STATE
   `tasks` is the single source of truth. `filters` tracks the
   current search term and dropdown selection so render() can
   derive what to display.
------------------------------------------------------------ */
const state = {
  tasks: [
    { id: 1, title: 'Write deployment documentation', desc: 'Document the CI/CD pipeline steps', priority: 'high', status: 'in-progress', due: '2026-07-05' },
    { id: 2, title: 'Review pull request #142', desc: 'Backend auth refactor', priority: 'medium', status: 'todo', due: '2026-07-02' },
    { id: 3, title: 'Set up Grafana dashboard', desc: 'Add panels for API latency', priority: 'high', status: 'todo', due: '2026-06-28' },
    { id: 4, title: 'Update dependencies', desc: 'Patch npm audit findings', priority: 'low', status: 'done', due: '2026-06-20' },
    { id: 5, title: 'Plan sprint retro', desc: 'Prepare agenda and notes', priority: 'medium', status: 'done', due: '2026-06-25' },
  ],
  search: '',
  filter: 'all',
};

let nextId = 6; // simple incrementing id for new tasks

/* ------------------------------------------------------------
   2. DOM HELPERS
   Tiny shorthand wrappers so the rest of the code stays clean.
------------------------------------------------------------ */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ------------------------------------------------------------
   3. UTILITIES
------------------------------------------------------------ */

// Check whether a task is overdue (past due date and not completed).
function isOverdue(task) {
  if (!task.due || task.status === 'done') return false;
  return new Date(task.due) < new Date(new Date().toDateString());
}

// Human-friendly status label.
function statusLabel(status) {
  return { 'todo': 'To Do', 'in-progress': 'In Progress', 'done': 'Completed' }[status] || status;
}

/* ------------------------------------------------------------
   4. FILTERING
   Returns the subset of tasks matching the active search term
   and the active filter dropdown value.
------------------------------------------------------------ */
function getVisibleTasks() {
  const term = state.search.trim().toLowerCase();

  return state.tasks.filter((task) => {
    // Search match against title + description.
    const matchesSearch =
      !term ||
      task.title.toLowerCase().includes(term) ||
      task.desc.toLowerCase().includes(term);

    // Filter match based on dropdown selection.
    let matchesFilter = true;
    switch (state.filter) {
      case 'todo':        matchesFilter = task.status === 'todo'; break;
      case 'in-progress': matchesFilter = task.status === 'in-progress'; break;
      case 'done':        matchesFilter = task.status === 'done'; break;
      case 'high':        matchesFilter = task.priority === 'high'; break;
      default:            matchesFilter = true; // 'all'
    }

    return matchesSearch && matchesFilter;
  });
}

/* ------------------------------------------------------------
   5. RENDERING
------------------------------------------------------------ */

// Recalculate and paint the four statistics cards.
function renderStats() {
  const { tasks } = state;
  $('#statTotal').textContent    = tasks.length;
  $('#statProgress').textContent = tasks.filter((t) => t.status === 'in-progress').length;
  $('#statDone').textContent     = tasks.filter((t) => t.status === 'done').length;
  $('#statOverdue').textContent  = tasks.filter(isOverdue).length;
}

// Build the HTML for a single task row.
function taskTemplate(task) {
  const doneClass = task.status === 'done' ? 'done' : '';
  const overdueTag = isOverdue(task)
    ? '<span class="badge badge-high">Overdue</span>'
    : '';

  return `
    <div class="task-item ${doneClass}" data-id="${task.id}">
      <button class="task-check" data-action="toggle" aria-label="Toggle complete">✓</button>
      <div class="task-main">
        <div class="task-title">${task.title}</div>
        <div class="task-desc">${task.desc || ''}</div>
      </div>
      <div class="task-meta">
        ${overdueTag}
        <span class="badge badge-${task.priority}">${task.priority}</span>
        <span class="badge badge-status">${statusLabel(task.status)}</span>
        <span class="task-due">${task.due || '—'}</span>
        <button class="task-delete" data-action="delete" aria-label="Delete task">🗑</button>
      </div>
    </div>`;
}

// Render the task list (or the empty state when nothing matches).
function renderTasks() {
  const list = $('#taskList');
  const empty = $('#emptyState');
  const visible = getVisibleTasks();

  if (visible.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    list.innerHTML = visible.map(taskTemplate).join('');
  }
}

// Master render: refresh everything that depends on state.
function render() {
  renderStats();
  renderTasks();
}

/* ------------------------------------------------------------
   6. TASK ACTIONS
------------------------------------------------------------ */

// Toggle a task between completed and "to do".
function toggleTask(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  task.status = task.status === 'done' ? 'todo' : 'done';
  render();
}

// Remove a task by id.
function deleteTask(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  render();
}

// Add a new task from the modal form values.
function addTask(data) {
  state.tasks.unshift({ id: nextId++, ...data });
  render();
}

/* ------------------------------------------------------------
   7. MODAL CONTROL
------------------------------------------------------------ */
function openModal() {
  $('#modalBackdrop').classList.remove('hidden');
  $('#taskTitle').focus();
}
function closeModal() {
  $('#modalBackdrop').classList.add('hidden');
  $('#taskForm').reset();
}

/* ------------------------------------------------------------
   8. THEME (Dark / Light) with persistence
------------------------------------------------------------ */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('#themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('taskflow-theme', theme); } catch (_) {}
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
}
function initTheme() {
  let saved = 'light';
  try { saved = localStorage.getItem('taskflow-theme') || 'light'; } catch (_) {}
  applyTheme(saved);
}

/* ------------------------------------------------------------
   9. AUTH VIEW SWITCHING (UI only)
------------------------------------------------------------ */
function showDashboard() {
  $('#loginView').classList.add('hidden');
  $('#dashboardView').classList.remove('hidden');
}
function showLogin() {
  $('#dashboardView').classList.add('hidden');
  $('#loginView').classList.remove('hidden');
}

/* ------------------------------------------------------------
   10. SIDEBAR (mobile)
------------------------------------------------------------ */
function toggleSidebar() {
  $('#sidebar').classList.toggle('open');
}
function closeSidebar() {
  $('#sidebar').classList.remove('open');
}

/* ------------------------------------------------------------
   11. EVENT WIRING
   All listeners are attached in one place so the flow is easy
   to follow. Event delegation is used for the dynamic task list.
------------------------------------------------------------ */
function bindEvents() {
  // --- Login ---
  $('#loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showDashboard();
  });
  $('#logoutBtn').addEventListener('click', showLogin);

  // --- Theme toggle ---
  $('#themeToggle').addEventListener('click', toggleTheme);

  // --- Modal ---
  $('#openModalBtn').addEventListener('click', openModal);
  $('#closeModalBtn').addEventListener('click', closeModal);
  $('#cancelModalBtn').addEventListener('click', closeModal);
  // Close modal when clicking the dark backdrop (but not the modal itself).
  $('#modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });

  // --- Add task form submit ---
  $('#taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addTask({
      title: $('#taskTitle').value.trim(),
      desc: $('#taskDesc').value.trim(),
      priority: $('#taskPriority').value,
      status: $('#taskStatus').value,
      due: $('#taskDue').value,
    });
    closeModal();
  });

  // --- Search (live) ---
  $('#searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderTasks();
  });

  // --- Filter dropdown ---
  $('#filterSelect').addEventListener('change', (e) => {
    state.filter = e.target.value;
    renderTasks();
  });

  // --- Task list (event delegation for toggle + delete) ---
  $('#taskList').addEventListener('click', (e) => {
    const button = e.target.closest('[data-action]');
    if (!button) return;
    const id = Number(button.closest('.task-item').dataset.id);
    if (button.dataset.action === 'toggle') toggleTask(id);
    if (button.dataset.action === 'delete') deleteTask(id);
  });

  // --- Sidebar (mobile) ---
  $('#menuToggle').addEventListener('click', toggleSidebar);
  $('#sidebarOverlay').addEventListener('click', closeSidebar);

  // --- Close modal / sidebar on Escape ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeSidebar(); }
  });
}

/* ------------------------------------------------------------
   12. INIT
   Entry point: set theme, stamp the year, wire events, render.
------------------------------------------------------------ */
function init() {
  initTheme();
  $('#year').textContent = new Date().getFullYear();
  bindEvents();
  render();
}

document.addEventListener('DOMContentLoaded', init);
