import { useEffect, useState } from "react";

const estadoInicial = {
  titulo: "",
  tipo: "Conferencia",
  fecha: "",
  lugar: "",
  cupo: 30
};

export default function EventoFormModal({ eventoEditando, onGuardar, onCancelar }) {
  const [form, setForm] = useState(estadoInicial);

  useEffect(() => {
    if (eventoEditando) {
      setForm({
        titulo: eventoEditando.titulo,
        tipo: eventoEditando.tipo,
        fecha: eventoEditando.fecha,
        lugar: eventoEditando.lugar,
        cupo: eventoEditando.cupo
      });
    } else {
      setForm(estadoInicial);
    }
  }, [eventoEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.fecha || !form.lugar.trim()) return;
    onGuardar(form);
    if (!eventoEditando) setForm(estadoInicial);
  };

  return (
    <div className="card shadow-sm mb-4 border-primary">
      <div className="card-header bg-primary text-white fw-semibold">
        {eventoEditando ? "Actualizar Evento Académico" : "Registrar Nuevo Evento"}
      </div>
      <form className="card-body row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Título del evento</label>
          <input
            type="text"
            className="form-control"
            value={form.titulo}
            onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Tipo</label>
          <select
            className="form-select"
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value })}
          >
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-control"
            value={form.fecha}
            onChange={(e) => setForm({ ...form, fecha: e.target.value })}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Lugar / Auditorio</label>
          <input
            type="text"
            className="form-control"
            value={form.lugar}
            onChange={(e) => setForm({ ...form, lugar: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Cupo</label>
          <input
            type="number"
            min="1"
            className="form-control"
            value={form.cupo}
            onChange={(e) => setForm({ ...form, cupo: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3 d-flex align-items-end gap-2">
          <button type="submit" className="btn btn-success w-100">
            {eventoEditando ? "Guardar cambios" : "Registrar"}
          </button>
          {eventoEditando && (
            <button type="button" className="btn btn-secondary" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}