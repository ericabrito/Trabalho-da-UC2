const prompt = require (`prompt-sync`)()

let nome = prompt("Qual o seu nome? ")
let idade = prompt("Qual a sua idade? ")
let cidade = prompt("Qual a sua cidade? ")

console.log(`Olá ${nome} você tem ${idade} anos de idade sua ${cidade}.`)