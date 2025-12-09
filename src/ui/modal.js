import manager from "../modules/projectManager";
import { renderTodos } from "./dom";

export function openTodoModal(todoId = null) {
  const modal = document.querySelector("#todo-modal");
  modal.style.display = "flex";

  const project = manager.currentProject;
  const todo = todoId ? project.todos.find(t => t.id === todoId) : null;

  // Fill fields
  document.querySelector("#todo-title").value = todo?.title || "";
  document.querySelector("#todo-desc").value = todo?.description || "";
  document.querySelector("#todo-date").value = todo?.dueDate || "";
  document.querySelector("#todo-notes").value = todo?.notes || "";
  document.querySelector("#todo-priority").value = todo?.priority || 2;

  // Save button
  document.querySelector("#save-todo").onclick = () => {
    const newData = {
      title: document.querySelector("#todo-title").value,
      description: document.querySelector("#todo-desc").value,
      dueDate: document.querySelector("#todo-date").value,
      notes: document.querySelector("#todo-notes").value,
      priority: Number(document.querySelector("#todo-priority").value)
    };

    if (todo) {
      manager.updateTodo(todo.id, newData);
    } else {
      manager.addTodoToCurrent(newData);
    }

    modal.style.display = "none";
    renderTodos();
  };

  // Close button
  document.querySelector("#close-modal").onclick = () => {
    modal.style.display = "none";
  };
}
