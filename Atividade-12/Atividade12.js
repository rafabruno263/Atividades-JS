const STORAGE_KEY = "notas";

const inputTitulo = document.getElementById("tituloNota");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaNotas = document.getElementById("listaNotas");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto) {
  mensagem.textContent = texto || "";
}

function lerNotasDoStorage() {
  const dados = localStorage.getItem(STORAGE_KEY);
  if (!dados) return [];
  try {
    const notas = JSON.parse(dados);
    return Array.isArray(notas) ? notas : [];
  } catch {
    return [];
  }
}

function salvarNotasNoStorage(notas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notas));
}

function tituloJaExiste(notas, titulo) {
  const normalizado = titulo.trim().toLowerCase();
  return notas.some(n => (n.titulo || "").trim().toLowerCase() === normalizado);
}

function renderizarLista() {
  const notas = lerNotasDoStorage();
  listaNotas.innerHTML = "";

  notas.forEach((nota) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "note-title";
    span.textContent = nota.titulo;

    const btnRemover = document.createElement("button");
    btnRemover.className = "danger";
    btnRemover.type = "button";
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => removerNota(nota.titulo));

    li.appendChild(span);
    li.appendChild(btnRemover);
    listaNotas.appendChild(li);
  });
}

function adicionarNota() {
  const titulo = inputTitulo.value.trim();

  if (!titulo) {
    mostrarMensagem("Digite um título para a nota.");
    return;
  }

  const notas = lerNotasDoStorage();

  if (tituloJaExiste(notas, titulo)) {
    mostrarMensagem("Esse título já existe. Use um título único.");
    return;
  }

  const novaNota = { titulo: titulo };
  notas.push(novaNota);

  salvarNotasNoStorage(notas);
  inputTitulo.value = "";
  mostrarMensagem("");
  renderizarLista();
}

function removerNota(titulo) {
  const notas = lerNotasDoStorage();
  const filtradas = notas.filter(n => n.titulo !== titulo);

  salvarNotasNoStorage(filtradas);
  mostrarMensagem("");
  renderizarLista();
}

btnAdicionar.addEventListener("click", adicionarNota);

inputTitulo.addEventListener("keydown", (e) => {
  if (e.key === "Enter") adicionarNota();
});

document.addEventListener("DOMContentLoaded", renderizarLista);
renderizarLista();