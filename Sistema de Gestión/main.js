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
    // Arreglo del carrito (vacío al inicio)
    let carrito = [];

    function mostrarProductos(){
        const listaProductos = document.getElementById("productosLista");

        listaProductos.innerHTML = "";

        productos.forEach(producto => {
            const card = document.createElement("div");
            card.classList.add("producto-card");

            card.innerHTML = `
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>`;

            const botonAgregar = document.createElement("button");
            botonAgregar.textContent = "Agregar";

            botonAgregar.onclick = () => {
                agregarAlCarrito(producto.id);
            };

            card.appendChild(botonAgregar);
            listaProductos.appendChild(card);
        });
    }

    function agregarAlCarrito(idProducto){
        const producto = productos.find(p => p.id === idProducto);
    
    if (!producto) return;
    const productoEnCarrito = carrito.find(p => p.id === idProducto);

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

    function actualizarCarrito(){
        const listaCarrito = document.getElementById("carritoLista");
        if(carrito.length === 0){
            console.log("El carrito está vacío")
            totalPrecio = 0.00;
            totalCantidad = 0;
            return;
        }
        else{
            contenedorCarrito.innerHTML = '';
    carrito.forEach(item => {
        const divItem = document.createElement('div');
        divItem.classList.add('carrito-item');
        divItem.innerHTML = `
            <p>Nombre: ${item.nombre}</p>
            <p>Precio: $${item.precio}</p>
            <p>Cantidad: ${item.cantidad}</p>
        `;
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.onclick = () => eliminarDelCarrito(item.id);
        divItem.appendChild(btnEliminar);
        contenedorCarrito.appendChild(divItem);
    });
        }
        calcularTotales();
    }

    function calcularTotales() {
        const totalPrecio = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
        const totalCantidad = items.reduce((acc, item) => acc + item.cantidad, 0);
        document.getElementById('totalPrecio').textContent = totalPrecio;
        document.getElementById('totalCantidad').textContent = totalCantidad;
      }

      function eliminarDelCarrito(idProducto) {
        const carritoFiltrado = carrito.filter(producto => producto.id !== idProducto);

        carrito = carritoFiltrado;

        actualizarCarrito();
      }
      
      function actualizarCarrito() {
        console.log('Vista actualizada. Carrito actual:', carrito);
      }

      function limpiarCarrito() {
        carrito = []; 
    
        localStorage.removeItem('carrito');
        actualizarCarrito(); 
    }

    document.addEventListener('DOMContentLoaded', function() {
        mostrarProductos();
        actualizarCarrito();
        const btnVaciar = document.getElementById('limpiarCarrito');o
        btnVaciar.addEventListener('click', function() {
            limpiarCarrito();
        });
    });