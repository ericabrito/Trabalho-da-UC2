//Imprtando a biblioteca
const prompt = require('prompt-sync')({sigint: true})

//Função que pede números, calcula e imprime
function calcularImprimir(){
    const a = Number(prompt("Digite o primeiro número: "))
    const b = Number(prompt("Digite o primeiro número: "))

soma = a + b
subtracao = a - b
multiplicacao = a * b
divisao = a/b
modulo = a%b
console.log( "Resultados: ", soma )
console.log( "Subtração: ", subtracao)
console.log( "Multiplicação: ", multiplicacao)
console.log( "divisão: ", divisao)
console.log( "Modulo: ", modulo)

}
calcularImprimir()