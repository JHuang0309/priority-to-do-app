// Simple Todo Application
const VALID_PRIORITIES = ['high', 'medium', 'low'];
const DEFAULT_PRIORITY = 'medium';

function isValidPriority(priority) {
  return VALID_PRIORITIES.includes(priority);
}

class TodoApp {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  addTodo(title, description, priority = DEFAULT_PRIORITY) {
    const finalPriority = isValidPriority(priority) ? priority : DEFAULT_PRIORITY;

    const todo = {
      id: this.nextId++,
      title,
      description,
      priority: finalPriority,
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(todo);
    return todo;
  }

  getTodos() {
    return this.todos;
  }

  getTodoById(id) {
    return this.todos.find(todo => todo.id === id);
  }

  completeTodo(id) {
    const todo = this.getTodoById(id);
    if (todo) {
      todo.completed = true;
      return true;
    }
    return false;
  }

  deleteTodo(id) {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return true;
    }
    return false;
  }

  setPriority(id, priority) {
    if (!isValidPriority(priority)) {
      return false;
    }

    const todo = this.getTodoById(id);
    if (todo) {
      todo.priority = priority;
      return true;
    }
    return false;
  }

  getTodosByPriority(priority) {
    if (!isValidPriority(priority)) {
      return [];
    }
    return this.todos.filter(todo => todo.priority === priority);
  }
}

module.exports = TodoApp;
