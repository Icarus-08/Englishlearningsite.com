const carrito = [];
let total = 0;

function agregarAlCarrito(producto, precio) {
    carrito.push({ producto, precio });
    total += precio;
    actualizarCarrito();
    const contadorProductos = document.getElementById('contador-productos');
    contadorProductos.textContent = carrito.length;
}
function eliminarDelCarrito(index) {
    const productoEliminado = carrito.splice(index, 1)[0];
    total -= productoEliminado.precio;
    actualizarCarrito();
    const contadorProductos = document.getElementById('contador-productos');
    contadorProductos.textContent = carrito.length;
}


function actualizarCarrito() {
    const carritoElement = document.getElementById('carrito');
    const totalPagarElement = document.getElementById('total-pagar');
    carritoElement.innerHTML = '';

    carrito.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('info-cart-product');
        cartItem.innerHTML = `
            <span class="producto-carrito">${index + 1}</span>
            <p class="titulo-producto-carrito">${item.producto}</p>
            <span class="precio-producto-carrito">$${item.precio.toFixed(2)}</span>
            <button class="eliminar-item" data-index="${index}">X</button>
        `;
        carritoElement.appendChild(cartItem);
    });

    totalPagarElement.textContent = `$${total.toFixed(2)}`;

    document.querySelectorAll('.eliminar-item').forEach(button => {
        button.addEventListener('click', (event) => {
            const index = event.target.getAttribute('data-index');
            eliminarDelCarrito(index);
        });
    });
}
document.querySelectorAll('.item button').forEach((button, index) => {
    button.addEventListener('click', () => {
        const producto = document.querySelectorAll('.item h2')[index].textContent;
        const precio = parseFloat(document.querySelectorAll('.item .price')[index].textContent.slice(1));
        agregarAlCarrito(producto, precio);
    });
});
