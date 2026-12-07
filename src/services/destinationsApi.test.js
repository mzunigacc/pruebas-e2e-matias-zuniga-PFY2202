/** @jest-environment node */

import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw/http";

import {
  getDestinations,
  getDestinationById,
} from "./destinationsApi";

const API_URL = "http://localhost:8765/api/destinations";

const destinations = [
  {
    id: "paris",
    name: "París",
    country: "Francia",
    activities: ["Visitar la Torre Eiffel"],
  },
  {
    id: "tokio",
    name: "Tokio",
    country: "Japón",
    activities: ["Explorar Shibuya"],
  },
];

const server = setupServer(
  http.get(API_URL, () => {
    return HttpResponse.json(destinations);
  }),

  http.get(`${API_URL}/:destinationId`, ({ params }) => {
    const destination = destinations.find(
      (item) => item.id === params.destinationId,
    );

    if (!destination) {
      return HttpResponse.json(
        { message: "El destino solicitado no existe." },
        { status: 404 },
      );
    }

    return HttpResponse.json(destination);
  }),
);

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe("API REST de destinos con MSW", () => {
  test("obtiene el catálogo de destinos", async () => {
    const result = await getDestinations();

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("París");
    expect(result[1].country).toBe("Japón");
  });

  test("obtiene el detalle del destino seleccionado", async () => {
    const result = await getDestinationById("paris");

    expect(result.id).toBe("paris");
    expect(result.country).toBe("Francia");
    expect(result.activities).toContain(
      "Visitar la Torre Eiffel",
    );
  });

  test("informa un error HTTP 404", async () => {
    await expect(
      getDestinationById("inexistente"),
    ).rejects.toThrow("El destino solicitado no existe.");
  });

  test("informa un error HTTP 500", async () => {
    server.use(
      http.get(API_URL, () => {
        return HttpResponse.json(
          { message: "Error temporal del servidor." },
          { status: 500 },
        );
      }),
    );

    await expect(
      getDestinations(),
    ).rejects.toThrow("Error temporal del servidor.");
  });

  test("permite simular un error mediante el parámetro HTTP", async () => {
    server.use(
      http.get(API_URL, ({ request }) => {
        const url = new URL(request.url);

        if (url.searchParams.get("error") === "true") {
          return HttpResponse.json(
            { message: "Error simulado." },
            { status: 500 },
          );
        }

        return HttpResponse.json(destinations);
      }),
    );

    await expect(
      getDestinations({ simulateError: true }),
    ).rejects.toThrow("Error simulado.");
  });

  test("utiliza un mensaje general si la respuesta de error no es JSON", async () => {
    server.use(
      http.get(API_URL, () => {
        return new HttpResponse(
          "Error inesperado",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain",
            },
          },
        );
      }),
    );

    await expect(
      getDestinations(),
    ).rejects.toThrow(
      "No fue posible completar la solicitud.",
    );
  });
});
