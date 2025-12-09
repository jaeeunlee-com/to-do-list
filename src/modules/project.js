export default class Project {
  constructor(name) {
    this.name = name;
    this.id = Date.now();
    this.todos = [];
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  deleteTodo(todoId) {
    this.todos = this.todos.filter(t => t.id !== todoId);
  }
}
