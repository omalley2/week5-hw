// 02-Challenge: Task Board (Unsolved Starter)
//
// Use this file to implement:
// - Task creation
// - Task rendering
// - Drag-and-drop across columns
// - Color-coding by due date using Day.js
// - Persistence with localStorage

// ===== State & Initialization =====

// Load tasks and nextId from localStorage (or use defaults)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let nextId = JSON.parse(localStorage.getItem('nextId')) || 1;

// Utility to save tasks + nextId
function saveState() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('nextId', JSON.stringify(nextId));
}

// ===== Core Functions (implement these) =====

// TODO: generateTaskId()
// - Return a unique id
// - Increment nextId and persist using saveState()
function generateTaskId() {
    const id = nextId;
    nextId++;
    saveState(); // Save the updated nextId
    return id;
}

// TODO: createTaskCard(task)
// - Return a jQuery element representing a task card
// - Include:
//   - Title
//   - Description
//   - Due date
//   - Delete button
// - Add a data-task-id attribute for later lookups
// - Use Day.js to color-code:
//   - If task is not in "done":
//     - Add a warning style if due soon / today
//     - Add an overdue style if past due
function createTaskCard(task) {
    
  const cardEl = $('<div>')
    .addClass('task-card')
    .attr('data-task-id', task.id);
  
  const titleEl = $('<h3>')
    .addClass('task-card-title')
    .text(task.title);
  
  const dueDateEl = $('<p>')
    .addClass('task-card-meta')
    .text(`Due: ${task.dueDate}`);

  const descEl = $('<p>')
    .addClass('task-card-text')
    .text(task.description);
  
  const deleteBtn = $('<button>')
    .addClass('btn btn-danger')
    .text('Delete')
    .attr('data-task-id', task.id);
  
  // Add date styling based on due date
  if (task.status !== 'done') {
    const today = dayjs();
    const dueDate = dayjs(task.dueDate);
    
    if (dueDate.isBefore(today, 'day')) {
      cardEl.addClass('task-due-overdue');
    } else if (dueDate.isSame(today, 'day') || dueDate.diff(today, 'day') <= 1) {
      cardEl.addClass('task-due-warning');
    }
  }
  
  cardEl.append(titleEl, dueDateEl, descEl, deleteBtn);
  return cardEl;
  
}

// TODO: renderTaskList()
// - Clear all lane containers (#todo-cards, #in-progress-cards, #done-cards)
// - Loop through tasks array
// - For each task, create a card and append it to the correct lane
// - After rendering, make task cards draggable with jQuery UI
function renderTaskList() {
  // Clear all lanes
  $('#todo-cards').empty();
  $('#in-progress-cards').empty();
  $('#done-cards').empty();
  
  // Loop through tasks and render each
  tasks.forEach(task => {
    const cardEl = createTaskCard(task);
    
    // Append to correct lane based on status
    if (task.status === 'to-do') {
      $('#todo-cards').append(cardEl);
    } else if (task.status === 'in-progress') {
      $('#in-progress-cards').append(cardEl);
    } else if (task.status === 'done') {
      $('#done-cards').append(cardEl);
    }
  });
  
  // Make cards draggable
  $('.task-card').draggable({
    revert: 'invalid',
    containment: 'document'
  });
}

// TODO: handleAddTask(event)
// - Prevent default form submission
// - Read values from #taskTitle, #taskDescription, #taskDueDate
// - Validate: if missing, you can show a message or just return
// - Create a new task object with:
//   - id from generateTaskId()
//   - title, description, dueDate
//   - status: 'to-do'
// - Push to tasks array, save, re-render
// - Reset the form and close the modal
function handleAddTask(event) {
  event.preventDefault();

  const title = $('#taskTitle').val().trim();
  const description = $('#taskDescription').val().trim();
  const dueDate = $('#taskDueDate').val();

  if (!title || !description || !dueDate) {
    console.log('Please fill out all fields!');
    return;
  }

  const newTask = {
    id: generateTaskId(),
    title: title,
    description: description,
    dueDate: dueDate,
    status: 'to-do'
  };
  
  tasks.push(newTask);
  saveState();
  renderTaskList();
  
  // Reset form and close modal
  $('#taskForm')[0].reset();
  $('#taskModal').modal('hide');
}
// TODO: handleDeleteTask(event)
// - Get the task id from the clicked button (data-task-id)
// - Remove that task from tasks array
// - Save and re-render
function handleDeleteTask(event) {
  const taskId = parseInt($(event.target).attr('data-task-id'));
  
  // Remove task from array
  tasks = tasks.filter(task => task.id !== taskId);
  
  saveState();
  renderTaskList();
}

// TODO: handleDrop(event, ui)
// - Get the task id from the dragged card
// - Determine the new status from the lane's dataset/status or id
// - Update the task's status in the tasks array
// - Save and re-render
function handleDrop(event, ui) {
  // Get the task id from dragged element
  const taskId = parseInt(ui.draggable.attr('data-task-id'));
  
  // Get the new status from the drop zone
  const newStatus = $(this).parent().attr('data-status');
  
  // Find and update the task
  const task = tasks.find(t => t.id === taskId);
  if (task) {
    task.status = newStatus;
    saveState();
    renderTaskList();
  }
}

// ===== Document Ready =====

$(function () {
    // Show current date in header using Day.js
    $('#current-date').text(dayjs().format('[Today:] dddd, MMM D, YYYY'));

    // Initialize datepicker for due date
    // Hint: keep format consistent and use it in your parsing
    $('#taskDueDate').datepicker({
        dateFormat: 'yy-mm-dd',
        changeMonth: true,
        changeYear: true,
        minDate: 0,
    });

    // Render tasks on load
    renderTaskList();

    // Form submit handler
    $('#taskForm').on('submit', handleAddTask);
    
    // Event delegation for delete buttons
    $(document).on('click', '.btn-danger[data-task-id]', handleDeleteTask);

    // Make lanes droppable
    $('.lane-body').droppable({
        accept: '.task-card',
        drop: handleDrop,
    });
});


// NOTE:
// - You are encouraged to use Day.js for ALL date logic.
// - You may adjust “due soon” rules, as long as they’re clearly implemented.
