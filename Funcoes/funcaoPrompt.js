// Importa a biblioteca
const prompt = require('prompt-sync')({sigint: true})
// Função simples para cumprimentar o usuário
function cumprimentarUsuario(){
    //Pede o nome do usuário
    const nome = prompt('Digite seu nome:')

    /// Mostra um saudação personalizada
    console.log(`Olá, ${nome}! Seja bem-vindo(a) a turma TDS261T!`)
}
//chamada de função
cumprimentarUsuario()