export type Role = "CLIENT" | "ATTORNEY" | "ACCOUNTANT" | "IT_ADMIN" | "ADMIN";

export interface Permission {
  resource: string;
  action: string;
}

export const rolePermissions: Record<Role, Permission[]> = {
  CLIENT: [
    { resource: "companies", action: "read:own" },
    { resource: "companies", action: "create:own" },
    { resource: "immigration_cases", action: "read:own" },
    { resource: "immigration_cases", action: "create:own" },
    { resource: "it_services", action: "read:own" },
    { resource: "it_services", action: "create:own" },
    { resource: "documents", action: "read:own" },
    { resource: "documents", action: "create:own" },
    { resource: "profile", action: "read:own" },
    { resource: "profile", action: "update:own" },
  ],
  ATTORNEY: [
    { resource: "companies", action: "read:all" },
    { resource: "immigration_cases", action: "read:all" },
    { resource: "immigration_cases", action: "update:assigned" },
    { resource: "immigration_cases", action: "create:own" },
    { resource: "documents", action: "read:assigned" },
    { resource: "documents", action: "update:assigned" },
    { resource: "messages", action: "read:assigned" },
    { resource: "messages", action: "create:assigned" },
    { resource: "timeline_events", action: "create:assigned" },
  ],
  ACCOUNTANT: [
    { resource: "companies", action: "read:all" },
    { resource: "companies", action: "update:assigned" },
    { resource: "documents", action: "read:assigned" },
    { resource: "documents", action: "update:assigned" },
    { resource: "tax", action: "read:all" },
    { resource: "tax", action: "update:assigned" },
  ],
  IT_ADMIN: [
    { resource: "it_services", action: "read:all" },
    { resource: "it_services", action: "update:all" },
    { resource: "it_services", action: "create:all" },
    { resource: "support_tickets", action: "read:all" },
    { resource: "support_tickets", action: "update:all" },
    { resource: "infrastructure", action: "read:all" },
    { resource: "infrastructure", action: "update:all" },
  ],
  ADMIN: [
    { resource: "*", action: "*" },
  ],
};

export function hasPermission(
  userRole: Role,
  resource: string,
  action: string
): boolean {
  const permissions = rolePermissions[userRole] || [];
  
  // Admin has all permissions
  if (userRole === "ADMIN") {
    return true;
  }

  // Check for exact match
  const hasExact = permissions.some(
    (p) => p.resource === resource && p.action === action
  );

  if (hasExact) {
    return true;
  }

  // Check for wildcard resource
  const hasWildcardResource = permissions.some(
    (p) => p.resource === "*" && p.action === action
  );

  if (hasWildcardResource) {
    return true;
  }

  // Check for wildcard action
  const hasWildcardAction = permissions.some(
    (p) => p.resource === resource && p.action === "*"
  );

  if (hasWildcardAction) {
    return true;
  }

  return false;
}

export function canAccessRoute(userRole: Role, route: string): boolean {
  // Define route permissions
  const routePermissions: Record<string, Role[]> = {
    "/dashboard": ["CLIENT", "ATTORNEY", "ACCOUNTANT", "IT_ADMIN", "ADMIN"],
    "/dashboard/companies": ["CLIENT", "ATTORNEY", "ACCOUNTANT", "ADMIN"],
    "/dashboard/immigration": ["CLIENT", "ATTORNEY", "ADMIN"],
    "/dashboard/it-services": ["CLIENT", "IT_ADMIN", "ADMIN"],
    "/admin": ["ADMIN"],
    "/admin/users": ["ADMIN"],
    "/admin/companies": ["ADMIN"],
    "/admin/immigration": ["ADMIN"],
    "/admin/tickets": ["IT_ADMIN", "ADMIN"],
    "/admin/analytics": ["ADMIN"],
  };

  // Check if route has specific permissions
  const allowedRoles = routePermissions[route];
  if (allowedRoles) {
    return allowedRoles.includes(userRole);
  }

  // Default: allow access to dashboard routes for authenticated users
  if (route.startsWith("/dashboard")) {
    return true;
  }

  return false;
}

