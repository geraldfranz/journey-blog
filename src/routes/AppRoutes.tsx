import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import JourneyPage from "../pages/JourneyPage";
import OjtPage from "../pages/OjtPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<AboutPage />} />
        <Route path="about" element={<Navigate to="/" replace />} />
        <Route path="journey/:year" element={<JourneyPage />} />
        <Route path="ojt/:post" element={<OjtPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
