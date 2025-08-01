//Juego del número secreto optimizado

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento); //seleccionar elemento h1
    elementoHTML.innerHTML = texto; //cambiar contenido de h1
    return; //no retorna nada (se sugiere ponerlo como buena practica)
}


function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //capturamos el valor del input por ID
    
    //console.log(intentos);
    console.log(numeroSecreto);
    if (numeroDeUsuario === numeroSecreto){
        //SI EL USUARIO ACERTO
        asignarTextoElemento('h1',`Acertaste el número en ${intentos} ${(intentos == 1) ? 'intento' : 'intentos'}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        asignarTextoElemento('p','Felicidades!!');
    }else{
        //El usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        }else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarEntrada();      
    }
    return;
}

function limpiarEntrada(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya se sorteo todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
        document.querySelector('#intentar').setAttribute('disabled','true');
        asignarTextoElemento('h1','¡Fin del Juego!');
    }else{
        //Si el numero generado esta incluido en la lista    
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            //generamos un nuevo numero
            return generarNumeroSecreto();
        }else{
            //se arregla a la lista y se devuelve este numero
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }  
}

function condicionesIniciales() {
    asignarTextoElemento('h1','¡Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarEntrada();

    //Indicar mensaje de intervalo de números, crear un nuevo numero aleatorio e 
    // Inicializar el contador de intentos
    condicionesIniciales();

    //Desabilitar el boton nuevo juego
    //document.getElementById('reiniciar').setAttribute('disabled','true');
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();


