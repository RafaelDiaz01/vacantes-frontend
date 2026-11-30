import { ROUTES } from "./paths";
 
/**
 * Reasons why ProtectedRoute sends the user to the login page.
 */
export const REDIRECT_REASON = Object.freeze({
  EXPIRED: "expired",
  UNAUTHENTICATED: "unauthenticated",
});
 
/**
 * Message shown on the login page for each redirect reason.
 */
export const LOGIN_NOTICES = Object.freeze({
  [REDIRECT_REASON.EXPIRED]: {
    tone: "warning",
    message: "Tu sesión expiró, inicia sesión de nuevo.",
  },
  [REDIRECT_REASON.UNAUTHENTICATED]: {
    tone: "info",
    message: "Inicia sesión para acceder al panel de administración.",
  },
});
 
/**
 * Returns the page to open after a successful login.
 * Uses the page the user tried to open, or the admin panel by default.
 * Only internal paths are accepted, to avoid redirecting to other sites.
 *
 * @param {{ from?: string } | null} state Router state sent by ProtectedRoute.
 * @returns {string}
 */
export function getPostLoginPath(state) {
  const from = state?.from;
  const isInternalPath =
    typeof from === "string" && from.startsWith("/") && !from.startsWith("//");
 
  if (!isInternalPath || from.startsWith(ROUTES.LOGIN)) {
    return ROUTES.ADMIN;
  }
 
  return from;
}
 