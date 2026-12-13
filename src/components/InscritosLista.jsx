export default function InscritosLista({ inscritos }) {
  if (!inscritos.length) {
    return (
      <div className="alert alert-light border text-muted">
        Aún no hay participantes inscritos para este filtro.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle bg-white shadow-sm">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Participante</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Fecha inscripción</th>
          </tr>
        </thead>
        <tbody>
          {inscritos.map((item, idx) => (
            <tr key={item.id}>
              <td>{idx + 1}</td>
              <td>{item.nombre}</td>
              <td>{item.correo}</td>
              <td>
                <span className="badge bg-secondary">{item.rol}</span>
              </td>
              <td>{item.fechaInscripcion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}