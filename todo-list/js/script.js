const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const error = document.querySelector('#error');
const list = document.querySelector('#task-list');
const counter = document.querySelector('#counter');
const filterButtons = document.querySelectorAll('[data-filter]');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function update() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  render();
}

function createButton(text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', action);
  return button;
}

function createTask(task) {
  const item = document.createElement('li');
  item.className = 'task';
  item.classList.toggle('done', task.done);

  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.done;
  checkbox.addEventListener('change', () => {
    task.done = checkbox.checked;
    update();
  });

  const text = document.createElement('span');
  text.textContent = task.text; 
  label.append(checkbox, text);

  const editButton = createButton('Modifier', () => {
    const newText = prompt('Modifier la tâche :', task.text);
    if (newText !== null && newText.trim() !== '') {
      task.text = newText.trim();
      update();
    }
  });

  const deleteButton = createButton('Supprimer', () => {
    tasks = tasks.filter((other) => other !== task);
    update();
  });

  item.append(label, editButton, deleteButton);
  return item;
}

function render() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.done;
    if (currentFilter === 'done') return task.done;
    return true;
  });

  list.replaceChildren(...visibleTasks.map(createTask));

  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `Tâches restantes : ${remaining}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (text === '') {
    error.textContent = 'Écrivez une tâche avant d’ajouter.';
    return;
  }

  error.textContent = '';
  tasks.push({ text: text, done: false });
  input.value = '';
  update();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((other) => {
      other.setAttribute('aria-pressed', other === button);
    });
    render();
  });
});

render();
