const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaTarefas = document.getElementById("listaTarefas");

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.classList.add("remove-btn");

    span.addEventListener("click", () => {
        li.classList.toggle("concluida");
    });

    btnRemover.addEventListener("click", () => {
        listaTarefas.removeChild(li);
    });

    li.appendChild(span);
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);
      inputTarefa.value = "";
      inputTarefa.focus();
}

btnAdicionar.addEventListener("click", adicionarTarefa);

inputTarefa.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});