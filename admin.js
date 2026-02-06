let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function agregarProducto() {
    productos.push({
        nombre: nombre.value,
        precio: Number(precio.value),
        stock: Number(stock.value),
        imagen: imagen.value,
        categoria: categoria.value
    });
    guardar();
    mostrar();
}

function mostrar() {
    lista.innerHTML = "";
    productos.forEach((p, i) => {
        lista.innerHTML += `
        <li>
            ${p.nombre} | ${p.categoria} | Stock: ${p.stock}
            <button onclick="borrar(${i})">X</button>
        </li>`;
    });
}

function borrar(i) {
    productos.splice(i, 1);
    guardar();
    mostrar();
}

mostrar();

