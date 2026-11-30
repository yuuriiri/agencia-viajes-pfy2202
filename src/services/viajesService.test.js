import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { vuelosMock, hotelesMock } from "../mocks/handlers";
import { obtenerVuelosYHoteles } from "./viajesService";

const GRAPHQL_URL = "http://localhost:4000/graphql";

describe("viajesService", () => {
  test("devuelve los vuelos y hoteles del destino", async () => {
    const datos = await obtenerVuelosYHoteles(1);

    expect(datos.vuelos).toEqual(vuelosMock.filter((v) => v.destinoId === 1));
    expect(datos.hoteles).toEqual(hotelesMock.filter((h) => h.destinoId === 1));
  });

  test("convierte el id recibido como texto a número", async () => {
    const datos = await obtenerVuelosYHoteles("2");

    expect(datos.vuelos).toHaveLength(1);
    expect(datos.vuelos[0].aerolinea).toBe("Air France");
    expect(datos.hoteles[0].nombre).toBe("Hôtel Lumière");
  });

  test("lanza error si el servidor responde con falla", async () => {
    server.use(
      http.post(GRAPHQL_URL, () => new HttpResponse(null, { status: 500 }))
    );

    await expect(obtenerVuelosYHoteles(1)).rejects.toThrow(
      "No se pudieron cargar los vuelos y hoteles"
    );
  });

  test("lanza el mensaje de GraphQL cuando la respuesta trae errors", async () => {
    server.use(
      http.post(GRAPHQL_URL, () =>
        HttpResponse.json({ errors: [{ message: "Error de GraphQL" }] })
      )
    );

    await expect(obtenerVuelosYHoteles(1)).rejects.toThrow("Error de GraphQL");
  });
});