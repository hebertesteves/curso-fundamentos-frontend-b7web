const funcionarios = [
    { nome: "Hebert", departamento: "TI" },
    { nome: "Lucas", departamento: "RH" },
    { nome: "Mariana", departamento: "TI" },
    { nome: "Pedro", departamento: "Financeiro" },
    { nome: "Ana", departamento: "RH" },
    { nome: "Carlos", departamento: "TI" }
];

function agruparFuncionarios(funcionarios) {
    return funcionarios.reduce((resultado, funcionario) => {
        let nomes = resultado[funcionario.departamento] ?? [];
        nomes.push(funcionario.nome);
        resultado[funcionario.departamento] = nomes;

        return resultado;
    }, {});
}

console.log(agruparFuncionarios(funcionarios));
