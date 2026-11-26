let numero1 = document.getElementById("numero1") as HTMLInputElement;
let numero2 = document.getElementById("numero2") as HTMLInputElement;
let botao = document.getElementById("calcular") as HTMLButtonElement;
let resultado = document.getElementById("resultado") as HTMLElement;

function calcular(n1: number, n2: number): number {
    return n1 + n2;
}

botao.addEventListener("click", function() {
    resultado.innerHTML = calcular(+numero1.value, +numero2.value).toString();
});

// tsc src/script.ts --noEmitOnError -> So vai criar o arquivo js se não tiver nenhum erro
