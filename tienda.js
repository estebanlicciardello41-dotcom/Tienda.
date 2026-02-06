let productos = JSON.parse(localStorage.getItem("productos")) || [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarProductos(lista = productos) {
    const cont = document.getElementById("productos");
    cont.innerHTML = "";

    lista.forEach((p, i) => {
        if (p.stock > 0) {
            cont.innerHTML += `
            <div class="producto">
                <img src="${p.imagen}">
                <h3>${p.nombre}</h3>
                <p>$${p.precio}</p>
                <p>Stock: ${p.stock}</p>
                <button onclick="agregar(${i})">Agregar</button>
            </div>`;
        }
    });
}

function agregar(i) {
    carrito.push(productos[i]);
    productos[i].stock--;
    guardar();
    mostrarCarrito();
    mostrarProductos();
}

function mostrarCarrito() {
    const ul = document.getElementById("carrito");
    const totalSpan = document.getElementById("total");
    ul.innerHTML = "";
    let total = 0;

    carrito.forEach((p, i) => {
        total += p.precio;
        ul.innerHTML += `
        <li>
            ${p.nombre} - $${p.precio}
            <button onclick="eliminar(${i})">X</button>
        </li>`;
    });

    totalSpan.textContent = total;
}

function eliminar(i) {
    let prod = carrito[i];
    let original = productos.find(p => p.nombre === prod.nombre);
    if (original) original.stock++;

    carrito.splice(i, 1);
    guardar();
    mostrarCarrito();
    mostrarProductos();
}

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function filtrarCategoria() {
    const cat = document.getElementById("filtro").value;
    if (cat === "todos") mostrarProductos();
    else mostrarProductos(productos.filter(p => p.categoria === cat));
}

function enviarWhatsApp() {
    let mensaje = "Hola, quiero comprar:%0A";
    carrito.forEach(p => mensaje += `- ${p.nombre} $${p.precio}%0A`);
    mensaje += `Total: $${document.getElementById("total").textContent}`;

    window.open(`https://wa.me/2235445923?text=${mensaje}`);
}

mostrarProductos();
mostrarCarrito();
