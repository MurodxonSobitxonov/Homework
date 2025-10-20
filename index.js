const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const listEl = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');
const counter = document.getElementById('counter');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  listEl.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = todo.text;

    const doneBtn = document.createElement('button');
    doneBtn.className = 'btn-done';
    doneBtn.textContent = todo.done ? 'Undo' : 'Done';
    doneBtn.onclick = () => {
      todos[index].done = !todos[index].done;
      saveToLocalStorage();
      render();
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'btn-delete';
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
      todos.splice(index, 1);
      saveToLocalStorage();
      render();
    };

    const controls = document.createElement('div');
    controls.appendChild(doneBtn);
    controls.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(controls);
    listEl.appendChild(li);
  });

  const pending = todos.filter(t => !t.done).length;
  counter.textContent = `You have ${pending} pending task${pending === 1 ? '' : 's'}`;
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.unshift({ text, done: false });
  input.value = '';
  saveToLocalStorage();
  render();
}

addBtn.onclick = addTodo;
input.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

clearBtn.onclick = () => {
  if (confirm('Are you sure to clear all?')) {
    todos = [];
    saveToLocalStorage();
    render();
  }
};

render();
