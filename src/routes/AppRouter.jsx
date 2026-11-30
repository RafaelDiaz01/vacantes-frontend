import { BrowserRouter, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import HomePage from "../pages/HomePage.jsx";
import AdminJobsPage from "../pages/AdminPage/AdminJobsPage.jsx";

/**
 * Defines the application's public and administrative routes.
 */
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/jobs" element={<AdminJobsPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
