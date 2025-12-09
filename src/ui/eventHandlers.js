import manager from "../modules/projectManager";
import { renderProjects, renderTodos, updateProjectTitle } from "./dom";
import { openTodoModal } from "./modal";

export function initEvents() {
  // Add new todo
  document.querySelector("#new-todo").addEventListener("click", () => {
    openTodoModal();
  });

  // Switch project
  document.querySelector("#project-list").addEventListener("click", e => {
    const id = e.target.dataset.id;
    if (id) {
      manager.switchProject(id);
      renderProjects();
      renderTodos();
      updateProjectTitle();
    }
  });

  // Todo click OR delete
  document.querySelector("#todo-list").addEventListener("click", e => {
    const deleteBtn = e.target.closest(".delete-btn");
    if (deleteBtn) {
      const todoEl = e.target.closest(".todo-item");
      manager.deleteTodo(todoEl.dataset.id);
      renderTodos();
      return;
    }

    const el = e.target.closest(".todo-item");
    if (!el) return;
    openTodoModal(el.dataset.id);
  });

  // New project
  document.querySelector("#new-project").addEventListener("click", () => {
    const name = prompt("Project name:");
    if (name) {
      manager.addProject(name);
      renderProjects();
    }
  });
}
