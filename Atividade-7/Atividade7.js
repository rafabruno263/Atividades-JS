let nomes = [];

while (true) {
  let opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Adicionar nome\n" +
    "2 - Filtrar por letra inicial\n" +
    "3 - Buscar nome exato\n" +
    "4 - Transformar nomes em MAIÚSCULAS\n" +
    "5 - Verificar se todos têm mais de 3 caracteres\n" +
    "6 - Sair"
  );

  if (opcao === "6") {
    console.log("Programa encerrado.");
    break;
  }

  if (opcao === "1") {
    let novoNome = prompt("Digite um nome para adicionar:");
    if (novoNome) {
      nomes.push(novoNome);
      console.log("Lista atualizada:", nomes);
    } else {
      console.log("Nome inválido.");
    }
  } else if (opcao === "2") {
    let letra = prompt("Digite a letra inicial para filtrar:");
    if (letra && letra.length > 0) {
      let letraMinuscula = letra[0].toLowerCase();
      let filtrados = nomes.filter(nome => nome[0]?.toLowerCase() === letraMinuscula);
      console.log("Nomes filtrados:", filtrados);
    } else {
      console.log("Letra inválida.");
    }
  } else if (opcao === "3") {
    let busca = prompt("Digite o nome exato para buscar:");
    if (busca) {
      let encontrado = nomes.find(nome => nome === busca);
      if (encontrado) console.log("Nome encontrado:", encontrado);
      else console.log("Nome não encontrado.");
    } else {
      console.log("Busca inválida.");
    }
  } else if (opcao === "4") {
    let maiusculos = nomes.map(nome => nome.toUpperCase());
    console.log("Lista em maiúsculas:", maiusculos);
  } else if (opcao === "5") {
    let todosMaisDe3 = nomes.every(nome => nome.length > 3);
    console.log("Todos têm mais de 3 caracteres?", todosMaisDe3);
  } else {
    console.log("Opção inválida.");
  }
}