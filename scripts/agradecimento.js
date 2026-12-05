let contador = localStorage.getItem("contador-avaliacoes");

if (contador === null) {
    contador = 0;
}

document.querySelector("#contador-avaliacoes").textContent = `Total de avaliações enviadas: ${contador}`;