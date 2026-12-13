import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EventosPage from "../pages/EventosPage";

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(() => Promise.reject(new Error("Offline mock"))),
    post: jest.fn(() => Promise.reject(new Error("Offline mock"))),
    put: jest.fn(() => Promise.reject(new Error("Offline mock"))),
    delete: jest.fn(() => Promise.reject(new Error("Offline mock")))
  }
}));

describe("EventosPage - Gestión de Eventos", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renderiza eventos iniciales y permite buscar por texto", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/Congreso de Ingeniería y Transformación Digital/i)
    ).toBeInTheDocument();

    const inputBusqueda = screen.getByLabelText(/Buscar eventos/i);
    await user.type(inputBusqueda, "Taller");

    await waitFor(() => {
      expect(screen.getByText(/Taller Práctico de React y APIs REST/i)).toBeInTheDocument();
      expect(
        screen.queryByText(/Congreso de Ingeniería y Transformación Digital/i)
      ).not.toBeInTheDocument();
    });
  });

  test("permite registrar un nuevo evento académico", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    await screen.findByText(/Gestión de Eventos Académicos/i);

    const inputsTexto = container.querySelectorAll('input[type="text"]');
    const inputFecha = container.querySelector('input[type="date"]');

    await user.type(inputsTexto[0], "Seminario de Ciberseguridad");
    await user.type(inputFecha, "2026-12-22");
    await user.type(inputsTexto[1], "Aula Magna");

    await user.click(screen.getByRole("button", { name: /^Registrar$/i }));

    expect(await screen.findByText(/Seminario de Ciberseguridad/i)).toBeInTheDocument();
  });
});