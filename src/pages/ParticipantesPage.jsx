import { useEffect, useState } from "react";
import InscritosLista from "../components/InscritosLista";
import ParticipanteForm from "../components/ParticipanteForm";
import { obtenerEventos } from "../services/eventosService";
import {
  consultarInscritosPorEvento,
  inscribirParticipante,
  listarParticipantes,
  registrarParticipante
} from "../services/participantesService";

export default function ParticipantesPage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscritos, setInscritos] = useState([]);
  const [eventoSel, setEventoSel] = useState("");
  const [participanteSel, setParticipanteSel] = useState("");
  const [mensaje, setMensaje] = useState("");

  const recargarTodo = async (filtroEvento = eventoSel) => {
    const [evs, parts, ins] = await Promise.all([
      obtenerEventos(""),
      listarParticipantes(),
      consultarInscritosPorEvento(filtroEvento || null)
    ]);
    setEventos(evs);
    setParticipantes(parts);
    setInscritos(ins);
  };

  useEffect(() => {
    recargarTodo("");
  }, []);

  const handleRegistrar = async (datos) => {
    await registrarParticipante(datos);
    setMensaje("Participante registrado correctamente.");
    await recargarTodo();
  };

  const handleInscribir = async (e) => {
    e.preventDefault();
    if (!eventoSel || !participanteSel) return;
    try {
      await inscribirParticipante(eventoSel, participanteSel);
      setMensaje("Inscripción realizada con éxito.");
      await recargarTodo(eventoSel);
    } catch (err) {
      setMensaje(err.message);
    }
  };

  const handleCambiarEventoFiltro = async (id) => {
    setEventoSel(id);
    const ins = await consultarInscritosPorEvento(id || null);
    setInscritos(ins);
  };

  return (
    <div>
      <h2 className="mb-3">Gestión de Participantes e Inscripciones</h2>
      {mensaje && <div className="alert alert-info py-2">{mensaje}</div>}

      <ParticipanteForm onRegistrar={handleRegistrar} />

      <form className="card card-body shadow-sm mb-4" onSubmit={handleInscribir}>
        <h5 className="mb-3">Inscribir Participante en Evento</h5>
        <div className="row g-2 align-items-end">
          <div className="col-md-5">
            <label className="form-label">Evento</label>
            <select
              className="form-select"
              value={eventoSel}
              onChange={(e) => handleCambiarEventoFiltro(e.target.value)}
              required
            >
              <option value="">Seleccione un evento...</option>
              {eventos.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titulo} ({ev.fecha})
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-5">
            <label className="form-label">Participante</label>
            <select
              className="form-select"
              value={participanteSel}
              onChange={(e) => setParticipanteSel(e.target.value)}
              required
            >
              <option value="">Seleccione un participante...</option>
              {participantes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.codigo} - {p.nombres} {p.apellidos}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">
              Inscribir
            </button>
          </div>
        </div>
      </form>

      <h5 className="mb-2">Participantes Inscritos</h5>
      <InscritosLista inscritos={inscritos} />
    </div>
  );
}