//Funcoes
// Uma função é um bloco de código que executa uma tarefa
// especifica.

//Recebe algo(entrada ou parâmetros )
//Processo alo
//Entrega um resultado (Saída ou retorno)
//--------------------
//1. Função declarada (padrã/sem parametro)
//Declaraçlão a função

function imprimirOlaMundo(){

    console.log("Olá Mundo!") // ação da função
}
//Chamada da função para executar

imprimirOlaMundo()
//--------------------
//2. Função passar informações para a função. Essas
//Informações são os parâmetores que ele vai precisar
// para excercutar sua tarefa.
//----------------------------
// Função que soma dois números
function somar(a,b){
    return a + b

}
///chamada da função
let resultado = somar(5,3)
console.log(resultado)

//----------------------
//3. Arrow functions (Funções de seta =>): possuem uma sintaxe mais curta

const mult = (x,y) => x * y
console.log(mult(4,5))