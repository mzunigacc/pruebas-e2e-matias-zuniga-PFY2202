import { render, screen } from "@testing-library/react";

import AvailabilityBadge from "./AvailabilityBadge";

describe("AvailabilityBadge", () => {
  test("muestra Disponible cuando existe disponibilidad", () => {
    render(<AvailabilityBadge available={true} />);

    expect(
      screen.getByText("Disponible"),
    ).toBeInTheDocument();
  });

  test("muestra Sin disponibilidad cuando no existen cupos", () => {
    render(<AvailabilityBadge available={false} />);

    expect(
      screen.getByText("Sin disponibilidad"),
    ).toBeInTheDocument();
  });

  test("distingue visualmente ambos estados", () => {
    const { rerender } = render(
      <AvailabilityBadge available={true} />,
    );

    const availableClass =
      screen.getByText("Disponible").className;

    rerender(
      <AvailabilityBadge available={false} />,
    );

    const unavailableClass =
      screen.getByText("Sin disponibilidad").className;

    expect(availableClass).not.toBe(unavailableClass);
  });
});
