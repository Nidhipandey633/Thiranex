// ===============================
// State
// ===============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


// ===============================
// DOM Elements
// ===============================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const filters = document.querySelector(".filters");


// ===============================
// Save Data to LocalStorage
// ===============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ===============================
// Create Task
// ===============================

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
});


// ===============================
// Read / Display Tasks
// ===============================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        li.innerHTML = `
            <input 
                type="checkbox" 
                class="complete-checkbox"
                ${task.completed ? "checked" : ""}
            >

            <span class="task-text">${escapeHTML(task.text)}</span>

            <button class="edit-btn">Edit</button>

            <button class="delete-btn">Delete</button>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}


// ===============================
// Update Task
// ===============================

function updateTaskCount() {

    const activeTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent =
        activeTasks + (activeTasks === 1 ? " task left" : " tasks left");
}


// ===============================
// Event Delegation
// ===============================

taskList.addEventListener("click", function (event) {

    const taskElement = event.target.closest(".task");

    if (!taskElement) {
        return;
    }

    const taskId = Number(taskElement.dataset.id);

    // Delete
    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== taskId);

        saveTasks();
        renderTasks();
    }

    // Edit
    if (event.target.classList.contains("edit-btn")) {

        const task = tasks.find(task => task.id === taskId);

        const newText = prompt("Edit your task:", task.text);

        if (newText !== null && newText.trim() !== "") {

            task.text = newText.trim();

            saveTasks();
            renderTasks();
        }
    }
});


// ===============================
// Complete / Uncomplete Task
// ===============================

taskList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("complete-checkbox")) {
        return;
    }

    const taskElement = event.target.closest(".task");

    const taskId = Number(taskElement.dataset.id);

    const task = tasks.find(task => task.id === taskId);

    task.completed = event.target.checked;

    saveTasks();
    renderTasks();
});


// ===============================
// Filtering
// ===============================

filters.addEventListener("click", function (event) {

    if (!event.target.classList.contains("filter")) {
        return;
    }

    currentFilter = event.target.dataset.filter;

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    renderTasks();
});


// ===============================
// Clear Completed Tasks
// ===============================

clearCompleted.addEventListener("click", function () {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});


// ===============================
// Security Helper
// ===============================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ===============================
// Initial Render
// ===============================

renderTasks();