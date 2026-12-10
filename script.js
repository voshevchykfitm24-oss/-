const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

const STORAGE_KEY = 'todos_lab18';

const defaultTodos = [
  { id: 1, text: 'Вивчити HTML', checked: true },
  { id: 2, text: 'Вивчити CSS', checked: true },
  { id: 3, text: 'Вивчити JavaScript', checked: false }
];

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultTodos;

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function newTodo() {
  const text = prompt('Введіть нове завдання:');
  if (!text || !text.trim()) return;

  const todo = {
    id: Date.now(),
    text: text.trim(),
    checked: false
  };

  todos.push(todo);
  console.log('Поточний список справ:', todos);
  saveTodos();
  render(todos);
  updateCounter();
}

function renderTodo(todo) {
  const checkedAttr = todo.checked ? 'checked' : '';
  const textClass = todo.checked ? 'text-success text-decoration-line-through' : '';

  return `
    <li class="list-group-item">
      <input type="checkbox" class="form-check-input me-2" id="${todo.id}" ${checkedAttr} onchange="checkTodo(${todo.id})" />
      <label for="${todo.id}"><span class="${textClass}">${todo.text}</span></label>
      <button class="btn btn-danger btn-sm float-end" onclick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}

function render(todosArray) {
  const markup = todosArray.map((todo) => renderTodo(todo)).join('');
  list.innerHTML = markup;
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  const uncheckedCount = todos.filter((todo) => !todo.checked).length;
  uncheckedCountSpan.textContent = uncheckedCount;
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render(todos);
  updateCounter();
}

function checkTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, checked: !todo.checked } : todo
  );
  saveTodos();
  render(todos);
  updateCounter();
}

render(todos);
updateCounter();