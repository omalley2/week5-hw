# Task Board - Interactive Kanban Application

A modern, responsive task management board built with jQuery, jQuery UI, and Day.js. Organize your work with drag-and-drop functionality and visual due date indicators.
## 🚀 Features

- **Three-Column Layout**: Organize tasks by status (To Do, In Progress, Done)
- **Visual Due Date Indicators**: 
  - 🟡 Yellow cards for tasks due today or soon
  - 🔴 Red cards for overdue tasks
- **Drag & Drop**: Move tasks between columns with intuitive drag-and-drop
- **Persistent Storage**: Tasks save automatically and persist across browser sessions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Date Picker**: Easy date selection with month/year dropdowns

## 🛠️ Technologies Used

- **jQuery** - DOM manipulation and event handling
- **jQuery UI** - Drag-and-drop interactions and date picker
- **Day.js** - Date parsing, formatting, and comparison
- **Bootstrap 5** - Responsive layout and styling
- **Local Storage** - Client-side data persistence

### Adding a Task
1. Click the green "+ New Task" button
2. Enter task title, description, and due date
3. Click "Save Task" to add to the "To Do" column

### Managing Tasks
- **Move between stages**: Drag cards between "To Do", "In Progress", and "Done" columns
- **Visual due date alerts**: Cards automatically color-code based on due dates
- **Delete tasks**: Click the red "Delete" button on any card
- **Persistent data**: Tasks automatically save and reload when you refresh

### Due Date Color Coding
- **Normal**: White background for future tasks
- **Warning** (Yellow): Tasks due today or within 1 day
- **Overdue** (Red): Tasks past their due date
- **Completed**: No color coding for tasks in "Done" column



### Key Functions
- `generateTaskId()` - Creates unique IDs for tasks
- `createTaskCard()` - Builds task card HTML with date-based styling
- `renderTaskList()` - Displays all tasks in correct columns
- `handleAddTask()` - Processes new task creation
- `handleDeleteTask()` - Removes tasks from board and storage
- `handleDrop()` - Manages drag-and-drop status updates

### Data Persistence
- Uses browser's `localStorage` to save tasks and ID counter
- Automatically loads saved tasks on page refresh
- No server or database required

### Responsive Design
- Mobile-first Bootstrap layout
- Touch-friendly drag-and-drop on mobile devices
- Adaptive column layout for different screen sizes