let listaCompras = [];
let opcao;

while (true) {
  opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Adicionar item\n" +
    "2 - Remover item\n" +
    "3 - Atualizar item\n" +
    "4 - Exibir lista\n" +
    "5 - Sair"
  );

  if (opcao === "5") {
    break;
  }

  if (opcao === "1") {
    let item = prompt("Digite o nome do item:");
    if (item) {
      listaCompras.push(item);
      console.log("Item adicionado!");
    }
  }

  else if (opcao === "2") {
    let indice = Number(prompt("Digite o índice do item a ser removido:"));

    if (indice >= 0 && indice < listaCompras.length) {
      listaCompras.splice(indice, 1);
      console.log("Item removido!");
    } else {
      console.log("Índice inválido.");
    }
  }

  else if (opcao === "3") {
    let indice = Number(prompt("Digite o índice do item a ser atualizado:"));
    let novoValor = prompt("Digite o novo valor do item:");

    if (indice >= 0 && indice < listaCompras.length && novoValor) {
      listaCompras[indice] = novoValor;
      console.log("Item atualizado!");
    } else {
      console.log("Dados inválidos.");
    }
  }

  else if (opcao === "4") {
    console.log("Lista de Compras:");
    let index = 0;
    for (let item of listaCompras) {
      console.log(index + " - " + item);
      index++;
    }
  }

  else {
    console.log("Opção inválida.");
  }
}