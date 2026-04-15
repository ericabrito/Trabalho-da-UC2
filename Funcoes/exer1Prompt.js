const prompt = require('prompt-sync')({sigint: true})

function parametros(){
    const primeiroNome = (prompt("Qual seu nome: "))
    const animal = (prompt("Qual seu animal: "))
    
console.log(`Seu novo apelido é: ${primeiroNome} ${animal} !`)

}
parametros()