const boton = document.getElementById("btnPersonaje");


boton.addEventListener("click", function (_) {
    fetch("https://rickandmortyapi.com/api/character/1")
        .then(response => response.json())
        .then(data => {
            const infoContainer = document.getElementById("contenedorInfoPersonaje");

            const [nameChild, statusChld] = [document.createElement("h3"), document.createElement("h3")];
            const imageChild = document.createElement("img");

            nameChild.textContent = data.name;
            statusChld.textContent = data.status;
            imageChild.src = data.image;

            infoContainer.appendChild(nameChild);
            infoContainer.appendChild(imageChild);
            infoContainer.appendChild(statusChld);
        })
        .catch(error => {
            console.error("Error:", error);
        });
});


