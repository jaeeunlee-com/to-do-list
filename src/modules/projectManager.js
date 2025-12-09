import Project from "./project.js";
import Todo from "./todo.js";
import { save, load } from "./storage.js";

class ProjectManager {
  constructor() {
    const loadedProjects = load() || [];
    this.projects = loadedProjects.map(p => Object.assign(new Project(p.name), p));

    if (this.projects.length === 0) {
      const defaultProject = new Project("Default");
      this.projects.push(defaultProject);
    }

    this.currentProjectId = this.projects[0].id;
  }

  get currentProject() {
    return this.projects.find(p => p.id === this.currentProjectId);
  }

  addProject(name) {
    const p = new Project(name);
    this.projects.push(p);
    save(this.projects);
    return p;
  }

  switchProject(id) {
    this.currentProjectId = id;
    save(this.projects);
  }

  addTodoToCurrent(data) {
    const todo = new Todo(data);
    this.currentProject.addTodo(todo);
    save(this.projects);
    return todo;
  }

  updateTodo(todoId, updated) {
    const project = this.currentProject;
    const todo = project.todos.find(t => t.id === todoId);

    if (todo) {
      Object.assign(todo, updated);
      save(this.projects);
    }
  }

  deleteTodo(todoId) {
    this.currentProject.deleteTodo(todoId);
    save(this.projects);
  }
}

export default new ProjectManager();
