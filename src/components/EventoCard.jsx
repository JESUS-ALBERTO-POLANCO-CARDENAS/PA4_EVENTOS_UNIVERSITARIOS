import { Link } from "react-router-dom";

export default function EventoCard({ evento, onEditar, onEliminar }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge bg-info text-dark">{evento.tipo}</span>
          <small className="text-muted">{evento.fecha}</small>
        </div>
        <h5 className="card-title">{evento.titulo}</h5>
        <p className="card-text text-muted mb-1">
          <strong>Lugar:</strong> {evento.lugar}
        </p>
        <p className="card-text text-muted mb-3">
          <strong>Cupo máximo:</strong> {evento.cupo} asistentes
        </p>
        <div className="mt-auto d-flex gap-2 flex-wrap">
          <Link to={`/eventos/${evento.id}`} className="btn btn-sm btn-outline-primary">
            Ver inscritos
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-outline-warning"
            onClick={() => onEditar(evento)}
          >
            Editar
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => onEliminar(evento.id)}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}