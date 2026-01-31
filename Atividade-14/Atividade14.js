const btnBuscar = document.getElementById("btnBuscar");
const statusEl = document.getElementById("status");
const resultadosEl = document.getElementById("resultados");

const API_URL = "https://jsonplaceholder.typicode.com/users";

function setStatus(message, type = "info") {
  statusEl.textContent = message || "";
  statusEl.className = type;
}

function limparResultados() {
  resultadosEl.innerHTML = "";
}

function criarCardUsuario(usuario) {
  const card = document.createElement("div");
  card.className = "card";

  const titulo = document.createElement("h3");
  titulo.textContent = usuario.name;

  const email = document.createElement("p");
  email.className = "muted";
  email.textContent = `Email: ${usuario.email}`;

  const username = document.createElement("p");
  username.className = "muted";
  username.textContent = `Usuário: ${usuario.username}`;

  card.appendChild(titulo);
  card.appendChild(email);
  card.appendChild(username);

  return card;
}

async function buscarUsuarios() {
  btnBuscar.disabled = true;
  setStatus("Buscando usuários...", "info");
  limparResultados();

  try {
    const response = await fetch(API_URL, { method: "GET" });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const dados = await response.json();

    if (!Array.isArray(dados)) {
      throw new Error("Resposta inválida da API.");
    }

    if (dados.length === 0) {
      setStatus("Nenhum usuário encontrado.", "info");
      return;
    }

    dados.forEach((usuario) => {
      const card = criarCardUsuario(usuario);
      resultadosEl.appendChild(card);
    });

    setStatus(`Sucesso! ${dados.length} usuários carregados.`, "info");
  } catch (error) {
    console.error(error);

    if (error.message.includes("Failed to fetch")) {
      setStatus("API não está respondendo. Verifique sua internet.", "error");
    } else {
      setStatus("Erro ao buscar os dados. Tente novamente.", "error");
    }
  } finally {
    btnBuscar.disabled = false;
  }
}

btnBuscar.addEventListener("click", buscarUsuarios);