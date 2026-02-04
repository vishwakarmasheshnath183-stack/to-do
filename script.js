// LOAD TASKS ON PAGE LOAD
document.addEventListener("DOMContentLoaded", loadTasks);

// ADD TASK
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    addTaskToUI(taskText, false);
    saveTask(taskText, false);

    taskInput.value = "";
}

// ADD TASK TO UI
function addTaskToUI(taskText, completed) {
    let ul = document.getElementById("taskList");

    let li = document.createElement("li");
    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>

        <div class="btns">
            <span class="complete-btn" onclick="toggleComplete(this)">✔</span>
            <span class="edit-btn" onclick="editTask(this)">✏</span>
            <span class="delete-btn" onclick="removeTask(this)">❌</span>
        </div>
    `;

    ul.appendChild(li);
}

// DELETE TASK
function removeTask(element) {
    let task = element.parentNode.parentNode;
    let text = task.querySelector(".task-text").innerText;

    task.remove();
    deleteTask(text);
}

// EDIT TASK
function editTask(element) {
    let task = element.parentNode.parentNode;
    let textElement = task.querySelector(".task-text");
    let oldText = textElement.innerText;

    let newText = prompt("Edit your task:", oldText);

    if (newText && newText.trim() !== "") {
        textElement.innerText = newText;
        updateTask(oldText, newText);
    }
}

// MARK COMPLETE
function toggleComplete(element) {
    let task = element.parentNode.parentNode;
    task.classList.toggle("completed");

    let text = task.querySelector(".task-text").innerText;
    let isCompleted = task.classList.contains("completed");

    updateTaskStatus(text, isCompleted);
}

// ---------------- LOCAL STORAGE FUNCTIONS ----------------

// SAVE TASK
function saveTask(text, completed) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text, completed });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// LOAD TASKS
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTaskToUI(task.text, task.completed));
}

// DELETE FROM STORAGE
function deleteTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task.text !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// UPDATE EDITED TASK
function updateTask(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let task = tasks.find(t => t.text === oldText);
    if (task) task.text = newText;

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// UPDATE COMPLETED STATUS
function updateTaskStatus(text, completed) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let task = tasks.find(t => t.text === text);
    if (task) task.completed = completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- DARK MODE ----------------

document.getElementById("toggleTheme").onclick = function () {
    document.body.classList.toggle("dark");
};
