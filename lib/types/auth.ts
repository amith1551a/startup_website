import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "CLIENT" | "ATTORNEY" | "ACCOUNTANT" | "IT_ADMIN" | "ADMIN";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "CLIENT" | "ATTORNEY" | "ACCOUNTANT" | "IT_ADMIN" | "ADMIN";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "CLIENT" | "ATTORNEY" | "ACCOUNTANT" | "IT_ADMIN" | "ADMIN";
  }
}

