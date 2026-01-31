const aluno = {
  nome: "Carlos",
  notas: [7, 8, 9],

  calcularMedia() {
    let soma = 0;

    for (let nota of this.notas) {
      soma += nota;
    }

    return soma / this.notas.length;
  }
};

const { nome } = aluno;
console.log("Nome do aluno:", nome);

aluno.notas = [...aluno.notas, 10];

// Nova média   
console.log("Notas atualizadas:", aluno.notas);
console.log("Média do aluno:", aluno.calcularMedia());
