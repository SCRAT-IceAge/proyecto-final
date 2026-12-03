export const actualizarContador = (carrito) => {
	const contador = document.getElementById("contador-carrito");
	if(contador){
		contador.textContent = carrito.length
	}
};

export const mostrarMensaje = (texto) => {
	alert(texto)
};

/* 👉 Agegamos 2 funciones
      actualizar contador
			mostrar mensaje
*/