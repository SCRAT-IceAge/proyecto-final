const KEY = "carrito"

export const guardarCarrito = (carrito) => {
	//**Convertimos a json antes de guardar con Stringify
	localStorage.setItem(KEY, JSON.stringify(carrito))
}

export const obtenerCarrito = () => {
	//**Convertimos a js para obtener los datos con parse
	return JSON.parse(localStorage.getItem(KEY)) || [];
}

export const vaciarCarritoStorage = () => {
	//**NO SE
	localStorage.removeItem(KEY);
}



/* 👉 Agegamos 3 funciones
      guardarCarrito
			obtenerCarrito
			vaciarCarritosStorage
*/