"use strict";
let numero1 = document.getElementById("numero1");
let numero2 = document.getElementById("numero2");
let botao = document.getElementById("calcular");
let resultado = document.getElementById("resultado");
function calcular(n1, n2) {
    return n1 + n2;
}
botao.addEventListener("click", function () {
    resultado.innerHTML = calcular(+numero1.value, +numero2.value).toString();
});
// tsc src/script.ts --noEmitOnError
