const chamados = [
    { id: 1, resolvido: true, horas: 2 },
    { id: 2, resolvido: false, horas: 5 },
    { id: 3, resolvido: true, horas: 3 },
    { id: 4, resolvido: true, horas: 4 },
    { id: 5, resolvido: false, horas: 1 }
]; 

function gerarRelatorio(chamados) {
    let relatorio = chamados.reduce((resultado, chamado) => {
        resultado.total++;
        resultado.totalHoras += chamado.horas;

        if (chamado.resolvido) {
             resultado.resolvidos++;
        } else {
            resultado.pendentes++;
        }

        return resultado;
    }, {
        total: 0,
        resolvidos: 0,
        pendentes: 0,
        totalHoras: 0,
        mediaHoras: 0
    });

    relatorio.mediaHoras = relatorio.totalHoras / relatorio.total;

    return relatorio;
}

console.log(gerarRelatorio(chamados));
