const form = document.getElementById('form');
const textInput = document.getElementById('text');
const errorEl = document.getElementById('error');
const list = document.getElementById('list');
const emptyEl = document.getElementById('empty');
const todayEl = document.getElementById('today');

let todos = [];

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.hidden = !msg;
  if (msg) setTimeout(() => (errorEl.hidden = true), 3000);
}

function addTodo(text) {
  text = text.trim();
  if (!text) return showError('Введите текст задачи.');
  todos.push({ id: Date.now(), text, done: false });
  render();
}

function toggleTodo(id) {
  const t = todos.find(t => t.id === id);
  if (t) {
    t.done = !t.done;
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}

function render() {
  list.innerHTML = '';
  todos.forEach(t => {
    const li = document.createElement('li');
    if (t.done) li.classList.add('done');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = t.done;
    check.addEventListener('change', () => toggleTodo(t.id));

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = t.text;

    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '✕';
    del.addEventListener('click', () => deleteTodo(t.id));

    li.append(check, title, del);
    list.append(li);
  });
  emptyEl.hidden = todos.length > 0;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  addTodo(textInput.value);
  textInput.value = '';
  textInput.focus();
});

todayEl.textContent = new Date().toLocaleDateString('ru-RU', {
  weekday: 'long', day: 'numeric', month: 'long',
});
render();
