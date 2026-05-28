fetch("https://jsonplaceholder.typicode.com/users/1").
    then(respuesta => respuesta.json()).
    then(info => {
        const nombre = document.createElement("h3");
        nombre.innerText = info.name;

        const email = document.createElement("h3");
        email.innerText = info.email;

        const telefono = document.createElement("h3");
        telefono.innerText = info.phone;

        document.body.appendChild(nombre);
        document.body.appendChild(email);
        document.body.appendChild(telefono);
    })

