// Seleccionamos elementos del DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.querySelector('#taskList');

function createTaskElement(taskTextValue) {
  // Crear elementos
  const li = document.createElement('li');
  li.classList.add('task-item');

  const taskText = document.createElement('span');
  taskText.classList.add('task-text');
  taskText.textContent = taskTextValue;

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = 'Eliminar';

  // Marcar tarea como completada al hacer click
  taskText.addEventListener('click', function () {
    taskText.classList.toggle('completed');
  });

  // Eliminar tarea
  deleteBtn.addEventListener('click', function () {
    taskList.removeChild(li);
  });

  // Agregar elementos al <li>
  li.appendChild(taskText);
  li.appendChild(deleteBtn);

  return li;
}

function addTask() {
  const taskTextValue = taskInput.value.trim();

  if (taskTextValue === '') {
    alert('Por favor escribe una tarea.');
    return;
  }

  const taskElement = createTaskElement(taskTextValue);
  taskList.appendChild(taskElement);

  taskInput.value = '';
  taskInput.focus();
}

// Eventos
addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
});
