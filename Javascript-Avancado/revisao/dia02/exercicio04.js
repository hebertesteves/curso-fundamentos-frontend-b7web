const vendas = [
    { categoria: "Eletrônicos", valor: 1500 },
    { categoria: "Roupas", valor: 200 },
    { categoria: "Eletrônicos", valor: 800 },
    { categoria: "Alimentos", valor: 100 },
    { categoria: "Roupas", valor: 350 },
    { categoria: "Eletrônicos", valor: 700 }
];

function agruparVendas(vendas) {
    return vendas.reduce((resultado, venda) => {
        const categoria = venda.categoria;
        
        resultado[categoria] = resultado[categoria] ?? {quantidade: 0, faturamento: 0};
        resultado[categoria].quantidade++;
        resultado[categoria].faturamento += venda.valor;

        return resultado;
    }, {});
}

console.log(agruparVendas(vendas));
