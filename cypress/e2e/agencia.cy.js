const destinos = [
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

const vuelos = [
  { id: "v1", destinoId: 1, aerolinea: "LATAM", origen: "Santiago (SCL)", fechaSalida: "2027-01-15", fechaRegreso: "2027-01-25", precio: 780000, disponible: true, asientosDisponibles: 12 },
  { id: "v2", destinoId: 1, aerolinea: "Avianca", origen: "Santiago (SCL)", fechaSalida: "2027-02-10", fechaRegreso: "2027-02-20", precio: 695000, disponible: false, asientosDisponibles: 0 },
];

const hoteles = [
  { id: "h1", destinoId: 1, nombre: "Hotel Playa Azul", estrellas: 4, precioPorNoche: 135000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: true, habitacionesDisponibles: 6 },
  { id: "h2", destinoId: 1, nombre: "Resort Caribe Real", estrellas: 5, precioPorNoche: 240000, disponibleDesde: "2027-01-01", disponibleHasta: "2027-03-31", disponible: false, habitacionesDisponibles: 0 },
];

function simularApis() {
  cy.intercept("GET", "http://localhost:3001/destinos", { body: destinos }).as("getDestinos");
  cy.intercept("GET", "http://localhost:3001/destinos/1", { body: destinos[0] }).as("getDestino");
  cy.intercept("POST", "http://localhost:4000/graphql", {
    body: { data: { vuelos, hoteles } },
  }).as("getViajes");
}

describe("Agencia de viajes - pruebas E2E", () => {
  it("navega desde el inicio hasta el listado de destinos", () => {
    simularApis();
    cy.visit("/");
    cy.contains("h1", "Planifica tu próximo viaje");
    cy.contains("a", "Ver destinos").click();
    cy.url().should("include", "/destinos");
    cy.wait("@getDestinos");
    cy.contains("h1", "Destinos disponibles");
    cy.contains("article", "Cancún").should("be.visible");
    cy.contains("article", "París").should("be.visible");
  });

  it("abre el detalle de un destino con sus vuelos y hoteles", () => {
    simularApis();
    cy.visit("/destinos");
    cy.contains("article", "Cancún").contains("a", "Ver vuelos y hoteles").click();
    cy.wait(["@getDestino", "@getViajes"]);
    cy.url().should("include", "/destinos/1");
    cy.contains("h1", "Cancún, México");
    cy.contains("LATAM").should("be.visible");
    cy.contains("Hotel Playa Azul").should("be.visible");
    cy.contains("a", "← Volver a destinos").click();
    cy.url().should("match", /\/destinos$/);
  });

  it("filtra para mostrar solo vuelos y hoteles disponibles", () => {
    simularApis();
    cy.visit("/destinos/1");
    cy.wait("@getViajes");
    cy.contains("Avianca").should("be.visible");
    cy.contains("article", "Avianca").contains("button", "Seleccionar").should("be.disabled");

    cy.contains("label", "Mostrar solo disponibles").find("input").check();
    cy.contains("Avianca").should("not.exist");
    cy.contains("Resort Caribe Real").should("not.exist");
    cy.contains("LATAM").should("be.visible");
  });

  it("selecciona vuelo y hotel y calcula el total estimado", () => {
    simularApis();
    cy.visit("/destinos/1");
    cy.wait("@getViajes");
    cy.contains("Aún no seleccionas un vuelo.");
    cy.contains("Aún no seleccionas un hotel.");

    cy.contains("article", "LATAM").contains("button", "Seleccionar").click();
    cy.contains("article", "Hotel Playa Azul").contains("button", "Seleccionar").click();

    cy.contains("10 noches × $135.000 = $1.350.000");
    cy.contains("Total estimado: $2.130.000");

    // Al volver a pulsar el vuelo se deselecciona
    cy.contains("article", "LATAM").contains("button", "Seleccionado").click();
    cy.contains("Aún no seleccionas un vuelo.");
  });

  it("muestra un mensaje de error si la API de destinos falla", () => {
    cy.intercept("GET", "http://localhost:3001/destinos", { statusCode: 500, body: {} });
    cy.visit("/destinos");
    cy.contains("No se pudieron cargar los destinos").should("be.visible");
  });

  it("muestra 'Página no encontrada' en una ruta inexistente", () => {
    cy.visit("/ruta-que-no-existe");
    cy.contains("Página no encontrada").should("be.visible");
  });
});