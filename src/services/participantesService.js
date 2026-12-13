import api from "./api";

const PARTICIPANTES_KEY = "uxyz_participantes_v1";
const INSCRIPCIONES_KEY = "uxyz_inscripciones_v1";

function leer(key, defecto = []) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(defecto));
    return [...defecto];
  }
  return JSON.parse(raw);
}

function escribir(key, valor) {
  localStorage.setItem(key, JSON.stringify(valor));
}

export async function listarParticipantes() {
  try {
    const { data } = await api.get("/participantes");
    return data;
  } catch {
    return leer(PARTICIPANTES_KEY, []);
  }
}

export async function registrarParticipante(participante) {
  try {
    const { data } = await api.post("/participantes", participante);
    return data;
  } catch {
    const lista = leer(PARTICIPANTES_KEY, []);
    const nuevo = { ...participante, id: Date.now() };
    escribir(PARTICIPANTES_KEY, [...lista, nuevo]);
    return nuevo;
  }
}

export async function inscribirParticipante(eventoId, participanteId) {
  try {
    const { data } = await api.post("/inscripciones", { eventoId, participanteId });
    return data;
  } catch {
    const lista = leer(INSCRIPCIONES_KEY, []);
    const yaInscrito = lista.some(
      (item) =>
        Number(item.eventoId) === Number(eventoId) &&
        Number(item.participanteId) === Number(participanteId)
    );
    if (yaInscrito) {
      throw new Error("El participante ya está inscrito en este evento.");
    }
    const registro = {
      id: Date.now(),
      eventoId: Number(eventoId),
      participanteId: Number(participanteId),
      fechaInscripcion: new Date().toISOString().slice(0, 10)
    };
    escribir(INSCRIPCIONES_KEY, [...lista, registro]);
    return registro;
  }
}

export async function consultarInscritosPorEvento(eventoId = null) {
  try {
    const { data } = await api.get("/inscripciones", {
      params: eventoId ? { eventoId } : {}
    });
    return data;
  } catch {
    const inscripciones = leer(INSCRIPCIONES_KEY, []);
    const participantes = leer(PARTICIPANTES_KEY, []);
    const filtradas = eventoId
      ? inscripciones.filter((i) => Number(i.eventoId) === Number(eventoId))
      : inscripciones;

    return filtradas.map((ins) => {
      const persona = participantes.find(
        (p) => Number(p.id) === Number(ins.participanteId)
      );
      return {
        ...ins,
        nombre: persona ? `${persona.nombres} ${persona.apellidos}` : "Participante",
        correo: persona ? persona.correo : "",
        rol: persona ? persona.rol : "Estudiante"
      };
    });
  }
}