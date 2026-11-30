import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderApp(ruta = "/") {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>
  );
}

describe("App", () => {
  test("la ruta / muestra la barra de navegación y el Home", () => {
    renderApp("/");

    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Planifica tu próximo viaje" })
    ).toBeInTheDocument();
  });

  test("la ruta /destinos muestra el listado de destinos", async () => {
    renderApp("/destinos");

    expect(
      await screen.findByRole("heading", { name: "Destinos disponibles" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "París" })).toBeInTheDocument();
  });

  test("la ruta /destinos/:id muestra el detalle del destino", async () => {
    renderApp("/destinos/2");

    expect(
      await screen.findByRole("heading", { name: "París, Francia" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Air France" })
    ).toBeInTheDocument();
  });

  test("una ruta desconocida muestra el mensaje de página no encontrada", () => {
    renderApp("/ruta-que-no-existe");

    expect(screen.getByText("Página no encontrada")).toBeInTheDocument();
  });

  test("se puede navegar desde el Home hasta el detalle de un destino", async () => {
    renderApp("/");

    await userEvent.click(screen.getByRole("link", { name: "Destinos" }));
    expect(
      await screen.findByRole("heading", { name: "Destinos disponibles" })
    ).toBeInTheDocument();

    const enlaces = await screen.findAllByRole("link", {
      name: "Ver vuelos y hoteles",
    });
    await userEvent.click(enlaces[0]);

    expect(
      await screen.findByRole("heading", { name: "Cancún, México" })
    ).toBeInTheDocument();
  });
});