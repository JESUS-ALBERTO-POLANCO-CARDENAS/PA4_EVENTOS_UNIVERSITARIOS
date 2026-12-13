import { useEffect, useState } from "react";
import BuscadorEventos from "../components/BuscadorEventos";
import EventoCard from "../components/EventoCard";
import EventoFormModal from "../components/EventoFormModal";
import {
  actualizarEvento,
  crearEvento,
  eliminarEvento,
  obtenerEventos
} from "../services/eventosService";

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [eventoEditando, setEventoEditando] = useState(null);

  const cargar = async (texto = busqueda) => {
    const data = await obtenerEventos(texto);
    setEventos(data);
  };

  useEffect(() => {
    cargar("");
  }, []);

  const handleBuscar = async (texto) => {
    setBusqueda(texto);
    await cargar(texto);
  };

  const handleGuardar = async (datos) => {
    if (eventoEditando) {
      await actualizarEvento(eventoEditando.id, datos);
      setEventoEditando(null);
    } else {
      await crearEvento(datos);
    }
    await cargar();
  };

  const handleEliminar = async (id) => {
    await eliminarEvento(id);
    await cargar();
  };

  const eventosFiltrados = filtroTipo
    ? eventos.filter((e) => e.tipo === filtroTipo)
    : eventos;

  return (
    <div>
      <h2 className="mb-3">Gestión de Eventos Académicos</h2>
      <EventoFormModal
        eventoEditando={eventoEditando}
        onGuardar={handleGuardar}
        onCancelar={() => setEventoEditando(null)}
      />
      <BuscadorEventos
        busqueda={busqueda}
        onBuscar={handleBuscar}
        filtroTipo={filtroTipo}
        onFiltrarTipo={setFiltroTipo}
      />
      <div className="row g-3">
        {eventosFiltrados.map((evento) => (
          <div className="col-md-4" key={evento.id}>
            <EventoCard
              evento={evento}
              onEditar={setEventoEditando}
              onEliminar={handleEliminar}
            />
          </div>
        ))}
        {!eventosFiltrados.length && (
          <div className="col-12">
            <div className="alert alert-warning">
              No se encontraron eventos con ese criterio.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}