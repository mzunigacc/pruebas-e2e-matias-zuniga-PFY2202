import { formatDate, formatPrice } from "./formatters";

describe("Funciones de formato", () => {
  test("formatea precios en pesos chilenos", () => {
    expect(formatPrice(890000)).toContain("890.000");
    expect(formatPrice(890000)).toContain("$");
  });

  test("formatea precios pequeños", () => {
    expect(formatPrice(1500)).toContain("1.500");
  });

  test("formatea fechas en español", () => {
    const result = formatDate("2027-01-15");

    expect(result).toContain("15");
    expect(result).toContain("enero");
    expect(result).toContain("2027");
  });
});
