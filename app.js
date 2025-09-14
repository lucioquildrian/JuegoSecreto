let numeroSecreto = 0; // genero el numero secreto
console.log(numeroSecreto); // muestro el numero secreto en la consola para probar
let intentos = 0; // contador de intentos
let listaNumerosSorteados = []; // array para guardar los numeros sorteados
let numeroMaximo = 10; // numero maximo


// funcion que asigna un texto a un elemento HTML
function asignarTextoElemento(elemento, texto) { 
    let elementoHTML = document.querySelector(elemento); // selecciono el h1
    elementoHTML.innerHTML = texto; // cambio el texto del h1
    return // retorno 
}


// funcion que verifica el intento del usuario
function verificarIntento() { 
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); // obtengo el valor del input
   
    console.log(intentos); // muestro el numero de intentos en la consola para probar
    if (numeroDeUsuario === numeroSecreto) { // si el numero del usuario es igual al numero secreto
        asignarTextoElemento('p', `¡Felicidades! ¡Has adivinado el número secreto! en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`); // llamo a la funcion asignarTextoElemento
        document.getElementById('reiniciar').removeAttribute('disabled'); // habilito el boton de reiniciar
    } else { // si el numero del usuario es diferente al numero secreto
        if (numeroDeUsuario > numeroSecreto) { // si el numero del usuario es mayor al numero secreto
            asignarTextoElemento('p', 'El número secreto es menor. Inténtalo de nuevo.'); // llamo a la funcion asignarTextoElemento
        } else { // si el numero del usuario es menor al numero secreto
            asignarTextoElemento('p', 'El número secreto es mayor. Inténtalo de nuevo.'); // llamo a la funcion asignarTextoElemento
        }
        intentos++; // incremento el contador de intentos
        limpiarCaja(); // llamo a la funcion limpiarCaja
    }
    return; // retorno
}


// funcion que muestra los mensajes iniciales
function condicionesIniciales() { 
    asignarTextoElemento('h1', 'Juego del Número Secreto'); // llamo a la funcion asignarTextoElemento
    // le paso como parametros el h1 y el texto que quiero que tenga el h1
    asignarTextoElemento('p', `Indica un número entre 1 y ${numeroMaximo}`); // llamo a la funcion asignarTextoElemento
    // le paso como parametros el p y el texto que quiero que tenga el P.
    numeroSecreto = generarNumeroSecreto(); // genero un nuevo numero secreto
    intentos = 1; // reinicio el contador de intentos
}   

// funcion que limpia la caja de texto
function limpiarCaja() { 
    document.querySelector("#valorUsuario").value = ""; // limpio el valor del input
   
}


// funcion que genera un numero aleatorio entre 1 y 10
function generarNumeroSecreto() {
    let numerosGenerados =  Math.floor(Math.random() * numeroMaximo) + 1; // genero un numero aleatorio entre 1 y 10
    console.log(numerosGenerados); // muestro el numero generado en la consola para probar
    console.log(listaNumerosSorteados); // muestro el array de numeros sorteados en la consola para probar


    if (listaNumerosSorteados.length == numeroMaximo) { // si el array de numeros sorteados tiene 10 elementos
        asignarTextoElemento('p', '¡Se han agotado todos los números disponibles! Reinicia el juego para volver a intentarlo.'); // llamo a la funcion asignarTextoElemento
    } else {
         if (listaNumerosSorteados.includes(numerosGenerados)) { // si el numero ya fue generado
        return generarNumeroSecreto(); // llamo a la funcion generarNumeroSecreto nuevamente
    } else {
        listaNumerosSorteados.push(numerosGenerados); // agrego el numero al array    
        return numerosGenerados; // retorno el numero generado
    }
    }

}

    



// funcion que reinicia el juego
function reiniciarJuego() { 
    limpiarCaja(); // llamo a la funcion limpiarCaja
    condicionesIniciales(); // llamo a la funcion condicionesIniciales
   document.getElementById('reiniciar').setAttribute('disabled', 'true');


}

condicionesIniciales(); // llamo a la funcion condicionesIniciales



// dentro de la funcion verificarIntento, si el numero del usuario es igual al numero secreto
//console.log(typeof numeroDeUsuario); // muestro el tipo de dato del input en la consola para probar
//console.log(numeroDeUsuario); // muestro el valor del input en la consola para probar
//console.log(numeroSecreto); // muestro el numero secreto en la consola para probar
//console.log(typeof numeroSecreto); // muestro el tipo de dato del numero secreto en la consola para probar
//console.log(numeroDeUsuario === numeroSecreto); // muestro en la consola si el numero del usuario es igual al numero secreto para probar