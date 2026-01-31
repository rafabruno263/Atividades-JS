const STORAGE_KEY = "tarefas_todo_v1";

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();
let currentFilter = "all";

const form = document.getElementById("formTarefa");
const inputTitulo = document.getElementById("inputTitulo");
const lista = document.getElementById("listaTarefas");
const msg = document.getElementById("msg");
const contador = document.getElementById("contador");
const btnLimparConcluidas = document.getElementById("btnLimparConcluidas");
const filterButtons = document.querySelectorAll(".filter");

function setMsg(text) {
  msg.textContent = text || "";
}

function generateId() {
  return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
}

function normalizeTitle(t) {
  return (t || "").trim();
}

function titleExists(title, ignoreId = null) {
  const t = normalizeTitle(title).toLowerCase();
  return tasks.some(task => task.id !== ignoreId && task.title.trim().toLowerCase() === t);
}

function getFilteredTasks() {
  if (currentFilter === "pending") return tasks.filter(t => !t.done);
  if (currentFilter === "done") return tasks.filter(t => t.done);
  return tasks;
}

function render() {
  lista.innerHTML = "";

  const visible = getFilteredTasks();

  visible.forEach(task => {
    const li = document.createElement("li");
    li.className = "item" + (task.done ? " done" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = !!task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const titleWrap = document.createElement("div");

    if (task.editing) {
      const editor = document.createElement("div");
      editor.className = "editor";

      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = task.title;
      editInput.setAttribute("aria-label", "Editar título da tarefa");

      const btnSalvar = document.createElement("button");
      btnSalvar.type = "button";
      btnSalvar.className = "action";
      btnSalvar.textContent = "Salvar";
      btnSalvar.addEventListener("click", () => saveEdit(task.id, editInput.value));

      const btnCancelar = document.createElement("button");
      btnCancelar.type = "button";
      btnCancelar.className = "action";
      btnCancelar.textContent = "Cancelar";
      btnCancelar.addEventListener("click", () => cancelEdit(task.id));

      editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveEdit(task.id, editInput.value);
        if (e.key === "Escape") cancelEdit(task.id);
      });

      editor.appendChild(editInput);
      editor.appendChild(btnSalvar);
      editor.appendChild(btnCancelar);
      titleWrap.appendChild(editor);

      setTimeout(() => editInput.focus(), 0);
    } else {
      const title = document.createElement("span");
      title.className = "title";
      title.textContent = task.title;
      titleWrap.appendChild(title);
    }

    const actions = document.createElement("div");
    actions.className = "actions";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "action";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => startEdit(task.id));

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "action remove";
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => removeTask(task.id));

    if (!task.editing) actions.appendChild(btnEditar);
    actions.appendChild(btnRemover);

    li.appendChild(checkbox);
    li.appendChild(titleWrap);
    li.appendChild(actions);

    lista.appendChild(li);
  });

  updateCounter();
}

function updateCounter() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pending = total - done;

  contador.textContent = `Total: ${total} | Pendentes: ${pending} | Concluídas: ${done}`;
}

function addTask(title) {
  const t = normalizeTitle(title);

  if (!t) {
    setMsg("Digite um título para a tarefa.");
    return;
  }

  if (titleExists(t)) {
    setMsg("Já existe uma tarefa com esse título. Use um título diferente.");
    return;
  }

  const newTask = {
    id: generateId(),
    title: t,
    done: false,
    editing: false
  };

  tasks.unshift(newTask);
  saveTasks(tasks);
  setMsg("");
  render();
}

function toggleTask(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
  saveTasks(tasks);
  render();
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
  render();
}

function startEdit(id) {
  tasks = tasks.map(t => ({ ...t, editing: t.id === id }));
  saveTasks(tasks);
  setMsg("");
  render();
}

function cancelEdit(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, editing: false } : t));
  saveTasks(tasks);
  render();
}

function saveEdit(id, newTitle) {
  const t = normalizeTitle(newTitle);

  if (!t) {
    setMsg("O título não pode ficar vazio.");
    return;
  }

  if (titleExists(t, id)) {
    setMsg("Já existe uma tarefa com esse título. Use um título diferente.");
    return;
  }

  tasks = tasks.map(task =>
    task.id === id ? { ...task, title: t, editing: false } : task
  );

  saveTasks(tasks);
  setMsg("");
  render();
}

function clearDoneTasks() {
  tasks = tasks.filter(t => !t.done);
  saveTasks(tasks);
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(inputTitulo.value);
  inputTitulo.value = "";
  inputTitulo.focus();
});

btnLimparConcluidas.addEventListener("click", () => {
  clearDoneTasks();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    render();
  });
});

render();