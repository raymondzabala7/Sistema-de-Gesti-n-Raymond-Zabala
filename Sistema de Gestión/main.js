// Arreglo de productos disponibles
const productos = [
    { id: 1, nombre: "Manzanas", precio: 2.50, categoria: "Frutas" },
    { id: 2, nombre: "Leche", precio: 3.20, categoria: "Lácteos" },
    { id: 3, nombre: "Pan", precio: 1.80, categoria: "Panadería" },
    { id: 4, nombre: "Queso", precio: 5.00, categoria: "Lácteos" },
    { id: 5, nombre: "Tomates", precio: 2.00, categoria: "Verduras" },
    { id: 6, nombre: "Huevos", precio: 4.50, categoria: "Lácteos" },
    { id: 7, nombre: "Arroz", precio: 3.00, categoria: "Granos" },
    { id: 8, nombre: "Aceite", precio: 6.00, categoria: "Aceites" }
];

// Arreglo del carrito
let carrito = [];

function mostrarProductos() {
    const listaProductos = document.getElementById("productosLista");

    listaProductos.innerHTML = "";

    productos.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("producto-card");

        card.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>Precio: $${producto.precio.toFixed(2)}</p>
        `;

        const botonAgregar = document.createElement("button");
        botonAgregar.textContent = "Agregar";

        botonAgregar.onclick = () => {
            agregarAlCarrito(producto.id);
        };

        card.appendChild(botonAgregar);
        listaProductos.appendChild(card);
    });
}

function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);

    if (!producto) return;

    const productoEnCarrito = carrito.find(
        p => p.id === idProducto
    );

    if (productoEnCarrito) {
        productoEnCarrito.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    actualizarCarrito();
}

function actualizarCarrito() {
    const contenedorCarrito =
        document.getElementById("carritoLista");

    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML =
            "<p>El carrito está vacío.</p>";

        document.getElementById("totalPrecio").textContent = "0.00";
        document.getElementById("totalCantidad").textContent = "0";

        return;
    }

    carrito.forEach(item => {
        const divItem = document.createElement("div");

        divItem.classList.add("carrito-item");

        divItem.innerHTML = `
            <p><strong>${item.nombre}</strong></p>
            <p>Precio: $${item.precio.toFixed(2)}</p>
            <p>Cantidad: ${item.cantidad}</p>
        `;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";

        btnEliminar.onclick = () => {
            eliminarDelCarrito(item.id);
        };

        divItem.appendChild(btnEliminar);
        contenedorCarrito.appendChild(divItem);
    });

    calcularTotales();
}

function calcularTotales() {
    const totalPrecio = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );

    const totalCantidad = carrito.reduce(
        (acc, item) => acc + item.cantidad,
        0
    );

    document.getElementById("totalPrecio").textContent =
        totalPrecio.toFixed(2);

    document.getElementById("totalCantidad").textContent =
        totalCantidad;
}

function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter(
        producto => producto.id !== idProducto
    );

    actualizarCarrito();
}

function limpiarCarrito() {
    carrito = [];
    actualizarCarrito();
}

document.addEventListener("DOMContentLoaded", () => {
    mostrarProductos();
    actualizarCarrito();

    const btnVaciar =
        document.getElementById("limpiarCarrito");

    btnVaciar.addEventListener("click", limpiarCarrito);
});