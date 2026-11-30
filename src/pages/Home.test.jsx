import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

describe("Home", () => {
  test("muestra el título, la descripción y el enlace a destinos", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Planifica tu próximo viaje" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Explora destinos increíbles/)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver destinos" })).toHaveAttribute(
      "href",
      "/destinos"
    );
  });
});