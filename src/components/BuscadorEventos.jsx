export default function BuscadorEventos({
  busqueda,
  onBuscar,
  filtroTipo,
  onFiltrarTipo
}) {
  return (
    <div className="row g-2 mb-4">
      <div className="col-md-8">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por título, lugar o palabra clave..."
          value={busqueda}
          onChange={(e) => onBuscar(e.target.value)}
          aria-label="Buscar eventos"
        />
      </div>
      <div className="col-md-4">
        <select
          className="form-select"
          value={filtroTipo}
          onChange={(e) => onFiltrarTipo(e.target.value)}
          aria-label="Filtrar por tipo de evento"
        >
          <option value="">Todos los tipos</option>
          <option value="Conferencia">Conferencia</option>
          <option value="Taller">Taller</option>
          <option value="Seminario">Seminario</option>
        </select>
      </div>
    </div>
  );
}