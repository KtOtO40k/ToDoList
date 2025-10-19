const input = document.querySelector('.todo-input');
const addBtn = document.querySelector('.add-btn');
const list = document.querySelector('.todo-list');


function createTodo(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = text;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.textContent = 'Удалить';
  removeBtn.style.cursor = 'pointer';
  removeBtn.className = 'remove-button'

  removeBtn.addEventListener('click', () => {
    list.removeChild(li);
    checkEmpty();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  list.appendChild(li);

  input.value = '';
  input.focus();

  checkEmpty();
}


function checkEmpty() {

  const old = list.querySelector('.empty');
  if (old) list.removeChild(old);

  if (list.children.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'Задач пока нет';
    list.appendChild(empty);
  }
}


addBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return; 
  createTodo(text);
});


input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});


checkEmpty();
