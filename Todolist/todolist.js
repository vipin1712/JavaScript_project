// Load tasks when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task using button or Enter key
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <div>
      <button onclick="editTask(this)">Edit</button>
      <button onclick="deleteTask(this)">X</button>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
  saveTasks();
}

// Delete task
function deleteTask(button) {
  button.parentElement.parentElement.remove();
  saveTasks();
}

// Toggle completed task
function toggleTask(task) {
  task.parentElement.classList.toggle("completed");
  saveTasks();
}

// Edit task
function editTask(button) {
  const li = button.parentElement.parentElement;
  const span = li.querySelector("span");
  const newText = prompt("Edit your task:", span.innerText);

  if (newText !== null && newText.trim() !== "") {
    span.innerText = newText.trim();
    saveTasks();
  }
}

// Save tasks to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

// Load tasks from LocalStorage
function loadTasks() {
  document.getElementById("taskList").innerHTML =
    localStorage.getItem("tasks") || "";
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

