const btnCarregar = document.getElementById("btnCarregar");
const listaUsuarios = document.getElementById("listaUsuarios");
const erroEl = document.getElementById("erro");
const statusEl = document.getElementById("status");

const API_URL = "https://jsonplaceholder.typicode.com/users";

function limparTela() {
  listaUsuarios.innerHTML = "";
  erroEl.textContent = "";
  statusEl.textContent = "";
}

function setErro(msg) {
  erroEl.textContent = msg;
}

function setStatus(msg) {
  statusEl.textContent = msg;
}

function criarItemUsuario(usuario) {
  const li = document.createElement("li");

  const nome = document.createElement("strong");
  nome.textContent = usuario.name;

  const email = document.createElement("span");
  email.className = "email";
  email.textContent = ` - ${usuario.email}`;

  li.appendChild(nome);
  li.appendChild(email);

  return li;
}

async function carregarUsuarios() {
  btnCarregar.disabled = true;
  limparTela();
  setStatus("Carregando usuários...");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Falha na requisição (HTTP ${response.status})`);
    }

    const usuarios = await response.json();

    if (!Array.isArray(usuarios)) {
      throw new Error("Resposta da API inválida.");
    }

    usuarios.forEach((usuario) => {
      const li = criarItemUsuario(usuario);
      listaUsuarios.appendChild(li);
    });

    setStatus(`Usuários carregados: ${usuarios.length}`);
  } catch (error) {
    console.error(error);
    setStatus("");
    setErro("Erro ao carregar os usuários, tente novamente mais tarde.");
  } finally {
    btnCarregar.disabled = false;
  }
}

btnCarregar.addEventListener("click", carregarUsuarios);
