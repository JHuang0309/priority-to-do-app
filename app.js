const TodoApp = require('./todo');

// Create a new todo app instance
const app = new TodoApp();

// Helper function for display
function displayTodo(todo) {
  const status = todo.completed ? '✓' : '○';
  const priorityLabels = { high: '[HIGH]', medium: '[MED]', low: '[LOW]' };
  const priority = priorityLabels[todo.priority];
  console.log(`${priority} ${status} ${todo.title}: ${todo.description}`);
}

// Section 1: Create todos with different priorities
console.log('=== Creating Todos with Different Priorities ===\n');
app.addTodo('Fix critical bug', 'Security vulnerability in auth', 'high');
app.addTodo('Code review', 'Review PR #123', 'medium');
app.addTodo('Update docs', 'Add examples to README', 'low');
app.addTodo('Learn Claude', 'Tutorial without priority param'); // implicit medium

// Section 2: Display all todos
console.log('\n=== All Todos ===\n');
app.getTodos().forEach(displayTodo);

// Section 3: Change priority
console.log('\n=== Changing Priority ===');
console.log('Promoting "Update docs" from low to high priority...\n');
app.setPriority(3, 'high');

// Section 4: Filter by priority
console.log('\n=== High Priority Todos Only ===\n');
app.getTodosByPriority('high').forEach(displayTodo);

// Section 5: Complete and show integration
console.log('\n=== After Completing Critical Bug ===\n');
app.completeTodo(1);
app.getTodosByPriority('high').forEach(displayTodo);
