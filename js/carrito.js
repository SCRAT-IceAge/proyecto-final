import { obtenerCarrito } from "./storage.js"
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito"
import { actualizarContador } from "./ui.js"

const renderizarCarrito = () => {
	const carrito = obtenerCarrito();
	actualizarContador(carrito);

	const contenedor = document.getElementById("contenedor-carrito");
	const divAcciones = document.getElementById("acciones-carrito");

	contenedor.innrHTML = "";
	divAcciones.innerHTML = "";

	// Si no hay productos en el carrito...
	if (!carrito.length) {
		const mensaje = document.createElement("p");
		mensaje.classList.add("mensaje-carrito-vacio");
		mensaje.textContent = "Tu carrito está vacio";

		contenedor.appendChild(mensaje);

		return;
	}

	//Si hay productos

	carrito.forEach((producto, index) => {
		const tarjeta = document.createElement("article");
		tarjeta.classList.add("card");

		const img = document.createElement("img");
		img.src = `../${producto.img}`;
		img.alt = producto.nombre;

		const titulo = document.createElement("h3");
		titulo.textContent = producto.nombre;

		const precio = document.createElement("p");
		precio.textContent = `$${producto.precio}`;

		const btnEliminar = document.createElement("button");
		btnEliminar.classList.add("btn");
		btnEliminar.classList.add("btn-eliminar-carrito");
		btnEliminar.textContent = "Eliminar producto";

		btnEliminar.addEventListener("click", () => {
			//Se borra como dato y del Storage, pero no del DOM
			eliminarProducto(index);
			//Reseteamos las tarjetas del DOM
			renderizarCarrito();
		});
		tarjeta.appendChild(img);
		tarjeta.appendChild(titulo);
		tarjeta.appendChild(precio);
		tarjeta.appendChild();

		contenedor.appendChild(tarjeta);

		const btnVaciar = document.createElement("button");
		btnVaciar.classList.add("btn");
		btnVaciar.classList.add("btn-vaciar-carrito");
		btnVaciar.textContnt = "Vaciar Carrito";

		btnVaciar.addEventListener("click", () => {
			vaciarCarrito();
			renderizarCarrito();
		});

		divAcciones.appendChild(btnVaciar);


	});

	document.addEventListener("DOMContentLoaded", () => {
		renderizarCarrito();
	});






};