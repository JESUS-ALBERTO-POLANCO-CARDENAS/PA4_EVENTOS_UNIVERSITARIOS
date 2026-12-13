import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import InscritosLista from "../components/InscritosLista";
import { obtenerEventos } from "../services/eventosService";
import { consultarInscritosPorEvento } from "../services/participantesService";

export default function DetalleEventoPage() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [inscritos, setInscritos] = useState([]);

  useEffect(() => {
    async function cargarDetalle() {
      const todos = await obtenerEventos("");
      setEvento(todos.find((e) => String(e.id) === String(id)) || null);
      const lista = await consultarInscritosPorEvento(id);
      setInscritos(lista);
    }
    cargarDetalle();
  }, [id]);

  return (
    <div>
      <Link to="/" className="btn btn-sm btn-outline-secondary mb-3">
        ← Volver a eventos
      </Link>
      {evento ? (
        <div className="card card-body shadow-sm mb-4">
          <h3>{evento.titulo}</h3>
          <p className="mb-1">
            <strong>Tipo:</strong> {evento.tipo} · <strong>Fecha:</strong> {evento.fecha}
          </p>
          <p className="mb-0">
            <strong>Lugar:</strong> {evento.lugar} · <strong>Cupo:</strong> {evento.cupo}
          </p>
        </div>
      ) : (
        <div className="alert alert-warning">Evento no encontrado.</div>
      )}
      <h5>Inscritos en este evento ({inscritos.length})</h5>
      <InscritosLista inscritos={inscritos} />
    </div>
  );
}