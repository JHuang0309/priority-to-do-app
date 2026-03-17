# Priority Todo App

A simple yet powerful todo application with priority levels, built with vanilla JavaScript.

## Features

- ✅ Add, complete, and delete todos
- 🎯 Three priority levels (High, Medium, Low)
- 🎨 Color-coded priorities for easy visual scanning
- 🔍 Filter todos by priority or completion status
- 💾 Automatic local storage persistence (web version)
- 📱 Fully responsive design
- 🎭 Beautiful gradient UI

## Getting Started

### Web Interface

Simply open `index.html` in your browser:

```bash
open index.html
```

Or double-click the file in your file explorer.

### Command Line Interface

Run the Node.js demo:

```bash
node app.js
```

## API Usage

```javascript
const TodoApp = require('./todo');

// Create a new todo app instance
const app = new TodoApp();

// Add todos with different priorities
app.addTodo('Fix bug', 'Security vulnerability', 'high');
app.addTodo('Code review', 'Review PR #123', 'medium');
app.addTodo('Update docs', 'Add examples', 'low');

// Add todo without priority (defaults to 'medium')
app.addTodo('Learn Claude', 'Complete tutorial');

// Change priority
app.setPriority(1, 'high');

// Filter by priority
const highPriorityTodos = app.getTodosByPriority('high');

// Get all todos
const allTodos = app.getTodos();

// Complete a todo
app.completeTodo(1);

// Delete a todo
app.deleteTodo(1);
```

## Priority Levels

- **High** 🔴 - Urgent and important tasks
- **Medium** 🟠 - Important but not urgent (default)
- **Low** 🟢 - Nice to have tasks

## Files

- `todo.js` - Core TodoApp class with priority support
- `app.js` - Command-line demo
- `index.html` - Web interface with full functionality

## Built With

- Vanilla JavaScript (ES6+)
- HTML5 & CSS3
- Local Storage API

## License

MIT
