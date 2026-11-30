import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import HomePage from "../pages/HomePage.jsx";
import AdminJobsPage from "../pages/AdminPage/AdminJobsPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import { ROUTES } from "./paths.js";

/**
 * Defines the application's public and administrative routes.
 */
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          {/* Admin panel: every route nested here requires a valid session */}
          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.ADMIN} element={<AdminJobsPage />} />
          </Route>
        </Route>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
