const form = document.getElementById("formCadastro");

const inputUsuario = document.getElementById("usuario");
const inputSenha = document.getElementById("senha");
const inputTelefone = document.getElementById("telefone");
const inputNascimento = document.getElementById("nascimento");
const inputEmail = document.getElementById("email");

const listaRegistros = document.getElementById("listaRegistros");
const btnLimpar = document.getElementById("btnLimpar");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const usuario = inputUsuario.value.trim();
    const senha = inputSenha.value.trim();
    const telefone = inputTelefone.value.trim();
    const nascimento = inputNascimento.value.trim();
    const email = inputEmail.value.trim();

    if (!usuario || !senha || !telefone || !nascimento || !email) {
        console.log("Erro: preencha todos os campos antes de enviar.");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `Usuário: ${usuario} | Telefone: ${telefone} | Nascimento: ${nascimento} | E-mail: ${email}`;
    listaRegistros.appendChild(li);

    console.log("Registro adicionado com sucesso.");

    form.reset();
});

btnLimpar.addEventListener("click", () => {
    listaRegistros.innerHTML = "";
    console.log("Lista limpa com sucesso.");
});