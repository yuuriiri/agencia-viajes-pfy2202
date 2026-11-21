const GRAPHQL_URL = "http://localhost:4000/graphql";

const CONSULTA = `
  query ($destinoId: Int!) {
    vuelos(destinoId: $destinoId) {
      id
      aerolinea
      origen
      fechaSalida
      fechaRegreso
      precio
      disponible
      asientosDisponibles
    }
    hoteles(destinoId: $destinoId) {
      id
      nombre
      estrellas
      precioPorNoche
      disponibleDesde
      disponibleHasta
      disponible
      habitacionesDisponibles
    }
  }
`;

export async function obtenerVuelosYHoteles(destinoId) {
  const respuesta = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: CONSULTA,
      variables: { destinoId: Number(destinoId) },
    }),
  });

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los vuelos y hoteles");
  }

  const { data, errors } = await respuesta.json();
  if (errors) {
    throw new Error(errors[0].message);
  }
  return data;
}