let tasks = {};
let selectedTask = null;

// DOM elements
const tasksUl = document.getElementById('tasks');
const progressCircle = document.getElementById('progressCircle');
const progressText = document.getElementById('progressText');
const taskNameEl = document.getElementById('taskName');
const addTaskBtn = document.getElementById('addTaskBtn');
const increaseBtn = document.getElementById('increaseProgressBtn');
const newTaskInput = document.getElementById('newTaskInput');

// Initialize: add click event to all existing tasks
function initTaskClicks() {
  const allTasks = tasksUl.querySelectorAll('li');
  allTasks.forEach(li => {
    li.addEventListener('click', () => selectTask(li.textContent));
  });
}

// Select a task
function selectTask(name) {
  selectedTask = name;
  taskNameEl.textContent = name;

  if (!(name in tasks)) tasks[name] = 0;
  updateProgress();
}

// Increase progress
function increaseProgress() {
  if (!selectedTask) return;
  tasks[selectedTask] += 10;
  if (tasks[selectedTask] > 100) tasks[selectedTask] = 100;
  updateProgress();
}

// Update progress circle
function updateProgress() {
  const progress = tasks[selectedTask] || 0;
  const offset = 565.48 - (565.48 * progress) / 100;
  progressCircle.style.strokeDashoffset = offset;
  progressText.textContent = progress + "%";
}

// Add new custom task
addTaskBtn.addEventListener('click', () => {
  const name = newTaskInput.value.trim();
  if (!name) return;

  const li = document.createElement('li');
  li.textContent = name;
  li.addEventListener('click', () => selectTask(name));
  tasksUl.appendChild(li);
  newTaskInput.value = '';
});

// Initialize click events on existing tasks
initTaskClicks();


