import { render, screen } from "@testing-library/react";
import ResumenViaje from "./ResumenViaje";
import { destinosMock, vuelosMock, hotelesMock } from "../mocks/handlers";

const destino = destinosMock[0]; // Cancún
const vuelo = vuelosMock[0]; // LATAM, 10 noches, $780.000
const hotel = hotelesMock[0]; // Hotel Playa Azul, $135.000 por noche

const clp = (numero) => numero.toLocaleString("es-CL");
const contiene = (texto) => (contenido) => contenido.includes(texto);

describe("ResumenViaje", () => {
  test("sin selección muestra los mensajes iniciales y total en cero", () => {
    render(<ResumenViaje destino={destino} vuelo={null} hotel={null} />);

    expect(
      screen.getByRole("heading", { name: "Resumen de tu viaje a Cancún" })
    ).toBeInTheDocument();
    expect(screen.getByText("Aún no seleccionas un vuelo.")).toBeInTheDocument();
    expect(screen.getByText("Aún no seleccionas un hotel.")).toBeInTheDocument();
    expect(screen.getByText("Total estimado: $0")).toBeInTheDocument();
  });

  test("solo con vuelo muestra las noches y el total del vuelo", () => {
    render(<ResumenViaje destino={destino} vuelo={vuelo} hotel={null} />);

    expect(
      screen.getByText(contiene("LATAM: 2027-01-15 al 2027-01-25"))
    ).toBeInTheDocument();
    expect(screen.getByText(contiene("(10 noches)"))).toBeInTheDocument();
    expect(screen.getByText("Aún no seleccionas un hotel.")).toBeInTheDocument();
    expect(
      screen.getByText(`Total estimado: $${clp(780000)}`)
    ).toBeInTheDocument();
  });

  test("solo con hotel muestra el precio por noche y el total en cero", () => {
    render(<ResumenViaje destino={destino} vuelo={null} hotel={hotel} />);

    expect(
      screen.getByText(contiene(`Hotel Playa Azul: $${clp(135000)} por noche`))
    ).toBeInTheDocument();
    expect(screen.getByText("Aún no seleccionas un vuelo.")).toBeInTheDocument();
    expect(screen.getByText("Total estimado: $0")).toBeInTheDocument();
  });

  test("con vuelo y hotel calcula noches × precio y el total", () => {
    render(<ResumenViaje destino={destino} vuelo={vuelo} hotel={hotel} />);

    expect(
      screen.getByText(
        contiene(`10 noches × $${clp(135000)} = $${clp(1350000)}`)
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(`Total estimado: $${clp(780000 + 135000 * 10)}`)
    ).toBeInTheDocument();
  });
});