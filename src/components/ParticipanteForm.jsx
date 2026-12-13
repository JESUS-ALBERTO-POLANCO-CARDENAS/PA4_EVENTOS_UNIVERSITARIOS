import { useState } from "react";

export default function ParticipanteForm({ onRegistrar }) {
  const [form, setForm] = useState({
    codigo: "",
    nombres: "",
    apellidos: "",
    correo: "",
    rol: "Estudiante"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.codigo.trim() || !form.nombres.trim() || !form.correo.trim()) return;
    onRegistrar(form);
    setForm({ codigo: "", nombres: "", apellidos: "", correo: "", rol: "Estudiante" });
  };

  return (
    <form className="card card-body shadow-sm mb-4" onSubmit={handleSubmit}>
      <h5 className="mb-3">Registrar Participante</h5>
      <div className="row g-2">
        <div className="col-md-2">
          <input
            type="text"
            className="form-control"
            placeholder="Código"
            value={form.codigo}
            onChange={(e) => setForm({ ...form, codigo: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Nombres"
            value={form.nombres}
            onChange={(e) => setForm({ ...form, nombres: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Apellidos"
            value={form.apellidos}
            onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="email"
            className="form-control"
            placeholder="Correo"
            value={form.correo}
            onChange={(e) => setForm({ ...form, correo: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={form.rol}
            onChange={(e) => setForm({ ...form, rol: e.target.value })}
          >
            <option value="Estudiante">Estudiante</option>
            <option value="Docente">Docente</option>
          </select>
        </div>
      </div>
      <div className="mt-3 text-end">
        <button type="submit" className="btn btn-primary">
          Guardar participante
        </button>
      </div>
    </form>
  );
}