
let abierto = false;

function abrirSobre() {

    let sobre = document.getElementById("sobre");
    let boton = document.getElementById("boton");

    abierto = !abierto;

    if (abierto) {

        sobre.classList.add("abierto");
        boton.textContent = "CERRAR";

    } else {

        sobre.classList.remove("abierto");
        boton.textContent = "ABRIR";

    }

}
