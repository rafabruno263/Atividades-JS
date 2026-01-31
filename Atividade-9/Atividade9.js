const aluno = {
  nome: "Maria",
  idade: 16,
  notas: [8, 7, 9],

  calcularMedia() {
    let soma = 0;
    for (let nota of this.notas) {
      soma += nota;
    }
    return soma / this.notas.length;
  }
};

const { nome, idade } = aluno;

aluno.notas = [...aluno.notas, 6];

function verificarSituacao(media) {
  return media >= 7 ? "Aprovado" : "Reprovado";
}

console.log("Notas do aluno:");
for (let i = 0; i < aluno.notas.length; i++) {
  console.log(`Nota ${i + 1}: ${aluno.notas[i]}`);
}

const mediaFinal = aluno.calcularMedia();
const situacao = verificarSituacao(mediaFinal);

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Média final:", mediaFinal.toFixed(2));
console.log("Situação:", situacao);
