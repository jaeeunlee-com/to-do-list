import manager from "../modules/projectManager";
import { format } from "date-fns";

export function renderProjects() {
  const container = document.querySelector("#project-list");
  container.innerHTML = "";

  manager.projects.forEach(p => {
    const el = document.createElement("div");
    el.className = "project-item";
    el.textContent = p.name;
    el.dataset.id = p.id;

    if (p.id === manager.currentProjectId) el.classList.add("active");

    container.appendChild(el);
  });
}

export function renderTodos() {
  const list = document.querySelector("#todo-list");
  list.innerHTML = "";

  const project = manager.currentProject;

  const priorityLabel = ["", "🔥 High", "⭐ Medium", "🌀 Low"];

  project.todos
    .sort((a, b) => a.priority - b.priority)
    .forEach(todo => {
      const el = document.createElement("div");
      el.className = "todo-item";
      el.dataset.id = todo.id;

      el.innerHTML = `
        <div class="title">${todo.title}</div>
        <div class="date">${format(new Date(todo.dueDate), "yyyy-MM-dd")}</div>
        <div class="priority">${priorityLabel[todo.priority]}</div>
        <button class="delete-btn">✖</button>
      `;

      list.appendChild(el);
    });
}

export function updateProjectTitle() {
  const title = document.querySelector("#current-project-name");
  title.textContent = manager.currentProject.name;
}
