const SUPABASE_URL = "https://vdwacomcbvoqhieqdypp.supabase.co";
const SUPABASE_KEY = "sb_publishable_gtFCO3Lum8KjgH402mrFHg_2AliZTU4";

async function obtenerProductos() {
  const url = new URL("/rest/v1/productos", SUPABASE_URL);
  url.searchParams.set("select", "nombre,precio");
  url.searchParams.set("order", "nombre.asc");

  const respuesta = await fetch(url, {
    headers: { apikey: SUPABASE_KEY }
  });

  if (!respuesta.ok) {
    throw new Error(`Error al consultar productos (HTTP ${respuesta.status})`);
  }

  return respuesta.json();
}