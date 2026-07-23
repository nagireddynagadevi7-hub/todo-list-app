const API = "http://localhost:5000/tasks";

let currentFilter = "all";

async function loadTasks() {
  try {
    const res = await fetch(API);

    if (!res.ok) {
      throw new Error("Failed to fetch tasks");
    }

    const tasks = await res.json();

    const keyword = document
      .getElementById("searchInput")
      .value
      .toLowerCase();

    let filteredTasks = tasks.filter(task =>
      task.title.toLowerCase().includes(keyword)
    );

    if (currentFilter === "completed") {
      filteredTasks = filteredTasks.filter(task => task.completed);
    }

    if (currentFilter === "pending") {
      filteredTasks = filteredTasks.filter(task => !task.completed);
    }

    const total = filteredTasks.length;
    const completed = filteredTasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText = pending;

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    filteredTasks.forEach(task => {

      const li = document.createElement("li");

      const taskInfo = document.createElement("div");
      taskInfo.className = "task-info";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "checkbox";
      checkbox.checked = task.completed;
      checkbox.onchange = () => toggleTask(task);

      const span = document.createElement("span");
      span.innerText = task.title;
      span.className = "task-title";

      if (task.completed) {
        span.classList.add("completed");
      }

      taskInfo.appendChild(checkbox);
      taskInfo.appendChild(span);

      const due = document.createElement("small");

      due.innerHTML =
        `📅 ${task.dueDate || "No Date"} &nbsp; ⏰ ${task.dueTime || "No Time"}`;

      due.className = "due-date";

      taskInfo.appendChild(due);

      const priority = document.createElement("span");

      priority.className = "priority " + task.priority.toLowerCase();

      priority.innerText = task.priority;

      taskInfo.appendChild(priority);

      const actions = document.createElement("div");
      actions.className = "actions";

      const edit = document.createElement("button");
      edit.className = "edit-btn";
      edit.innerText = "✏ Edit";
      edit.onclick = () => editTask(task);

      const del = document.createElement("button");
      del.className = "delete-btn";
      del.innerText = "🗑 Delete";
      del.onclick = () => deleteTask(task._id);

      actions.appendChild(edit);
      actions.appendChild(del);

      li.appendChild(taskInfo);
      li.appendChild(actions);

      list.appendChild(li);

    });

  } catch (err) {
    console.error(err);
  }
}

async function addTask() {

  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") {
    alert("Please enter a task.");
    return;
  }

  await fetch(API, {

    method: "POST",

    headers: {

      "Content-Type": "application/json"

    },

    body: JSON.stringify({

      title: input.value,

      dueDate: document.getElementById("dueDate").value,

      dueTime: document.getElementById("dueTime").value,

      priority: document.getElementById("priority").value

    })

  });

  input.value = "";

  document.getElementById("dueDate").value = "";

  document.getElementById("dueTime").value = "";

  await loadTasks();

}

async function deleteTask(id) {

  await fetch(API + "/" + id, {

    method: "DELETE"

  });

  await loadTasks();

}

async function editTask(task) {

  const title = prompt("Edit Task", task.title);

  if (title == null) return;

  await fetch(API + "/" + task._id, {

    method: "PUT",

    headers: {

      "Content-Type": "application/json"

    },

    body: JSON.stringify({
      title: title,
      completed: task.completed,
      dueDate: task.dueDate,
      dueTime: task.dueTime,
      priority: task.priority
    })

  });

  await loadTasks();

}

async function toggleTask(task) {

  await fetch(API + "/" + task._id, {

    method: "PUT",

    headers: {

      "Content-Type": "application/json"

    },

    body: JSON.stringify({
      title: task.title,
      completed: !task.completed,
      dueDate: task.dueDate,
      dueTime: task.dueTime,
      priority: task.priority
    })

  });

  loadTasks();

}

function setFilter(filter) {

  currentFilter = filter;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById(filter + "Btn").classList.add("active");

  loadTasks();

}

window.onload = loadTasks;