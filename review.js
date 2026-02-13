let tasks = [];

window.onload = () => {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    displayTasks();
}

document.getElementById('addButton').onclick = addTask;

function addTask() {
    let input = document.getElementById('newTask');
    let newTaskText = input.value.trim();
    if (!newTaskText) return;

    // Prevent duplicates
    if (tasks.some(t => t.text === newTaskText)) return;

    tasks.push({ text: newTaskText, completed: false });
    input.value = "";
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let divList = document.querySelector('.taskList');
    divList.innerHTML = "";

    tasks.forEach((task, index) => {
        let divTask = document.createElement('div');
        divTask.innerHTML = `
            <h3 style="text-decoration:${task.completed ? 'line-through' : 'none'}">${task.text}</h3>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">Delete</button>
            <button onclick="markTaskAsCompleted(${index})">
                ${task.completed ? 'Undo' : 'Complete'}
            </button>
        `;
        divList.appendChild(divTask);
    });
}

function deleteTask(index) {
    if (confirm(`Do you want to delete "${tasks[index].text}"?`)) {
        tasks.splice(index, 1);
        saveTasks();
        displayTasks();
    }
}

function markTaskAsCompleted(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

// Filters
function displayAllCompletedTasks() {
    const completed = tasks.filter(task => task.completed);
    renderTasks(completed);
}

function displayAllPendingTasks() {
    const pending = tasks.filter(task => !task.completed);
    renderTasks(pending);
}

// Example renderTasks function
function renderTasks(list) {
    let divList = document.querySelector('.taskList');
    divList.innerHTML = "";
    list.forEach((task, index) => {
        let divTask = document.createElement('div');
        divTask.innerHTML = `
            <h3 style="text-decoration:${task.completed ? 'line-through' : 'none'}">${task.text}</h3>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">Delete</button>
            <button onclick="markTaskAsCompleted(${index})">
                ${task.completed ? 'Undo' : 'Complete'}
            </button>
        `;
        divList.appendChild(divTask);
    });
}

// Edit task stub
function editTask(index) {
    let newText = prompt("Edit your task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        displayTasks();
    }
}
