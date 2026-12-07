import { act, renderHook, waitFor } from "@testing-library/react";

import { useFetch } from "./useFetch";

describe("useFetch", () => {
  test("comienza en estado de carga", () => {
    const request = jest.fn(
      () => new Promise(() => {}),
    );

    const { result, unmount } = renderHook(() =>
      useFetch(request, []),
    );

    expect(result.current.status).toBe("loading");
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();

    unmount();
  });

  test("guarda los datos de una respuesta exitosa", async () => {
    const destinations = [
      { id: "paris", name: "París" },
      { id: "tokio", name: "Tokio" },
    ];

    const request = jest.fn().mockResolvedValue(destinations);

    const { result } = renderHook(() =>
      useFetch(request, []),
    );

    await waitFor(() => {
      expect(result.current.status).toBe("success");
    });

    expect(result.current.data).toEqual(destinations);
    expect(result.current.error).toBeNull();
    expect(request).toHaveBeenCalledTimes(1);
  });

  test("muestra el mensaje cuando la solicitud falla", async () => {
    const request = jest.fn().mockRejectedValue(
      new Error("Error del servidor"),
    );

    const { result } = renderHook(() =>
      useFetch(request, []),
    );

    await waitFor(() => {
      expect(result.current.status).toBe("error");
    });

    expect(result.current.error).toBe("Error del servidor");
    expect(result.current.data).toBeNull();
  });

  test("permite reintentar una solicitud fallida", async () => {
    const request = jest.fn()
      .mockRejectedValueOnce(new Error("Error temporal"))
      .mockResolvedValueOnce([{ id: "roma", name: "Roma" }]);

    const { result } = renderHook(() =>
      useFetch(request, []),
    );

    await waitFor(() => {
      expect(result.current.status).toBe("error");
    });

    act(() => {
      result.current.retry();
    });

    await waitFor(() => {
      expect(result.current.status).toBe("success");
    });

    expect(result.current.data).toEqual([
      { id: "roma", name: "Roma" },
    ]);

    expect(request).toHaveBeenCalledTimes(2);
  });

  test("vuelve a consultar al cambiar el parámetro", async () => {
    const request = jest.fn(
      (id) => Promise.resolve({ id }),
    );

    const { result, rerender } = renderHook(
      ({ destinationId }) =>
        useFetch(
          () => request(destinationId),
          [destinationId],
        ),
      {
        initialProps: {
          destinationId: "paris",
        },
      },
    );

    await waitFor(() => {
      expect(result.current.data).toEqual({ id: "paris" });
    });

    rerender({ destinationId: "tokio" });

    await waitFor(() => {
      expect(result.current.data).toEqual({ id: "tokio" });
    });

    expect(request).toHaveBeenCalledTimes(2);
  });

  test("cancela la solicitud cuando se desmonta", () => {
    let receivedSignal;

    const request = jest.fn((signal) => {
      receivedSignal = signal;

      return new Promise(() => {});
    });

    const { unmount } = renderHook(() =>
      useFetch(request, []),
    );

    expect(receivedSignal.aborted).toBe(false);

    unmount();

    expect(receivedSignal.aborted).toBe(true);
  });
});
