const prompt = require (`prompt-sync`)()

let personagem = prompt("Qual é personagem? ")
let profissão = prompt("Qual sua profissão? ")
let arma = prompt("Qual sua arma favorita? ")
let frase = prompt("Digite sua frase")

console.log(`Olá ${personagem} sua ${profissão} sua arma ou objeto ${armaObjeto}.`)
console.log(`sua frase é ${frase}.`)