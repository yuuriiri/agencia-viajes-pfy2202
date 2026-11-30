import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import DestinoDetalle from "./DestinoDetalle";

const clp = (numero) => numero.toLocaleString("es-CL");

function renderDetalle(ruta = "/destinos/1") {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/destinos/:id" element={<DestinoDetalle />} />
      </Routes>
    </MemoryRouter>
  );
}

// Devuelve la tarjeta (<article>) que contiene el título indicado
function tarjeta(titulo) {
  return screen.getByRole("heading", { name: titulo }).closest("article");
}

describe("DestinoDetalle", () => {
  test("muestra la carga y luego el destino con sus vuelos y hoteles", async () => {
    renderDetalle();

    expect(screen.getByText("Cargando destino...")).toBeInTheDocument();

    expect(
      await screen.findByRole("heading", { name: "Cancún, México" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Playas de arena blanca y mar turquesa.")
    ).toBeInTheDocument();
    expect(screen.getByText("Snorkel en arrecifes")).toBeInTheDocument();
    expect(screen.getByText("Cenotes")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "← Volver a destinos" })
    ).toHaveAttribute("href", "/destinos");

    // Vuelos y hoteles del destino 1 (vienen del GraphQL mock)
    expect(screen.getByRole("heading", { name: "LATAM" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Avianca" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hotel Playa Azul" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Resort Caribe Real" })
    ).toBeInTheDocument();

    // Resumen inicial sin selección
    expect(screen.getByText("Total estimado: $0")).toBeInTheDocument();
  });

  test("el filtro oculta los vuelos y hoteles agotados", async () => {
    renderDetalle();
    await screen.findByRole("heading", { name: "Cancún, México" });

    const filtro = screen.getByRole("checkbox", {
      name: "Mostrar solo disponibles",
    });
    await userEvent.click(filtro);

    expect(screen.getByRole("heading", { name: "LATAM" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Hotel Playa Azul" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Avianca" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Resort Caribe Real" })
    ).not.toBeInTheDocument();

    // Al desmarcar vuelven a aparecer
    await userEvent.click(filtro);
    expect(screen.getByRole("heading", { name: "Avianca" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Resort Caribe Real" })
    ).toBeInTheDocument();
  });

  test("seleccionar vuelo y hotel actualiza el resumen y el total", async () => {
    renderDetalle();
    await screen.findByRole("heading", { name: "Cancún, México" });

    // Selecciona el vuelo
    await userEvent.click(
      within(tarjeta("LATAM")).getByRole("button", { name: "Seleccionar" })
    );
    expect(
      within(tarjeta("LATAM")).getByRole("button", { name: "✓ Seleccionado" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(`Total estimado: $${clp(780000)}`)
    ).toBeInTheDocument();

    // Selecciona el hotel
    await userEvent.click(
      within(tarjeta("Hotel Playa Azul")).getByRole("button", {
        name: "Seleccionar",
      })
    );
    expect(
      screen.getByText(`Total estimado: $${clp(780000 + 135000 * 10)}`)
    ).toBeInTheDocument();
  });

  test("al hacer clic otra vez en un elemento seleccionado se deselecciona", async () => {
    renderDetalle();
    await screen.findByRole("heading", { name: "Cancún, México" });

    await userEvent.click(
      within(tarjeta("LATAM")).getByRole("button", { name: "Seleccionar" })
    );
    await userEvent.click(
      within(tarjeta("LATAM")).getByRole("button", { name: "✓ Seleccionado" })
    );

    expect(
      within(tarjeta("LATAM")).getByRole("button", { name: "Seleccionar" })
    ).toBeInTheDocument();
    expect(screen.getByText("Total estimado: $0")).toBeInTheDocument();
  });

  test("los vuelos y hoteles agotados no se pueden seleccionar", async () => {
    renderDetalle();
    await screen.findByRole("heading", { name: "Cancún, México" });

    expect(
      within(tarjeta("Avianca")).getByRole("button", { name: "Seleccionar" })
    ).toBeDisabled();
    expect(
      within(tarjeta("Resort Caribe Real")).getByRole("button", {
        name: "Seleccionar",
      })
    ).toBeDisabled();
  });

  test("muestra un error si el destino no existe", async () => {
    renderDetalle("/destinos/999");

    expect(
      await screen.findByText("No se encontró el destino")
    ).toBeInTheDocument();
  });

  test("muestra un error si falla la API de vuelos y hoteles", async () => {
    server.use(
      http.post("http://localhost:4000/graphql", () =>
        new HttpResponse(null, { status: 500 })
      )
    );

    renderDetalle();

    expect(
      await screen.findByText("No se pudieron cargar los vuelos y hoteles")
    ).toBeInTheDocument();
  });
});