// Check Auth
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'auth.html';
}

// Set up UI for mapped user
document.getElementById('userProfile').style.display = 'flex';
document.getElementById('userName').textContent = currentUser.name;
if (currentUser.photo) document.getElementById('userPhoto').src = currentUser.photo;

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
});

// Scope tasks by email
const taskStorageKey = `tasks_${currentUser.email}`;
let tasks = JSON.parse(localStorage.getItem(taskStorageKey)) || [];

const taskList = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskNameInput = document.getElementById('taskName');
const taskPriorityInput = document.getElementById('taskPriority');
const totalTasks = document.getElementById('totalTasks');
const completedTasks = document.getElementById('completedTasks');
const pendingTasks = document.getElementById('pendingTasks');

const taskStatusInput = document.getElementById('taskStatus');

// Add Task
addTaskBtn.addEventListener('click', () => {
    const name = taskNameInput.value.trim();
    const priority = taskPriorityInput.value;
    const isCompleted = taskStatusInput.value === 'true';

    if(name === "") return alert("Enter a task name!");
    if(priority === "") return alert("Select a priority!");
    if(taskStatusInput.value === "") return alert("Select a task status!");

    const task = {
        id: Date.now(),
        name,
        priority,
        completed: isCompleted
    };
    tasks.push(task);
    saveAndRender();
    taskNameInput.value = '';
    taskPriorityInput.value = ''; // Reset to default
    taskStatusInput.value = ''; // Reset to default
});

// Save tasks to localStorage scoped to user
function saveTasks() {
    localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `${task.priority.toLowerCase()} ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span>${task.name}</span>
            <div class="task-actions">
                <button class="complete">${task.completed ? 'Undo' : '✔'}</button>
                <button class="edit">✎</button>
                <button class="delete">🗑</button>
            </div>
        `;

        // Complete task
        li.querySelector('.complete').addEventListener('click', () => {
            task.completed = !task.completed;
            saveAndRender();
        });

        // Edit task
        li.querySelector('.edit').addEventListener('click', () => {
            const newName = prompt("Edit task name:", task.name);
            if(newName) {
                task.name = newName;
                saveAndRender();
            }
        });

        // Delete task
        li.querySelector('.delete').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveAndRender();
        });

        taskList.appendChild(li);
    });

    updateAnalytics();
}

// Update Analytics
function updateAnalytics() {
    totalTasks.textContent = tasks.length;
    const completedCount = tasks.filter(t => t.completed).length;
    completedTasks.textContent = completedCount;
    pendingTasks.textContent = tasks.length - completedCount;
}

// Save & Render
function saveAndRender() {
    saveTasks();
    renderTasks();
}

// Initial render
renderTasks();