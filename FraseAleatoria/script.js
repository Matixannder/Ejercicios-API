const boton = document.getElementById("api-consumer");

boton.addEventListener("click", function (_) {
    fetch("https://api.quotable.io/random")
        .then(response => response.json())
        .then(data => {
            const [frase, autor] = [data.content, data.author];
            const contenedor = document.getElementById("contenedor");

            const contenedorFrase = document.createElement("h3");
            contenedorFrase.textContent = frase;

            const contenedorAutor = document.createElement("h3");
            contenedorAutor.textContent = "-" + autor;

            contenedor.appendChild(contenedorFrase);
            contenedor.appendChild(contenedorAutor);
        })
        .catch(error => {
            console.error("Error:", error);
        });
});
