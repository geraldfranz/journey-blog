import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import HomePage from "../pages/HomePage";
import JourneyPage from "../pages/JourneyPage";
import OjtPage from "../pages/OjtPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="journey/:year" element={<JourneyPage />} />
        <Route path="ojt/:post" element={<OjtPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
