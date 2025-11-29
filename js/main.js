// ====== STATE SEDERHANA ======
let todos = [];
let currentFilterStatus = "all";
let currentSearch = "";

// ====== DOM ELEMENTS ======
const form = document.getElementById("todo-form");
const inputText = document.getElementById("todo-text");
const inputDate = document.getElementById("todo-date");
const errorMessage = document.getElementById("error-message");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

const filterStatus = document.getElementById("filter-status");
const filterSearch = document.getElementById("filter-search");

// ====== EVENT: SUBMIT FORM ======
form.addEventListener("submit", function (e) {
  e.preventDefault();
  clearError();

  const text = inputText.value.trim();
  const date = inputDate.value;

  // Validasi input
  if (!text && !date) {
    showError("To-Do dan tanggal tidak boleh kosong.");
    return;
  }
  if (!text) {
    showError("To-Do tidak boleh kosong.");
    return;
  }
  if (!date) {
    showError("Tanggal harus diisi.");
    return;
  }

  // Opsional: cegah tanggal sebelum hari ini
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedDate = new Date(date);

  if (selectedDate < today) {
    showError("Tanggal tidak boleh sebelum hari ini.");
    return;
  }

  const newTodo = {
    id: Date.now(), // ID unik sederhana
    text,
    date,
    completed: false,
  };

  todos.push(newTodo);
  renderList();

  // Reset form
  inputText.value = "";
  inputDate.value = "";
});

// ====== EVENT: FILTER STATUS ======
filterStatus.addEventListener("change", function () {
  currentFilterStatus = this.value;
  renderList();
});

// ====== EVENT: FILTER SEARCH ======
filterSearch.addEventListener("input", function () {
  currentSearch = this.value.toLowerCase();
  renderList();
});

// ====== RENDER LIST ======
function renderList() {
  todoList.innerHTML = "";

  let filtered = todos.slice();

  // Filter status
  if (currentFilterStatus === "active") {
    filtered = filtered.filter((t) => !t.completed);
  } else if (currentFilterStatus === "completed") {
    filtered = filtered.filter((t) => t.completed);
  }

  // Filter search
  if (currentSearch) {
    filtered = filtered.filter((t) =>
      t.text.toLowerCase().includes(currentSearch)
    );
  }

  if (filtered.length === 0) {
    emptyMessage.style.display = "block";
    return;
  } else {
    emptyMessage.style.display = "none";
  }

  filtered.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    if (todo.completed) li.classList.add("completed");

    const left = document.createElement("div");
    left.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleCompleted(todo.id));

    const textGroup = document.createElement("div");
    textGroup.className = "todo-text-group";

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.text;

    const date = document.createElement("span");
    date.className = "todo-date";
    date.textContent = formatDate(todo.date);

    textGroup.appendChild(title);
    textGroup.appendChild(date);

    left.appendChild(checkbox);
    left.appendChild(textGroup);

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    actions.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

// ====== HELPER: FORMAT TANGGAL (YYYY-MM-DD -> dd MMM yyyy) ======
function formatDate(raw) {
  const date = new Date(raw);
  if (isNaN(date.getTime())) return raw;

  const options = { day: "2-digit", month: "short", year: "numeric" };
  return date.toLocaleDateString("id-ID", options);
}

// ====== TOGGLE COMPLETED ======
function toggleCompleted(id) {
  todos = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  renderList();
}

// ====== DELETE TODO ======
function deleteTodo(id) {
  const confirmDelete = confirm("Yakin ingin menghapus to-do ini?");
  if (!confirmDelete) return;

  todos = todos.filter((t) => t.id !== id);
  renderList();
}

// ====== ERROR HANDLER ======
function showError(msg) {
  errorMessage.textContent = msg;
}

function clearError() {
  errorMessage.textContent = "";
}

// Render awal
renderList();
