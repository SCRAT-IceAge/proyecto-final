import { obtenerCarrito } from "./storage.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

//Fx que renderiza tarjeta de producto
const renderizarProductos = () => {
	//Agregamos DIV para meter Tarjea Producto
	const contenedor = document.getElementById("contenedor-tarjetas");

	fetch("./data/productos.json")
	.then((response) => response.json())
	.then((data) => {
		data.forEach((producto) => {
			const tarjeta = document.createElement("article");
			tarjeta.classList.add("card", "text-dark");

			const img = document.createElement("img");
			img.src = `./${producto.img}`;
			img.alt = producto.nombre;

			const titulo = document.createElement("h3");
			titulo.textContent = producto.nombre;

			const precio = document.createElement("p");
			precio.textContent = `$${producto.precio}`;

			const boton = document.createElement("button");
			boton.classList.add("btn", "bg-secondary", "text-dark");
			boton.textContent = "Agregar al carrito";

			boton.addEventListener("click", () =>{
				agregarAlCarrito(producto);
			});

			//Sigo adentro del ciclo
			//Arma la estructura de la tarjeta
			tarjeta.appendChild(img);
			tarjeta.appendChild(titulo);
			tarjeta.appendChild(precio);
			tarjeta.appendChild(boton);

			//agregar la tarjeta al DOM
			contenedor.appendChild(tarjeta);
		});


	})
	.catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded",() => {
	const carrito = obtenerCarrito();
	actualizarContador(carrito);
	renderizarProductos();
})