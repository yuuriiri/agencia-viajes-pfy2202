import { http, HttpResponse } from "msw";

export const destinosMock = [
  {
    id: 1,
    nombre: "Cancún",
    pais: "México",
    descripcion: "Playas de arena blanca y mar turquesa.",
    actividades: ["Snorkel en arrecifes", "Cenotes"],
  },
  {
    id: 2,
    nombre: "París",
    pais: "Francia",
    descripcion: "La ciudad de la luz.",
    actividades: ["Torre Eiffel", "Museo del Louvre"],
  },
];

export const vuelosMock = [
  { id: "v1", destinoId: 1, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-01-15", fechaRegreso: "2027-01-25", precio: 780000, disponible: true, asientosDisponibles: 12 },
  { id: "v2", destinoId: 1, aerolinea: "Avianca", origen: "Santiago (SCL)", fechaSalida: "2027-02-10", fechaRegreso: "2027-02-20", precio: 695000, disponible: false, asientosDisponibles: 0 },
  { id: "v3", destinoId: 2, aerolinea: "Air France", origen: "Santiago (SCL)", fechaSalida: "2027-01-20", fechaRegreso: "2027-02-03", precio: 1250000, disponible: true, asientosDisponibles: 8 },
];

export const hotelesMock = [
  { id: "h1", destinoId: 1, nombre: "Hotel Playa Azul", estrellas: 4, precioPorNoche: 135000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 6 },
  { id: "h2", destinoId: 1, nombre: "Resort Caribe Real", estrellas: 5, precioPorNoche: 240000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: false, habitacionesDisponibles: 0 },
  { id: "h3", destinoId: 2, nombre: "Hôtel Lumière", estrellas: 4, precioPorNoche: 210000, disponibleDesde: "2027-01-10", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 4 },
];

export const handlers = [
  // REST: lista de destinos
  http.get("http://localhost:3001/destinos", () =>
    HttpResponse.json(destinosMock)
  ),

  // REST: un destino por id (404 si no existe)
  http.get("http://localhost:3001/destinos/:id", ({ params }) => {
    const destino = destinosMock.find((d) => String(d.id) === params.id);
    return destino
      ? HttpResponse.json(destino)
      : new HttpResponse(null, { status: 404 });
  }),

  // GraphQL: vuelos y hoteles filtrados por destinoId
  http.post("http://localhost:4000/graphql", async ({ request }) => {
    const { variables } = await request.json();
    return HttpResponse.json({
      data: {
        vuelos: vuelosMock.filter((v) => v.destinoId === variables.destinoId),
        hoteles: hotelesMock.filter((h) => h.destinoId === variables.destinoId),
      },
    });
  }),
];