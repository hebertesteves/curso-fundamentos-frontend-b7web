const requisicoes = [
    { servico: "Cartoes", status: 200, tempo: 120 },
    { servico: "Login", status: 401, tempo: 80 },
    { servico: "Cartoes", status: 500, tempo: 300 },
    { servico: "Pagamentos", status: 200, tempo: 150 },
    { servico: "Login", status: 200, tempo: 100 },
    { servico: "Cartoes", status: 200, tempo: 180 },
    { servico: "Pagamentos", status: 503, tempo: 250 }
];

function monitorarServicos(requisicoes) {
    const resultadoDefault = {
        total: 0,
        sucessos: 0,
        erros: 0,
        totalTempo: 0,
        taxaSucesso: 0
    };

    const listaIndicadoresMonitoramento = requisicoes.reduce((resultado, requisicao) => {
        const servico = requisicao.servico;

        resultado[servico] = resultado[servico] ?? structuredClone(resultadoDefault);
        resultado[servico].total++;

        if (requisicao.status >= 200 && requisicao.status <= 299) {
            resultado[servico].sucessos++;
        }

        if (requisicao.status >= 400 && requisicao.status <= 599) {
            resultado[servico].erros++;
        }

        resultado[servico].taxaSucesso = Number(((resultado[servico].sucessos / resultado[servico].total) * 100).toFixed(2));
        resultado[servico].totalTempo += requisicao.tempo;

        return resultado;
    }, {});

    const chaves = Object.keys(listaIndicadoresMonitoramento);
    for (const chave of chaves) {
        listaIndicadoresMonitoramento[chave].tempoMedio = listaIndicadoresMonitoramento[chave].totalTempo / listaIndicadoresMonitoramento[chave].total;
        delete listaIndicadoresMonitoramento[chave].totalTempo;
    }

    return listaIndicadoresMonitoramento;
}

console.log(monitorarServicos(requisicoes));
