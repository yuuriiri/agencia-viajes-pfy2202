import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

function renderNavbar(ruta = "/") {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Navbar />
    </MemoryRouter>
  );
}

describe("Navbar", () => {
  test("muestra el logo y los enlaces con sus rutas", () => {
    renderNavbar();

    expect(
      screen.getByRole("link", { name: /Agencia de Viajes/ })
    ).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "Destinos" })).toHaveAttribute(
      "href",
      "/destinos"
    );
  });

  test("marca como activo el enlace de la ruta actual", () => {
    renderNavbar("/destinos");

    expect(screen.getByRole("link", { name: "Destinos" })).toHaveClass(
      "active"
    );
    expect(screen.getByRole("link", { name: "Inicio" })).not.toHaveClass(
      "active"
    );
  });
});