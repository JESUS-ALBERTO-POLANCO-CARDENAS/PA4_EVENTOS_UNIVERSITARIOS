import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ParticipantesPage from "../pages/ParticipantesPage";

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(() => Promise.reject(new Error("Offline mock"))),
    post: jest.fn(() => Promise.reject(new Error("Offline mock")))
  }
}));

describe("ParticipantesPage - Registro e Inscripciones", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("registra un participante, lo inscribe en un evento y lo muestra en inscritos", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ParticipantesPage />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText(/Código/i), "EST2026");
    await user.type(screen.getByPlaceholderText(/Nombres/i), "Carlos");
    await user.type(screen.getByPlaceholderText(/Apellidos/i), "Mendoza");
    await user.type(screen.getByPlaceholderText(/Correo/i), "carlos@uxyz.edu.pe");

    await user.click(screen.getByRole("button", { name: /Guardar participante/i }));

    expect(
      await screen.findByText(/Participante registrado correctamente/i)
    ).toBeInTheDocument();

    const selects = screen.getAllByRole("combobox");
    await user.selectOptions(selects[1], "1");
    const opcionParticipante = screen.getByRole("option", {
      name: /EST2026 - Carlos Mendoza/i
    });
    await user.selectOptions(selects[2], opcionParticipante.value);

    await user.click(screen.getByRole("button", { name: /^Inscribir$/i }));

    expect(
      await screen.findByText(/Inscripción realizada con éxito/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: /Carlos Mendoza/i })).toBeInTheDocument();
  });
});