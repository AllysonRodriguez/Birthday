function mostrar(recuerdos) {
    let paginas = document.querySelectorAll('.pagina');

    paginas.forEach(pagina => {
        pagina.style.display = 'none';
    });

    document.getElementById(recuerdos).style.display = 'block';

    let musica = document.getElementById("musicaRecuerdos");

    if (recuerdos === "recuerdos") {
        musica.play();
    } else {
        musica.pause();
        musica.currentTime = 0;
    }
}