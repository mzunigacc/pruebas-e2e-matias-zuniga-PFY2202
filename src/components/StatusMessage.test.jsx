import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import StatusMessage from "./StatusMessage";

describe("StatusMessage", () => {
  test("muestra un mensaje de carga", () => {
    render(
      <StatusMessage
        type="loading"
        title="Cargando destinos..."
        message="Consultando la API."
      />,
    );

    expect(
      screen.getByText("Cargando destinos..."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("status"),
    ).toBeInTheDocument();
  });

  test("muestra los errores con rol de alerta", () => {
    render(
      <StatusMessage
        type="error"
        title="Error de servidor"
        message="No fue posible completar la solicitud."
      />,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();

    expect(
      screen.getByText("No fue posible completar la solicitud."),
    ).toBeInTheDocument();
  });

  test("permite ejecutar una acción de reintento", async () => {
    const user = userEvent.setup();
    const retry = jest.fn();

    render(
      <StatusMessage
        type="error"
        title="Error"
        action={
          <button type="button" onClick={retry}>
            Reintentar
          </button>
        }
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Reintentar" }),
    );

    expect(retry).toHaveBeenCalledTimes(1);
  });

  test("muestra un mensaje cuando no hay resultados", () => {
    render(
      <StatusMessage
        type="empty"
        title="Sin resultados"
      />,
    );

    expect(screen.getByText("Sin resultados")).toBeInTheDocument();
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
