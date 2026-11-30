import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import VueloCard from "./VueloCard";
import { vuelosMock } from "../mocks/handlers";

const vueloDisponible = vuelosMock[0]; // LATAM, disponible
const vueloAgotado = vuelosMock[1]; // Avianca, agotado

describe("VueloCard", () => {
  test("muestra los datos del vuelo disponible", () => {
    render(
      <VueloCard
        vuelo={vueloDisponible}
        seleccionado={false}
        onSeleccionar={() => {}}
      />
    );

    expect(screen.getByRole("heading", { name: "LATAM" })).toBeInTheDocument();
    expect(screen.getByText("Disponible")).toBeInTheDocument();
    expect(screen.getByText("Origen: Santiago (SCL)")).toBeInTheDocument();
    expect(screen.getByText("Salida: 2027-01-15")).toBeInTheDocument();
    expect(screen.getByText("Regreso: 2027-01-25")).toBeInTheDocument();
    expect(screen.getByText("Asientos disponibles: 12")).toBeInTheDocument();
    expect(
      screen.getByText(`$${(780000).toLocaleString("es-CL")}`)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Seleccionar" })).toBeEnabled();
  });

  test("llama a onSeleccionar con el vuelo al hacer clic", async () => {
    const onSeleccionar = jest.fn();
    render(
      <VueloCard
        vuelo={vueloDisponible}
        seleccionado={false}
        onSeleccionar={onSeleccionar}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Seleccionar" }));

    expect(onSeleccionar).toHaveBeenCalledTimes(1);
    expect(onSeleccionar).toHaveBeenCalledWith(vueloDisponible);
  });

  test("muestra el estado seleccionado", () => {
    const { container } = render(
      <VueloCard
        vuelo={vueloDisponible}
        seleccionado={true}
        onSeleccionar={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: "✓ Seleccionado" })
    ).toBeInTheDocument();
    expect(container.querySelector("article")).toHaveClass("seleccionado");
  });

  test("un vuelo agotado muestra el badge y el botón deshabilitado", async () => {
    const onSeleccionar = jest.fn();
    render(
      <VueloCard
        vuelo={vueloAgotado}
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