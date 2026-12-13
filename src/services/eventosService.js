import api from "./api";

const STORAGE_KEY = "uxyz_eventos_v1";

const eventosIniciales = [
  {
    id: 1,
    titulo: "Congreso de Ingeniería y Transformación Digital",
    tipo: "Conferencia",
    fecha: "2026-12-18",
    lugar: "Auditorio Central",
    cupo: 120
  },
  {
    id: 2,
    titulo: "Taller Práctico de React y APIs REST",
    tipo: "Taller",
    fecha: "2026-12-20",
    lugar: "Laboratorio de Sistemas 2",
    cupo: 35
  }
];

function leerLocal() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(eventosIniciales));
    return [...eventosIniciales];
  }
  return JSON.parse(raw);
}

function guardarLocal(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

export async function obtenerEventos(busqueda = "") {
  try {
    const { data } = await api.get("/eventos", { params: { q: busqueda } });
    return data;
  } catch {
    const lista = leerLocal();
    if (!busqueda.trim()) return lista;
    const term = busqueda.toLowerCase();
    return lista.filter(
      (ev) =>
        ev.titulo.toLowerCase().includes(term) ||
        ev.tipo.toLowerCase().includes(term) ||
        ev.lugar.toLowerCase().includes(term)
    );
  }
}

export async function crearEvento(evento) {
  try {
    const { data } = await api.post("/eventos", evento);
    return data;
  } catch {
    const lista = leerLocal();
    const nuevo = { ...evento, id: Date.now(), cupo: Number(evento.cupo) || 20 };
    const actualizada = [...lista, nuevo];
    guardarLocal(actualizada);
    return nuevo;
  }
}

export async function actualizarEvento(id, cambios) {
  try {
    const { data } = await api.put(`/eventos/${id}`, cambios);
    return data;
  } catch {
    const lista = leerLocal();
    const actualizada = lista.map((ev) =>
      ev.id === id ? { ...ev, ...cambios, cupo: Number(cambios.cupo) ?? ev.cupo } : ev
    );
    guardarLocal(actualizada);
    return actualizada.find((ev) => ev.id === id);
  }
}

export async function eliminarEvento(id) {
  try {
    await api.delete(`/eventos/${id}`);
  } catch {
    const lista = leerLocal().filter((ev) => ev.id !== id);
    guardarLocal(lista);
  }
}