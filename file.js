let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });

    total += precio;

    document.getElementById("carritoCantidad").textContent = carrito.length;
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - ${item.precio} €`;
        lista.appendChild(li);
    });

    document.getElementById("totalCarrito").textContent = total.toFixed(2);
}

document.getElementById("carritoIcono").onclick = () => {
    document.getElementById("carrito").classList.toggle("carrito-oculto");
};

document.getElementById("cerrarCarrito").onclick = () => {
    document.getElementById("carrito").classList.add("carrito-oculto");
};

// Registro
document.getElementById("registroForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    document.getElementById("mensajeRegistro").textContent =
        "Cuenta creada. ¡Bienvenido/a " + nombre + "! Ya estás ganando puntos.";
});
