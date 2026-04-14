// Get references to HTML elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load existing tasks from localStorage when page loads
let tasks = loadTasks();

// Display all tasks
function renderTasks() {
    // Clear the list
    taskList.innerHTML = '';
    
    // Loop through each task and add it to the list
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        
        // Add 'completed' class if task is done
        if (task.completed) {
            li.classList.add('completed');
        }
        
        // Click on task text toggles completed status
        li.addEventListener('click', (e) => {
            // Don't toggle if clicking the delete button
            if (e.target.classList.contains('delete-btn')) return;
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });
        
        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        
        // Delete task when button clicked
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);  // remove task from array
            saveTasks();
            renderTasks();
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Save tasks array to localStorage
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Load tasks from localStorage (or start empty)
function loadTasks() {
    const stored = localStorage.getItem('todoTasks');
    if (stored) {
        return JSON.parse(stored);
    }
    return [];  // empty array if nothing saved
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Please enter a task');
        return;
    }
    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';  // clear input field
}

// Event listener for Add button
addBtn.addEventListener('click', addTask);

// Allow pressing Enter key to add task
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initial render
renderTasks();