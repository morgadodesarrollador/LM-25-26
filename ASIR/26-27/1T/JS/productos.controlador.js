import { obtenerProductos } from "./productos.modelo.js";
import { mostrarEstado, mostrarProductos } from "./productos.vista.js";

async function cargarCatalogo() {
  mostrarEstado("Cargando productos…");

  try {
    const productos = await obtenerProductos();
    mostrarProductos(productos);
  } catch (error) {
    console.error(error);
    mostrarEstado("No se ha podido cargar el catálogo.");
  }
}

cargarCatalogo();