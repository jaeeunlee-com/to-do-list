import "./style.css";
import { renderProjects, renderTodos, updateProjectTitle } from "./ui/dom";
import { initEvents } from "./ui/eventHandlers";

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderTodos();
  updateProjectTitle();
  initEvents();
});
