export const vuelos = [
  { id: "v1", destinoId: 1, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-01-15", fechaRegreso: "2027-01-25", precio: 780000, disponible: true, asientosDisponibles: 12 },
  { id: "v2", destinoId: 1, aerolinea: "Avianca", origen: "Santiago (SCL)", fechaSalida: "2027-02-10", fechaRegreso: "2027-02-20", precio: 695000, disponible: false, asientosDisponibles: 0 },

  { id: "v3", destinoId: 2, aerolinea: "Air France", origen: "Santiago (SCL)", fechaSalida: "2027-01-20", fechaRegreso: "2027-02-03", precio: 1250000, disponible: true, asientosDisponibles: 8 },
  { id: "v4", destinoId: 2, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-03-05", fechaRegreso: "2027-03-19", precio: 1180000, disponible: true, asientosDisponibles: 15 },

  { id: "v5", destinoId: 3, aerolinea: "Japan Airlines", origen: "Santiago (SCL)", fechaSalida: "2027-02-08", fechaRegreso: "2027-02-22", precio: 1650000, disponible: true, asientosDisponibles: 5 },
  { id: "v6", destinoId: 3, aerolinea: "Air Canada", origen: "Santiago (SCL)", fechaSalida: "2027-03-12", fechaRegreso: "2027-03-26", precio: 1520000, disponible: false, asientosDisponibles: 0 },

  { id: "v7", destinoId: 4, aerolinea: "ITA Airways", origen: "Santiago (SCL)", fechaSalida: "2027-01-25", fechaRegreso: "2027-02-08", precio: 1120000, disponible: true, asientosDisponibles: 10 },
  { id: "v8", destinoId: 4, aerolinea: "Iberia", origen: "Santiago (SCL)", fechaSalida: "2027-02-18", fechaRegreso: "2027-03-04", precio: 1050000, disponible: true, asientosDisponibles: 7 },

  { id: "v9", destinoId: 5, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-01-12", fechaRegreso: "2027-01-19", precio: 320000, disponible: true, asientosDisponibles: 20 },
  { id: "v10", destinoId: 5, aerolinea: "Sky Airline", origen: "Santiago (SCL)", fechaSalida: "2027-02-05", fechaRegreso: "2027-02-12", precio: 285000, disponible: true, asientosDisponibles: 9 },

  { id: "v11", destinoId: 6, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-01-10", fechaRegreso: "2027-01-17", precio: 210000, disponible: true, asientosDisponibles: 14 },
  { id: "v12", destinoId: 6, aerolinea: "Sky Airline", origen: "Santiago (SCL)", fechaSalida: "2027-02-14", fechaRegreso: "2027-02-21", precio: 185000, disponible: false, asientosDisponibles: 0 },
];

export const hoteles = [
  { id: "h1", destinoId: 1, nombre: "Hotel Playa Azul", estrellas: 4, precioPorNoche: 135000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 6 },
  { id: "h2", destinoId: 1, nombre: "Resort Caribe Real", estrellas: 5, precioPorNoche: 240000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: false, habitacionesDisponibles: 0 },

  { id: "h3", destinoId: 2, nombre: "Hôtel Lumière", estrellas: 4, precioPorNoche: 210000, disponibleDesde: "2027-01-10", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 4 },
  { id: "h4", destinoId: 2, nombre: "Maison Montmartre", estrellas: 3, precioPorNoche: 125000, disponibleDesde: "2027-01-10", disponibleHasta: "2027-04-15", disponible: true, habitacionesDisponibles: 9 },

  { id: "h5", destinoId: 3, nombre: "Tokyo Sakura Hotel", estrellas: 4, precioPorNoche: 150000, disponibleDesde: "2027-02-01", disponibleHasta: "2027-04-10", disponible: true, habitacionesDisponibles: 7 },
  { id: "h6", destinoId: 3, nombre: "Shibuya Capsule Inn", estrellas: 2, precioPorNoche: 55000, disponibleDesde: "2027-02-01", disponibleHasta: "2027-04-10", disponible: true, habitacionesDisponibles: 18 },

  { id: "h7", destinoId: 4, nombre: "Hotel Colosseo", estrellas: 4, precioPorNoche: 165000, disponibleDesde: "2027-01-15", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 5 },
  { id: "h8", destinoId: 4, nombre: "Pensione Trastevere", estrellas: 3, precioPorNoche: 95000, disponibleDesde: "2027-01-15", disponibleHasta: "2027-03-31", disponible: false, habitacionesDisponibles: 0 },

  { id: "h9", destinoId: 5, nombre: "Casa Inca Boutique", estrellas: 4, precioPorNoche: 85000, disponibleDesde: "2027-01-05", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 8 },
  { id: "h10", destinoId: 5, nombre: "Hostal Valle Sagrado", estrellas: 3, precioPorNoche: 45000, disponibleDesde: "2027-01-05", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 12 },

  { id: "h11", destinoId: 6, nombre: "Lodge Torres Patagonia", estrellas: 5, precioPorNoche: 280000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-15", disponible: true, habitacionesDisponibles: 3 },
  { id: "h12", destinoId: 6, nombre: "Refugio Grey", estrellas: 2, precioPorNoche: 70000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-15", disponible: true, habitacionesDisponibles: 10 },
];