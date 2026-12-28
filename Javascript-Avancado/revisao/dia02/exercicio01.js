const entradas = [
    { produto: "Mouse", quantidade: 5 },
    { produto: "Teclado", quantidade: 3 },
    { produto: "Mouse", quantidade: 7 },
    { produto: "Monitor", quantidade: 2 },
    { produto: "Teclado", quantidade: 4 },
    { produto: "Mouse", quantidade: 1 }
];

function calcularEstoque(entradas) {
    return entradas.reduce((total, entrada) => {
        total[entrada.produto] = (total[entrada.produto] ?? 0) + entrada.quantidade;

        return total;
    }, {})
}

console.log(calcularEstoque(entradas));