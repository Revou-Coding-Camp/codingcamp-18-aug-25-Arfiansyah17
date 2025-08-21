document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const timeInput = document.getElementById("timeInput"); // Ambil elemen input waktu
  const descriptionInput = document.getElementById("descriptionInput"); // Ambil elemen input deskripsi
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");
  const deleteAllBtn = document.getElementById("deleteAllBtn");
  const filterButtons = document.querySelectorAll(".filter-options .btn");
  const emptyMessage = document.getElementById("emptyMessage");

  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  let currentFilter = "all";

  const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleEmptyMessage = () => {
    emptyMessage.classList.toggle("hidden", todos.length > 0);
  };

  const renderTodos = () => {
    taskList.innerHTML = "";
    const filteredTodos = todos.filter((todo) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "active") return !todo.completed;
      if (currentFilter === "completed") return todo.completed;
    });

    if (filteredTodos.length === 0 && todos.length > 0) {
      emptyMessage.classList.remove("hidden");
      emptyMessage.textContent = "No tasks found for this filter.";
    } else if (todos.length === 0) {
      emptyMessage.classList.remove("hidden");
      emptyMessage.textContent = "No tasks found. Add a new one!";
    } else {
      emptyMessage.classList.add("hidden");
    }

    filteredTodos.forEach((todo) => {
      const listItem = document.createElement("li");
      listItem.classList.add("todo-item");
      if (todo.completed) {
        listItem.classList.add("done");
      }

      // Memperbarui innerHTML untuk menampilkan waktu dan deskripsi
      listItem.innerHTML = `
                <div class="task-info">
                    <span class="task-name">${todo.text}</span>
                    <div class="task-datetime">
                        <span class="task-date">${todo.date}</span>
                        <span class="task-time">${todo.time}</span>
                    </div>
                    <p class="task-description">${todo.description}</p>
                </div>
                <div class="item-actions">
                    <button class="complete-btn" data-id="${todo.id}">✓</button>
                    <button class="delete-btn" data-id="${todo.id}">🗑️</button>
                </div>
            `;
      taskList.appendChild(listItem);
    });
  };

  const addTodo = () => {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;
    const taskTime = timeInput.value; // Ambil nilai waktu
    const taskDescription = descriptionInput.value.trim(); // Ambil nilai deskripsi

    if (taskText === "" || taskDate === "") {
      alert("Please fill in task name and date.");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: taskText,
      date: taskDate,
      time: taskTime, // Simpan waktu
      description: taskDescription, // Simpan deskripsi
      completed: false,
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();

    // Kosongkan input setelah tugas ditambahkan
    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
    descriptionInput.value = "";
  };

  addTaskBtn.addEventListener("click", addTodo);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  // Event listener untuk menghapus/menyelesaikan tugas
  taskList.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains("delete-btn")) {
      todos = todos.filter((todo) => todo.id != id);
      saveTodos();
      renderTodos();
    } else if (e.target.classList.contains("complete-btn")) {
      const todo = todos.find((todo) => todo.id == id);
      if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
      }
    }
  });

  // Event listener untuk menghapus semua tugas
  deleteAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all tasks?")) {
      todos = [];
      saveTodos();
      renderTodos();
    }
  });

  // Event listener untuk filter
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active-filter"));
      button.classList.add("active-filter");
      currentFilter = button.id.replace("filter", "").toLowerCase().replace("btn", "");
      renderTodos();
    });
  });

  // Inisialisasi: Render tugas saat halaman dimuat
  renderTodos();
});
