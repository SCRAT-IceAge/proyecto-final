export const obtenerCarrito = () => {
	return JSON.parse(localStorage.getItem("carrito")) || [];
};

export const guardarCarrito = (carrito) => {
	localStorage.setItem("carrito", JSON.stringify(carrito));
};

export const actualizarContador = (carrito) => {
	const contador = document.getElementById("contador-carrito");
	if (contador) {
		contador.textContent = carrito.length;
	}
};

export const agregarAlCarrito = (producto) => {
	const carrito = obtenerCarrito();
	carrito.push(producto);
	guardarCarrito(carrito);
	actualizarContador(carrito);
};