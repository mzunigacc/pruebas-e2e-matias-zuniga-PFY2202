import { render, screen } from "@testing-library/react";

import PageHeader from "./PageHeader";

describe("PageHeader", () => {
  test("renderiza el título principal", () => {
    render(<PageHeader title="Destinos disponibles" />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Destinos disponibles",
      }),
    ).toBeInTheDocument();
  });

  test("muestra los textos opcionales cuando existen", () => {
    render(
      <PageHeader
        eyebrow="Explora el mundo"
        title="Destinos disponibles"
        description="Selecciona tu próximo viaje."
      />,
    );

    expect(
      screen.getByText("Explora el mundo"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Selecciona tu próximo viaje."),
    ).toBeInTheDocument();
  });

  test("omite los textos opcionales cuando no existen", () => {
    const { container } = render(
      <PageHeader title="Título de prueba" />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Título de prueba",
      }),
    ).toBeInTheDocument();

    expect(container.querySelectorAll("p")).toHaveLength(0);
  });
});
