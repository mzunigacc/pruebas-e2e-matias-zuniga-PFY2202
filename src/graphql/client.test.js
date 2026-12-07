/** @jest-environment node */

import { HttpResponse } from "msw";
import { graphql } from "msw/graphql";
import { setupServer } from "msw/node";

import { apolloClient } from "./client";
import { GET_TRAVEL_OPTIONS } from "./queries";

const GRAPHQL_URL = "http://localhost:8765/graphql";

const graphqlApi = graphql.link(GRAPHQL_URL);

const travelData = {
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
};

const server = setupServer();

const variables = {
  destinationId: "paris",
  simulateError: false,
};

function consultarOpciones(overrides = {}) {
  return apolloClient.query({
    query: GET_TRAVEL_OPTIONS,
    variables: {
      ...variables,
      ...overrides,
    },
    fetchPolicy: "network-only",
  });
}

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(async () => {
  server.resetHandlers();
  await apolloClient.clearStore();
});

afterAll(() => {
  server.close();
});

describe("Integración GraphQL con Apollo Client y MSW", () => {
  test("obtiene vuelos y hoteles de un destino", async () => {
    server.use(
      graphqlApi.query("GetTravelOptions", ({ variables }) => {
        expect(variables.destinationId).toBe("paris");
        expect(variables.simulateError).toBe(false);

        return HttpResponse.json({
          data: {
            travelOptions: travelData,
          },
        });
      }),
    );

    const result = await consultarOpciones();

    expect(result.data.travelOptions.id).toBe("paris");

    expect(result.data.travelOptions.flights).toHaveLength(1);

    expect(result.data.travelOptions.flights[0].airline).toBe(
      "Aerolínea de prueba",
    );

    expect(result.data.travelOptions.hotels).toHaveLength(1);

    expect(result.data.travelOptions.hotels[0].name).toBe(
      "Hotel de prueba",
    );
  });

  test("consulta las opciones del destino seleccionado", async () => {
    server.use(
      graphqlApi.query("GetTravelOptions", ({ variables }) => {
        return HttpResponse.json({
          data: {
            travelOptions: {
              ...travelData,
              id: variables.destinationId,
            },
          },
        });
      }),
    );

    const result = await consultarOpciones({
      destinationId: "tokio",
    });

    expect(result.data.travelOptions.id).toBe("tokio");
  });

  test("permite recibir listas vacías de vuelos y hoteles", async () => {
    server.use(
      graphqlApi.query("GetTravelOptions", () => {
        return HttpResponse.json({
          data: {
            travelOptions: {
              id: "paris",
              flights: [],
              hotels: [],
            },
          },
        });
      }),
    );

    const result = await consultarOpciones();

    expect(result.data.travelOptions.flights).toEqual([]);
    expect(result.data.travelOptions.hotels).toEqual([]);
  });

  test("propaga los errores GraphQL al cliente Apollo", async () => {
    server.use(
      graphqlApi.query("GetTravelOptions", ({ variables }) => {
        expect(variables.simulateError).toBe(true);

        return HttpResponse.json({
          errors: [
            {
              message: "Error simulado GraphQL",
            },
          ],
        });
      }),
    );

    await expect(
      consultarOpciones({ simulateError: true }),
    ).rejects.toThrow("Error simulado GraphQL");
  });

  test("informa cuando el servidor GraphQL falla", async () => {
    server.use(
      graphqlApi.query("GetTravelOptions", () => {
        return HttpResponse.json(
          {
            errors: [
              {
                message: "Servicio GraphQL no disponible",
              },
            ],
          },
          { status: 503 },
        );
      }),
    );

    await expect(
      consultarOpciones(),
    ).rejects.toThrow();
  });
});
