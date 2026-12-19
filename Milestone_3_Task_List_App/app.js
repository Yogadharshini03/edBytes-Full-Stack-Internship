const list = document.getElementById('list');
const message = document.getElementById('message');
const emptyState = document.getElementById('empty-state');
const countBadge = document.getElementById('count');
const form = document.getElementById('form');
const input = document.getElementById('text');

const STORAGE_KEY = 'practice-tasks';

let tasks = [];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      tasks = saved.filter((item) => typeof item === 'string' && item.trim().length > 0);
    }
  } catch {
    tasks = [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    setMessage('Could not save tasks in this browser.', 'error');
  }
}

function setMessage(text, type = '') {
  message.textContent = text;
  message.className = 'status-message';
  if (type === 'error') {
    message.classList.add('is-error');
  } else if (type === 'success') {
    message.classList.add('is-success');
  }
}

function render() {
  list.replaceChildren();

  const total = tasks.length;
  countBadge.textContent = total === 1 ? '1 task' : `${total} tasks`;
  emptyState.hidden = total > 0;

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-delete';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
      setMessage('Task deleted.', 'success');
    };

    row.append(label, button);
    list.append(row);
  });
}

form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();

  if (!text) {
    setMessage('Please enter a task before adding. Blank tasks are not allowed.', 'error');
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  input.focus();
  setMessage('Task added and saved.', 'success');
};

load();
render();
