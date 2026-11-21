const API_URL = "http://localhost:3001";

export async function obtenerDestinos() {
  const respuesta = await fetch(`${API_URL}/destinos`);
  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los destinos");
  }
  return respuesta.json();
}

export async function obtenerDestino(id) {
  const respuesta = await fetch(`${API_URL}/destinos/${id}`);
  if (!respuesta.ok) {
    throw new Error("No se encontró el destino");
  }
  return respuesta.json();
}