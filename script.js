
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Add a new task
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskName;
    span.className = "task-text";

    // Mark task as completed
    span.addEventListener("click", function() {
        span.classList.toggle("completed");
        updateCount();
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Add elements to list
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    updateCount();
}

// Update task count
function updateCount() {

    const tasks = taskList.querySelectorAll("li");

    const completed = taskList.querySelectorAll(".completed");

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed.length;
}
