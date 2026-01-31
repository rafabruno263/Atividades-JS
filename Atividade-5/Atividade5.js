let tarefas = [];
let opcao;

while (true) {
  opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Adicionar tarefa\n" +
    "2 - Listar tarefas\n" +
    "3 - Remover tarefa\n" +
    "4 - Concluir tarefa\n" +
    "5 - Sair"
  );

  if (opcao === "5") {
    console.log("Programa encerrado.");
    break;
  }

  if (opcao === "1") {
    let tarefa = prompt("Digite o nome da tarefa:");
    if (tarefa) {
      tarefas.push(tarefa);
      console.log("Tarefa adicionada!");
    }
  }

  else if (opcao === "2") {
    console.log("Lista de tarefas:");
    for (let i = 0; i < tarefas.length; i++) {
      console.log(i + " - " + tarefas[i]);
    }
  }

  else if (opcao === "3") {
    let indice = Number(prompt("Digite o índice da tarefa a remover:"));

    if (indice >= 0 && indice < tarefas.length) {
      tarefas.splice(indice, 1);
      console.log("Tarefa removida!");
    } else {
      console.log("Índice inválido.");
    }
  }

  else if (opcao === "4") {
    let indice = Number(prompt("Digite o índice da tarefa a concluir:"));

    if (indice >= 0 && indice < tarefas.length) {
      tarefas[indice] = "✔ " + tarefas[indice];
      console.log("Tarefa concluída!");
    } else {
      console.log("Índice inválido.");
    }
  }

  else {
    console.log("Opção inválida.");
  }
}