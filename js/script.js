// Temporary data storage for todo item
let todos = [];

// Function to add a new todo item to the list
function addTodo() {
  const todoInput = document.getElementById("todo-input");
  const todoDate = document.getElementById("todo-date");

  // Bassic validation to ensure both fields are filled
  if (todoInput.value.trim() === "" || todoDate.value === "") {
    alert("Please enter a todo and select a date.");
  } else {
    // Create a new todo object and add it to the todos array
    const newTodo = {
      text: todoInput.value,
      date: todoDate.value,
    };

    // Add new todo to the array
    todos.push(newTodo);

    displayTodos();
    todoInput.value = "";
    todoDate.value = "";
  }
}

// Function to delete a todo item from the list
function displayTodos() {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";

  if (todos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No Todos Available";
    emptyItem.className = "text-gray-300 italic";
    todoList.appendChild(emptyItem);
    return;
  }

  todos.forEach((todo, index) => {
    const listItem = document.createElement("li");

    listItem.className =
      "flex justify-between items-center " +
      "bg-white/10 backdrop-blur-md border border-white/20 " +
      "shadow-xl rounded-xl p-4 mb-3 " +
      "transform transition duration-300 ease-in-out " +
      "opacity-0 translate-y-4";

    listItem.innerHTML = `
      <span>${todo.text} - ${todo.date}</span>
    `;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className =
      "bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded " +
      "transition duration-300 hover:scale-105";

    deleteButton.onclick = () => {
      // Animasi mundur ke kiri + fade out
      listItem.classList.add("-translate-x-10", "opacity-0");

      setTimeout(() => {
        deleteTodo(index);
      }, 300);
    };

    listItem.appendChild(deleteButton);
    todoList.appendChild(listItem);

    setTimeout(() => {
      listItem.classList.remove("opacity-0", "translate-y-4");
    }, 50);
  });
}

// Function to clear all todo items from the list
function clearAllTodos() {
  todos = [];
  displayTodos();
}

// Function to delete a specific todo item from the list based on its index
function deleteTodo(index) {
  todos.splice(index, 1);

  const selectedDate = document.getElementById("todo-date").value;

  if (selectedDate === "") {
    displayTodos();
  } else {
    filterTodos();
  }
}

// Function to filter todo items based on the selected date
function filterTodos() {
  const selectedDate = document.getElementById("todo-date").value;

  if (selectedDate === "") {
    displayTodos();
    return;
  }

  const filteredTodos = todos.filter((todo) => todo.date === selectedDate);

  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";

  if (filteredTodos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No Todos Available";
    emptyItem.className = "text-gray-300 italic";
    todoList.appendChild(emptyItem);
    return;
  }

  filteredTodos.forEach((todo) => {
    const listItem = document.createElement("li");
    listItem.className =
      "flex justify-between items-center bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-xl p-4 mb-3";

    listItem.textContent = `${todo.text} - ${todo.date}`;
    todoList.appendChild(listItem);
  });
}
