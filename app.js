let listaAmigos = [];

function agregarAmigo() {
    let input = document.querySelector('#amigo');
    let nombre = input.value;

    if (nombre === '') {
        alert('Por favor escribí un nombre.');
        return;
    }

    listaAmigos.push(nombre);

    let lista = document.querySelector('#listaAmigos');
    lista.innerHTML += '<li>' + nombre + '</li>';

    input.value = '';
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('Agregá al menos un nombre para hacer el sorteo.');
        return;
    }

    let indice = Math.floor(Math.random() * listaAmigos.length);
    let nombreSorteado = listaAmigos[indice];

    let resultado = document.querySelector('#resultado');
    resultado.innerHTML = '<li>El amigo sorteado fue: ' + nombreSorteado + '</li>';
}
