import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { destinosMock } from "../mocks/handlers";
import { obtenerDestinos, obtenerDestino } from "./destinosService";

describe("destinosService", () => {
  test("obtenerDestinos devuelve la lista de destinos", async () => {
    await expect(obtenerDestinos()).resolves.toEqual(destinosMock);
  });

  test("obtenerDestinos lanza error si la API responde con falla", async () => {
    server.use(
      http.get("http://localhost:3001/destinos", () =>
        new HttpResponse(null, { status: 500 })
      )
    );
    await expect(obtenerDestinos()).rejects.toThrow(
      "No se pudieron cargar los destinos"
    );
  });

  test("obtenerDestino devuelve el destino pedido", async () => {
    await expect(obtenerDestino(2)).resolves.toEqual(destinosMock[1]);
  });

  test("obtenerDestino lanza error si el destino no existe", async () => {
    await expect(obtenerDestino(999)).rejects.toThrow(
      "No se encontró el destino"
    );
  });
});