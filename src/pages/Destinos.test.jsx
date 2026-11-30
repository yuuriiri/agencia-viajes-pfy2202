import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import Destinos from "./Destinos";

function renderDestinos() {
  return render(
    <MemoryRouter>
      <Destinos />
    </MemoryRouter>
  );
}

describe("Destinos", () => {
  test("muestra el mensaje de carga y luego la lista de destinos", async () => {
    renderDestinos();

    expect(screen.getByText("Cargando destinos...")).toBeInTheDocument();

    expect(
      await screen.findByRole("heading", { name: "Cancún" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "París" })).toBeInTheDocument();
    expect(screen.getByText("México")).toBeInTheDocument();
    expect(screen.getByText("Francia")).toBeInTheDocument();
    expect(screen.getByText("Snorkel en arrecifes")).toBeInTheDocument();
    expect(screen.getByText("Torre Eiffel")).toBeInTheDocument();
    expect(screen.queryByText("Cargando destinos...")).not.toBeInTheDocument();
  });

  test("cada destino tiene un enlace a su detalle", async () => {
    renderDestinos();

    const enlaces = await screen.findAllByRole("link", {
      name: "Ver vuelos y hoteles",
    });

    expect(enlaces).toHaveLength(2);
    expect(enlaces[0]).toHaveAttribute("href", "/destinos/1");
    expect(enlaces[1]).toHaveAttribute("href", "/destinos/2");
  });

  test("muestra un mensaje de error si la API falla", async () => {
    server.use(
      http.get("http://localhost:3001/destinos", () =>
        new HttpResponse(null, { status: 500 })
      )
    );

    renderDestinos();

    expect(
      await screen.findByText("No se pudieron cargar los destinos")
    ).toBeInTheDocument();
    expect(screen.queryByText("Destinos disponibles")).not.toBeInTheDocument();
  });
});