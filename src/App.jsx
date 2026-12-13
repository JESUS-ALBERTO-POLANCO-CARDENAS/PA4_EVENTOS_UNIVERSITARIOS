import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import DetalleEventoPage from "./pages/DetalleEventoPage";
import EventosPage from "./pages/EventosPage";
import ParticipantesPage from "./pages/ParticipantesPage";

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<EventosPage />} />
          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="/eventos/:id" element={<DetalleEventoPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}