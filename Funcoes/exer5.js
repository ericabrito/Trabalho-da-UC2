/// Conversão de temperatura

function converterCelsius(fahrenheit){

    const celsius = (fahrenheit - 32) * 5/9
    console.log(`${fahrenheit} °F equivale a ${celsius.toFixed(1)} °C`)
    
}
// Exemplo de uso
converterCelsius(98.3)



function converter(Reais){
    console.log(`Bolívar: ${(Reais * 95,5).toFixed(2)}`)
     console.log(`Dolar: ${(Reais * 0,20).toFixed(2)}`)
      console.log(`Euros: ${(Reais * 0,17).toFixed(2)}`)
}
converter(100)
