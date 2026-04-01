const prompt = require (`prompt-sync`)()

let nomeCliente = prompt("Qual é nomeCliente? ")
let saborPizza= prompt("Qual o saborPizza? ")
let tamanhoPizza = prompt("Qual o da tamanhoPizza? ")

console.log(`Olá ${nomeCliente} o sabor ${saborPizza} o tamanho ${tamanhoPizza}.`)