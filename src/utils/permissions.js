import { ROLES } from "./constants";

// Every permission check for the app lives here, in one place, so
// "who can do X" is answered by reading one file instead of hunting
// through components for role === 'admin' checks scattered everywhere.
export const permissions = {
  canViewAnalytics(role) {
    return role === ROLES.ADMIN;
  },
  canViewHiddenProducts(role) {
    return role === ROLES.ADMIN;
  },
  canToggleProductStatus(role) {
    return role === ROLES.ADMIN;
  },
  canCustomizeColumns(role) {
    return role === ROLES.ADMIN;
  },
};

export function isAdmin(role) {
  return role === ROLES.ADMIN;
}
