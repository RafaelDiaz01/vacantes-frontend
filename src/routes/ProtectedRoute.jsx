import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { REDIRECT_REASON } from "./authRedirect";
import { ROUTES } from "./paths";
 
/**
 * Guards the admin routes nested inside it.
 *
 * Without a valid session it redirects to the login page, sending:
 * - from:   the page the user tried to open, to return there after login.
 * - reason: "expired" or "unauthenticated", to show the right message.
 *
 * It uses `replace` so the protected page is not kept in the browser history.
 */
function ProtectedRoute() {
  const { isAuthenticated, isSessionExpired } = useAuth();
  const location = useLocation();
 
  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={{
          from: `${location.pathname}${location.search}${location.hash}`,
          reason: isSessionExpired
            ? REDIRECT_REASON.EXPIRED
            : REDIRECT_REASON.UNAUTHENTICATED,
        }}
      />
    );
  }
 
  return <Outlet />;
}
 
export default ProtectedRoute;
 