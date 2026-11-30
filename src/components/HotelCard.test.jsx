import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HotelCard from "./HotelCard";
import { hotelesMock } from "../mocks/handlers";

const hotelDisponible = hotelesMock[0]; // Hotel Playa Azul, 4 estrellas
const hotelAgotado = hotelesMock[1]; // Resort Caribe Real, agotado

describe("HotelCard", () => {
  test("muestra los datos del hotel disponible", () => {
    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={false}
        onSeleccionar={() => {}}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Hotel Playa Azul" })
    ).toBeInTheDocument();
    expect(screen.getByText("Disponible")).toBeInTheDocument();
    expect(screen.getByText("★★★★")).toBeInTheDocument();
    expect(screen.getByText("Desde: 2027-01-01")).toBeInTheDocument();
    expect(screen.getByText("Hasta: 2027-03-31")).toBeInTheDocument();
    expect(
      screen.getByText("Habitaciones disponibles: 6")
    ).toBeInTheDocument();
    expect(
      screen.getByText(`$${(135000).toLocaleString("es-CL")}`)
    ).toBeInTheDocument();
    expect(screen.getByText("por noche")).toBeInTheDocument();
  });

  test("llama a onSeleccionar con el hotel al hacer clic", async () => {
    const onSeleccionar = jest.fn();
    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={false}
        onSeleccionar={onSeleccionar}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Seleccionar" }));

    expect(onSeleccionar).toHaveBeenCalledTimes(1);
    expect(onSeleccionar).toHaveBeenCalledWith(hotelDisponible);
  });

  test("muestra el estado seleccionado", () => {
    const { container } = render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={true}
        onSeleccionar={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: "✓ Seleccionado" })
    ).toBeInTheDocument();
    expect(container.querySelector("article")).toHaveClass("seleccionado");
  });

  test("un hotel agotado muestra el badge y el botón deshabilitado", async () => {
    const onSeleccionar = jest.fn();
    render(
      <HotelCard
        hotel={hotelAgotado}
        seleccionado={false}
        onSeleccionar={onSeleccionar}
      />
    );

    expect(screen.getByText("Agotado")).toBeInTheDocument();
    const boton = screen.getByRole("button", { name: "Seleccionar" });
    expect(boton).toBeDisabled();

    await userEvent.click(boton);
    expect(onSeleccionar).not.toHaveBeenCalled();
  });
});