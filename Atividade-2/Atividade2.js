let idade = Number(prompt("Digite sua idade:"));
let status = prompt("Digite seu status (registrado ou nao registrado):");

let maioridade = idade >= 18 ? "maior de idade" : "menor de idade";
console.log("Classificação:", maioridade);

switch (status) {
  case "registrado":
    console.log("Bem-vindo! Obrigado por se registrar.");
    break;

  case "nao registrado":
    console.log("Por favor, complete seu registro.");
    break;

  default:
    console.log("Status desconhecido.");
}

if (idade >= 18 && status === "registrado") {
  console.log("Acesso completo liberado.");
} else {
  console.log("Acesso limitado.");
}