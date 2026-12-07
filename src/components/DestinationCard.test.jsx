import { render, screen } from "@testing-library/react";

import DestinationCard from "./DestinationCard";

// Simulamos Link para aislar DestinationCard de React Router.
jest.mock("react-router", () => ({
  Link: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

const destination = {
  id: "paris",
  name: "París",
  country: "Francia",
  region: "Europa",
  description: "Destino cultural y turístico.",
  activities: [
    "Visitar la Torre Eiffel",
    "Recorrer el Museo del Louvre",
  ],
};

describe("DestinationCard", () => {
  test("muestra la información del destino", () => {
    render(<DestinationCard destination={destination} />);

    expect(
      screen.getByRole("heading", { name: "París" }),
    ).toBeInTheDocument();

    expect(screen.getByText("Francia")).toBeInTheDocument();
    expect(screen.getByText("Europa")).toBeInTheDocument();

    expect(
      screen.getByText("Destino cultural y turístico."),
    ).toBeInTheDocument();
  });

  test("muestra las actividades populares", () => {
    render(<DestinationCard destination={destination} />);

    expect(
      screen.getByText("Visitar la Torre Eiffel"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Recorrer el Museo del Louvre"),
    ).toBeInTheDocument();
  });

  test("genera el enlace al detalle correcto", () => {
    render(<DestinationCard destination={destination} />);

    expect(
      screen.getByRole("link", { name: /ver vuelos y hoteles/i }),
    ).toHaveAttribute("href", "/destinos/paris");
  });
});
