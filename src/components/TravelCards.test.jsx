import { render, screen } from "@testing-library/react";

import FlightCard from "./FlightCard";
import HotelCard from "./HotelCard";

const flight = {
  id: "flight-test",
  airline: "Air France",
  origin: "Santiago",
  destination: "París",
  departureDate: "2027-01-15",
  price: 890000,
  available: true,
};

const hotel = {
  id: "hotel-test",
  name: "Hotel Lumière",
  location: "Centro de París",
  pricePerNight: 125000,
  checkIn: "2027-01-16",
  checkOut: "2027-01-21",
  available: false,
};

describe("FlightCard", () => {
  test("muestra aerolínea, ruta y fecha de salida", () => {
    render(<FlightCard flight={flight} />);

    expect(screen.getByText("Air France")).toBeInTheDocument();
    expect(screen.getByText("Santiago → París")).toBeInTheDocument();
    expect(screen.getByText(/15 de enero de 2027/i)).toBeInTheDocument();
  });

  test("muestra precio y disponibilidad", () => {
    render(<FlightCard flight={flight} />);

    expect(screen.getByText(/\$890\.000/)).toBeInTheDocument();
    expect(screen.getByText("Disponible")).toBeInTheDocument();
  });
});

describe("HotelCard", () => {
  test("muestra nombre, ubicación y fechas de estadía", () => {
    render(<HotelCard hotel={hotel} />);

    expect(screen.getByText("Hotel Lumière")).toBeInTheDocument();
    expect(screen.getByText("Centro de París")).toBeInTheDocument();

    expect(screen.getByText(/16 de enero de 2027/i)).toBeInTheDocument();
    expect(screen.getByText(/21 de enero de 2027/i)).toBeInTheDocument();
  });

  test("muestra precio por noche y falta de disponibilidad", () => {
    render(<HotelCard hotel={hotel} />);

    expect(screen.getByText(/\$125\.000/)).toBeInTheDocument();
    expect(
      screen.getByText("Sin disponibilidad"),
    ).toBeInTheDocument();
  });
});
