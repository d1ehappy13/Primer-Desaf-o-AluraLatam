let amigos = [];

function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;

    // Validar que no esté vacío
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    // Agregar amigo al array
    amigos.push(nombre);

    // Limpiamos el input
    document.getElementById("amigo").value = "";

    // Actualizamos la lista
    actualizarLista();
}

// Función para mostrar la lista de amigos en <ul>
function actualizarLista() {
    let lista = document.getElementById("listaAmigos");

    // Limpiamos la lista antes de agregar elementos
    lista.innerHTML = "";

    // Recorremos el arreglo amigos
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];            
        lista.appendChild(li);                 
    }
}

// Paso 3: función para sortear
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }

    // Generar un índice aleatorio
    let indice = Math.floor(Math.random() * amigos.length);

    // Obtener el nombre sorteado
    let amigoSorteado = amigos[indice];

    // Mostrar el resultado en <ul>
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    let li = document.createElement("li");
    li.textContent = "🎉 El amigo secreto es: " + amigoSorteado;
    resultado.appendChild(li);
}
