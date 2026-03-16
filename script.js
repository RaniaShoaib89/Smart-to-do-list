// Get DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

// Track current filter
let currentFilter = 'all';

// Add event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') 
        {
            addTask();
    }
});

// Add filter button listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        applyFilter();
    });
});

// Load tasks from localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
          const tasks = JSON.parse(savedTasks);
          tasks.forEach(task => {
            renderTask(task.text, task.completed);
        });
    }
}

// Save tasks to localStorage
function saveTasks() {
      const tasks = [];
      document.querySelectorAll('.task-item').forEach(item => {
        const isCompleted = item.classList.contains('completed');
        const taskText = item.querySelector('.task-text').textContent;
        tasks.push({ text: taskText, completed: isCompleted });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add a new task
function addTask() {
      const taskText = taskInput.value.trim();
    
if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    renderTask(taskText, false);
    saveTasks();
    taskInput.value = '';
    taskInput.focus();
}

// Render a task to the DOM
function renderTask(taskText, isCompleted = false) {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (isCompleted) {
        li.classList.add('completed');
    }

     const checkbox = document.createElement('input');
     checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = isCompleted;
    checkbox.addEventListener('change', (e) => {
           li.classList.toggle('completed', e.target.checked);
        saveTasks();
        applyFilter();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = taskText;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
          li.remove();
         saveTasks();
    });

     li.appendChild(checkbox);
      li.appendChild(span);
     li.appendChild(removeBtn);
     taskList.appendChild(li);
}

// Apply filter to tasks
function applyFilter() {
    const taskItems = document.querySelectorAll('.task-item');
    
    taskItems.forEach(task => {
        const isCompleted = task.classList.contains('completed');
        
        if (currentFilter === 'all') {
            task.style.display = 'flex';
        } else if (currentFilter === 'active') {
            task.style.display = isCompleted ? 'none' : 'flex';
        } else if (currentFilter === 'completed') {
            task.style.display = isCompleted ? 'flex' : 'none';
        }
    });
}

// Load tasks on page load
document.addEventListener('DOMContentLoaded', loadTasks);
