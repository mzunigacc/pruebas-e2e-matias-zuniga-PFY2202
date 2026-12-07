import { render, screen, fireEvent } from "@testing-library/react";
import { useQuery } from "@apollo/client/react";

import TravelOptions from "./TravelOptions";
import { GET_TRAVEL_OPTIONS } from "../graphql/queries";

jest.mock("@apollo/client/react", () => ({
  useQuery: jest.fn(),
}));

describe("TravelOptions", () => {
  test("muestra vuelos y hoteles y permite actualizar las opciones", () => {
    const refetch = jest.fn();

    useQuery.mockReturnValue({
      data: {
        travelOptions: {
          id: "paris",
          flights: [
            {
              id: "vuelo-1",
              airline: "Aerolínea de prueba",
              origin: "Santiago",
              destination: "París",
              departureDate: "2026-12-15",
              price: 850000,
              available: true,
            },
          ],
          hotels: [
            {
              id: "hotel-1",
              name: "Hotel de prueba",
              location: "París",
              pricePerNight: 120000,
              checkIn: "2026-12-15",
              checkOut: "2026-12-20",
              available: true,
            },
          ],
        },
      },
      loading: false,
      error: undefined,
      refetch,
    });

    render(<TravelOptions destinationId="paris" />);

    expect(
      screen.getByRole("heading", {
        name: "Opciones para tu viaje",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("region", {
        name: "Vuelos disponibles",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("region", {
        name: "Hoteles disponibles",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Aerolínea de prueba"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Hotel de prueba"),
    ).toBeInTheDocument();

    expect(useQuery).toHaveBeenCalledWith(
      GET_TRAVEL_OPTIONS,
      expect.objectContaining({
        variables: {
          destinationId: "paris",
          simulateError: false,
        },
      }),
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Actualizar opciones",
      }),
    );

    expect(refetch).toHaveBeenCalledTimes(1);

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: "Simular error GraphQL",
      }),
    );

    expect(useQuery).toHaveBeenLastCalledWith(
      GET_TRAVEL_OPTIONS,
      expect.objectContaining({
        variables: {
          destinationId: "paris",
          simulateError: true,
        },
      }),
    );
  });
});
