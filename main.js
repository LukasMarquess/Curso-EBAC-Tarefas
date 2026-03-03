const alunos = [
    { nome: 'Naruto', nota: 8 },
    { nome: 'Mario', nota: 5 },
    { nome: 'Bipob', nota: 9 },
    { nome: 'Kakashi', nota: 6 },
    { nome: 'Goku', nota: 4 }
];

const filtrarAprovados = (listaAlunos) => {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
};

const aprovados = filtrarAprovados(alunos);
console.log(aprovados);