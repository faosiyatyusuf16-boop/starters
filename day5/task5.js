let tasks = [{ id: 1, title: "Learn DOM manipulation", completed: false }];
let filter = "all";

function addTask(title) {
  tasks.push({ id: Date.now(), title, completed: false });
  renderTasks();
}
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = !task.completed;
  renderTasks();
}
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}
function getVisibleTasks() {
  if (filter === "active") return tasks.filter((t) => !t.completed);
  if (filter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}
function renderTasks() {
  const list = document.querySelector("#task-list");
  list.innerHTML = "";
  getVisibleTasks().forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task.title}</span>
      <button>Done</button> <button>Delete</button>`;
    if (task.completed) li.classList.add("done");
    li.querySelectorAll("button")[0].addEventListener("click", () =>
      toggleTask(task.id),
    );
    li.querySelectorAll("button")[1].addEventListener("click", () =>
      deleteTask(task.id),
    );
    list.append(li);
  });
  document.querySelector("#remaining").textContent =
    `${tasks.filter((t) => !t.completed).length} remaining`;
  document.querySelector("#empty").style.display =
    tasks.length === 0 ? "block" : "none";
}
