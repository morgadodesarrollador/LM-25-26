const lista = document.querySelector("#productos");
const estado = document.querySelector("#estado");
const plantilla = document.querySelector("#plantilla-producto");

const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR"
});

export function mostrarEstado(mensaje) {
  estado.textContent = mensaje;
}

export function mostrarProductos(productos) {
  lista.replaceChildren();

  for (const producto of productos) {
    const copia = plantilla.content.cloneNode(true);

    copia.querySelector("[data-nombre]").textContent = producto.nombre;
    copia.querySelector("[data-precio]").textContent =
      producto.precio == null ? "Precio pendiente" : euros.format(producto.precio);

    lista.append(copia);
  }

  mostrarEstado(productos.length === 0 ? "No hay productos disponibles." : "");
}