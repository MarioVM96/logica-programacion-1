const prompt = require('prompt-sync')()
let validado = false
let num1
let num2
let num3

function FuncionPrincipal() {
    console.log("Introduce 3 numeros para ordenarlos \n")

    do {

        try {
            if (!num1 || isNaN(num1)) {
                num1 = prompt("Ingresa el primer numero: ")
                num1 = (!isNaN(num1) ? parseInt(num1) : num1)
            }

            if (!num2 || isNaN(num2)) {
                num2 = prompt("Ingresa el segundo numero: ")
                num2 = (!isNaN(num2) ? parseInt(num2) : num2)
            }

            if (!num3 || isNaN(num3)) {
                num3 = prompt("Ingresa el tercer numero: ")
                num3 = (!isNaN(num3) ? parseInt(num3) : num3)
            }

            validado = validador(num1, num2, num3)

            if (!validado) {
                throw new Error("Se detecto un valor no númerico, por favor vuleve a intentarlo")
            }
        } catch (error) {
            console.log("\n"+error.message+"\n\n")
        }

    } while (!validado);

    console.log("\n\n\n")
    // console.log({
    //     "numero 1": num1, 
    //     "numero 2": num2, 
    //     "numero 3": num3 
    // })

    Ordenador(num1, num2, num3)
}

function validador(n1, n2, n3) {
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        return false
    } else{
        return true
    }
}

function Ordenador(num1, num2, num3) {
    if (num1 == num2 && num1 == num3) {
        console.log(`Los números son iguales: ${num1}, ${num2}, ${num3}`)
    } else{
        let numOrdenados = [num1, num2, num3]
        numOrdenados.sort((a, b) => a-b)

        console.log("Numeros de Mayor a Menor")
        console.log(`${numOrdenados[0]}, ${numOrdenados[1]}, ${numOrdenados[2]}`)
        
        numOrdenados.reverse()
        console.log("Numeros de Menor a Mayor")
        console.log(`${numOrdenados[0]}, ${numOrdenados[1]}, ${numOrdenados[2]}`)
        
    }
}

FuncionPrincipal()