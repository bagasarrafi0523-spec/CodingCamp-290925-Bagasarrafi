const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const filterSelect = document.getElementById("filter-select");
const deleteAllBtn = document.getElementById("delete-all-btn");
const counter = document.getElementById("counter");

let todos = [];

// Render tasks
function renderTodos(list) {
  todoList.innerHTML = "";
  if (list.length === 0) {
    todoList.innerHTML = `<tr class="empty-row"><td colspan="4">No task found</td></tr>`;
    updateCounter();
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement("tr");
    if (todo.completed) row.classList.add("completed");

    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.completed ? "Completed" : "Pending"}</td>
      <td>
        <button class="action-btn complete-btn" onclick="toggleComplete(${index})">✔</button>
        <button class="action-btn delete-btn" onclick="deleteTodo(${index})">✖</button>
      </td>
    `;
    todoList.appendChild(row);
  });

  updateCounter();
}

// Add new todo
function addTodo() {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please fill in both fields!");
    return;
  }

  todos.push({ task, date, completed: false });
  todoInput.value = "";
  dateInput.value = "";
  applyFilter();
}

// Toggle completed
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  applyFilter();
}

// Delete single task
function deleteTodo(index) {
  todos.splice(index, 1);
  applyFilter();
}

// Delete all
function deleteAll() {
  if (confirm("Are you sure to delete all tasks?")) {
    todos = [];
    renderTodos(todos);
  }
}

// Apply filter
function applyFilter() {
  const filterValue = filterSelect.value;
  let filtered = [];

  if (filterValue === "all") {
    filtered = todos;
  } else if (filterValue === "pending") {
    filtered = todos.filter(todo => !todo.completed);
  } else if (filterValue === "completed") {
    filtered = todos.filter(todo => todo.completed);
  }

  renderTodos(filtered);
}

// Update counter
function updateCounter() {
  const pending = todos.filter(t => !t.completed).length;
  const total = todos.length;
  counter.textContent = `${pending} Pending / ${total} Total`;
}

// Event listeners
addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);
filterSelect.addEventListener("change", applyFilter);

// First render
renderTodos(todos);
