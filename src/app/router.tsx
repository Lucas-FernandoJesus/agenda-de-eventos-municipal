import NotFoundPage from "../pages/NotFoundPage";
import { Navigate, Route, Routes } from "react-router";
import App from "../App";
import EventDetailsPage from "../pages/EventDetailsPage";
import PastEventsPage from "../pages/PastEventsPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/eventos" replace />} />
      <Route path="/eventos" element={<App />} />
      <Route path="/eventos/realizados" element={<PastEventsPage />} />
      <Route path="/eventos/:eventoId" element={<EventDetailsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;
