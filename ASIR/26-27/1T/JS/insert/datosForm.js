const SUPABASE_URL = "https://vdwacomcbvoqhieqdypp.supabase.co";
const SUPABASE_KEY = "sb_publishable_gtFCO3Lum8KjgH402mrFHg_2AliZTU4";

async function obtenerProductos() {
  const url = SUPABASE_URL + "/rest/v1/productos?select=nombre,precio";
  const respuesta = await fetch(url, {
    headers: { apikey: SUPABASE_KEY }
  });

  if (!respuesta.ok) {
    throw new Error("Error al consultar los productos (HTTP " + respuesta.status + ")");
  }

  return respuesta.json();
}

async function insertarProducto(nombre, precio) {
  const respuesta = await fetch(SUPABASE_URL + "/rest/v1/productos", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nombre, precio })
  });

  if (!respuesta.ok) {
    throw new Error("Error al insertar el producto (HTTP " + respuesta.status + ")");
  }
}
