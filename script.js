let productos = JSON.parse(localStorage.getItem("productos")) || [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarProductos() {
    const cont = document.getElementById("productos");
    cont.innerHTML = "";

    productos.forEach((p) => {
        cont.innerHTML += `
        <div class="producto">
            <img src="${p.imagen}">
            <h3>${p.nombre}</h3>
            <p>$${p.precio}</p>
            <button onclick="agregarCarrito('${p.nombre}', ${p.precio})">
                Agregar
            </button>
        </div>`;
    });
}

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    guardarCarrito();
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("carrito");
    const totalSpan = document.getElementById("total");
    lista.innerHTML = "";
    let total = 0;

    carrito.forEach((p, i) => {
        total += p.precio;
        lista.innerHTML += `
        <li>
            ${p.nombre} - $${p.precio}
            <button onclick="eliminar(${i})">X</button>
        </li>`;
    });

    totalSpan.textContent = total;
}

function eliminar(i) {
    carrito.splice(i, 1);
    guardarCarrito();
    mostrarCarrito();
}

mostrarProductos();
mostrarCarrito();
