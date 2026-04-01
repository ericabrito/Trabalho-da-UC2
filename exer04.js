const prompt = require (`prompt-sync`)()

let nome = prompt("Qual seu nome? ")
let idade = prompt("Qual sua idade? ")
let fazer = prompt("Que você gosta de fazer no tempo livre? ")
let anime = prompt("Seu anime favorito")
let série = prompt("Qual sua série favorita? ")
let frase = prompt("Digite sua frase")
let curiosidade = prompt("Conte uma curiosidade sobre você? ")
let time = prompt("Qual seu time do coração")

console.log(`Olá ${nome} sua é ${idade} gosta de fazer ${fazer} anime favorito ${anime}.`)
console.log(`sério favorita ${série} curiosidade sobre você${curiosidade} seu time do coração ${time}.`)