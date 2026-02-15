let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
currentUser = localStorage.getItem("session");

// AUTH SYSTEM
let currentUser = null;

if (currentUser) {
  showApp();
}

function register() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (!u || !p) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user_" + u, p);
  alert("Registered successfully!");
}

function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    const storedPassword = localStorage.getItem("user_" + u);

    if (storedPassword === p) {
        localStorage.setItem("session", u);
        showApp();
    } else {
        alert("Invalid credentials");
    }
}


function logout() {
  localStorage.removeItem("session");
  location.reload();
}

function showApp() {
  document.getElementById("authPage").style.display = "none";
  document.getElementById("app").style.display = "block";
}

if (currentUser) showApp();

// ADD TASK
function addTask() {
  const title = document.getElementById("taskTitle").value;
  const category = document.getElementById("taskCategory").value;
  const date = document.getElementById("taskDate").value;

  if (title === "") return;

  tasks.push({ id: Date.now(), title, category, date, status: "todo" });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// RENDER TASKS
function renderTasks() {
  ["todo", "progress", "done"].forEach((status) => {
    document.getElementById(status).innerHTML = "";
  });

  tasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task";
    div.draggable = true;
    div.id = task.id;
    div.ondragstart = drag;
    div.innerHTML = `
      <strong>${task.title}</strong>
      <small>${task.category}</small>
      <small>Due: ${task.date}</small>
    `;
    document.getElementById(task.status).appendChild(div);
  });

  updateDashboard();
}

// DRAG & DROP
function allowDrop(ev) {
  ev.preventDefault();
}
function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}
function drop(ev) {
  ev.preventDefault();
  const id = ev.dataTransfer.getData("text");
  const status = ev.currentTarget.dataset.status;
  tasks = tasks.map((t) => (t.id == id ? { ...t, status } : t));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// DASHBOARD
function updateDashboard() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalTasks").textContent = total;
  document.getElementById("completedTasks").textContent = completed;
  document.getElementById("percent").textContent = percent + "%";

  document.querySelector(".progress-circle").style.background =
    `conic-gradient(#00c6ff ${percent * 3.6}deg, #ffffff33 0deg)`;
}

function showDashboard() {
  document.getElementById("dashboard").classList.toggle("hidden");
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push({ text: input.value, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    li.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    };

    const del = document.createElement("button");
    del.textContent = "X";
    del.className = "delete-btn";
    del.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(del);
    list.appendChild(li);
  });

  updateProgress();
}

function updateProgress() {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("percent").textContent = percent + "%";
  document.getElementById("progressBar").style.width = percent + "%";
}

function toggleTheme() {
  if (document.body.style.background.includes("135deg")) {
    document.body.style.background = "#f2f2f2";
    document.body.style.color = "#000";
  } else {
    document.body.style.background = "linear-gradient(135deg,#1e1e2f,#121212)";
    document.body.style.color = "#fff";
  }
}

renderTasks();
