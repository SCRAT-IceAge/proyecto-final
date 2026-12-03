import {obtenerCarrito} from "./storage.js"
import {actualizarContador} from "./ui.js"

document.addEventListener("DOMContentLoad", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
});


/* 👉 Mostrar el numero de elementos en el carrito en Centacto (?)
*/


//Cuando este todo cargado en el DOM, Hace Esto.....

//NO SE POR QUE ES UNA FUNCION DE CALLBACK