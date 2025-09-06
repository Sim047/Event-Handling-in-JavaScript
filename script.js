// Custom form validation and submission handling
document.getElementById('signup-form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Clear previous errors
  clearErrors();

  // Validate fields
  let isValid = true;
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  // Username validation (required, min 3 chars)
  if (username.length < 3) {
    showError('username', 'Username must be at least 3 characters long.');
    isValid = false;
  }

  // Email validation (basic pattern)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError('email', 'Please enter a valid email address.');
    isValid = false;
  }

  // Password validation (min 6 chars)
  if (password.length < 6) {
    showError('password', 'Password must be at least 6 characters long.');
    isValid = false;
  }

  if (isValid) {
    document.getElementById('form-success').textContent = 'Form submitted successfully!';
    this.reset();
  } else {
    document.getElementById('form-success').textContent = '';
  }
});

function showError(fieldId, message) {
  const errorElem = document.getElementById(fieldId + '-error');
  errorElem.textContent = message;
}

function clearErrors() {
  const errorElems = document.querySelectorAll('.error-message');
  errorElems.forEach(elem => elem.textContent = '');
}

// Feature 1: Toggle Dark Mode
const toggleDarkModeBtn = document.getElementById('toggle-dark-mode');
toggleDarkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Feature 2: Dynamic To-Do List
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo');
const todoList = document.getElementById('todo-list');

addTodoBtn.addEventListener('click', () => {
  const task = todoInput.value.trim();
  if (task === '') {
    alert('Please enter a task.');
    return;
  }

  const li = document.createElement('li');
  li.textContent = task;

  // Add a remove button to each item
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.style.marginLeft = '10px';
  removeBtn.addEventListener('click', () => {
    todoList.removeChild(li);
  });

  li.appendChild(removeBtn);
  todoList.appendChild(li);
  todoInput.value = '';
});
