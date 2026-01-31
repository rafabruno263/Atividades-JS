let tarefas = [];

const adicionarTarefa = function () {
  let tarefa = prompt("Digite o nome da tarefa:");
  if (tarefa) {
    tarefas.push(tarefa);
    console.log("Tarefa adicionada!");
  }
};

const listarTarefas = () => {
  console.log("Lista de tarefas:");
  tarefas.forEach((tarefa, index) => {
    console.log(index + " - " + tarefa);
  });
};

function executarAcao(callback) {
  callback();
}

const removerTarefa = () => {
  let indice = Number(prompt("Digite o índice da tarefa a remover:"));
  if (indice >= 0 && indice < tarefas.length) {
    tarefas.splice(indice, 1);
    console.log("Tarefa removida!");
  } else {
    console.log("Índice inválido.");
  }
};

const atualizarTarefa = () => {
  let indice = Number(prompt("Digite o índice da tarefa a atualizar:"));
  if (indice >= 0 && indice < tarefas.length) {
    let novaTarefa = prompt("Digite o novo nome da tarefa:");
    tarefas[indice] = novaTarefa;
    console.log("Tarefa atualizada!");
  } else {
    console.log("Índice inválido.");
  }
};

const concluirTarefa = () => {
  let indice = Number(prompt("Digite o índice da tarefa a concluir:"));
  if (indice >= 0 && indice < tarefas.length) {
    tarefas[indice] = "✔ " + tarefas[indice];
    console.log("Tarefa concluída!");
  } else {
    console.log("Índice inválido.");
  }
};

let opcao;

while (true) {
  opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Adicionar tarefa\n" +
    "2 - Listar tarefas\n" +
    "3 - Remover tarefa\n" +
    "4 - Atualizar tarefa\n" +
    "5 - Concluir tarefa\n" +
    "6 - Sair"
  );

  if (opcao === "6") {
    console.log("Programa encerrado.");
    break;
  }

  if (opcao === "1") adicionarTarefa();
  else if (opcao === "2") listarTarefas();
  else if (opcao === "3") executarAcao(removerTarefa);
  else if (opcao === "4") executarAcao(atualizarTarefa);
  else if (opcao === "5") executarAcao(concluirTarefa);
  else console.log("Opção inválida.");
}