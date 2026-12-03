/*Traigo funciones de storage.js
	puedo importar con "," en vez de ; porque nos del mismo archivo
*/

import {
	guardarCarrito,
	obtenerCarrito,
	vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
	//fx que pide el carrito al local Storage
	const carrito = obtenerCarrito();

	//agrego producto
	carrito.push(producto);

	//fx guarda en LocalStorage
	guardarCarrito(carrito);

	//fx UI acualiza nro en carrito
	actualizarContador(carrito);
	mostrarMensaje("Producto agregado 🍾")

}

export const eliminarProducto = (indice) => {
	//eliminamos un elemento del array
	const carrito = obtenerCarrito();
	carrito.splice(indice, 1);

	//fx guarda en LocalStorage
	guardarCarrito(carrito);

	//fx UI acualiza nro en carrito
	actualizarContador(carrito);
	mostrarMensaje("Producto ELIMINADO 🍾")

}

export const vaciarCarrito = () => {

	const confirmacion = confirm("Estás Seguro?")
	if (confirmacion) {
		vaciarCarritoStorage();
		actualizarContador([]);
		mostrarMensaje("Carrito Vaciado");
		return;
	}

}

/* 👉 Agegamos 3 funciones
		agregarAlCarrito
		eliminarProducto
		vaciarCarrito
*/