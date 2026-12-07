import { render, screen } from "@testing-library/react";

import Header from "./Header";

jest.mock("react-router", () => ({
  NavLink: ({ to, children, className }) => (
    <a
      href={to}
      className={
        typeof className === "function"
          ? className({ isActive: to === "/" })
          : className
      }
    >
      {children}
    </a>
  ),
}));

describe("Header", () => {
  test("muestra el nombre de la agencia", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Rutas del Mundo" }),
    ).toHaveAttribute("href", "/");
  });

  test("muestra los enlaces de navegación", () => {
    render(<Header />);

    expect(
      screen.getByRole("navigation", {
        name: "Navegación principal",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Inicio" }),
    ).toHaveAttribute("href", "/");

    expect(
      screen.getByRole("link", { name: "Destinos" }),
    ).toHaveAttribute("href", "/destinos");
  });

  test("distingue enlaces activos e inactivos", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Inicio" }).className,
    ).toContain("bg-sky-100");

    expect(
      screen.getByRole("link", { name: "Destinos" }).className,
    ).toContain("hover:bg-slate-100");
  });
});
