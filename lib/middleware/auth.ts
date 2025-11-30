import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { canAccessRoute, type Role } from "@/lib/permissions";

export async function requireAuth() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect("/login");
  }
  
  return session;
}

export async function requireRole(allowedRoles: Role[]) {
  const session = await requireAuth();
  
  const userRole = (session.user as any)?.role as Role;
  
  if (!userRole || !allowedRoles.includes(userRole)) {
    redirect("/dashboard");
  }
  
  return session;
}

export async function requireRouteAccess(route: string) {
  const session = await requireAuth();
  
  const userRole = (session.user as any)?.role as Role;
  
  if (!canAccessRoute(userRole, route)) {
    redirect("/dashboard");
  }
  
  return session;
}

export async function optionalAuth() {
  const session = await getServerSession(authOptions);
  return session;
}

