import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { createAdminClient } from "@/lib/supabase/admin";
import bcrypt from "bcryptjs";

// Only include Google provider if credentials are configured
const providers = [
  CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error("Missing credentials");
          return null;
        }

        try {
          // Use admin client to bypass RLS for authentication
          const supabase = createAdminClient();
          
          const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("email", credentials.email)
            .single();

          if (error) {
            console.error("Error fetching user:", error);
            return null;
          }

          if (!data) {
            console.error("User not found:", credentials.email);
            return null;
          }

          if (!data.password_hash) {
            console.error("User has no password hash:", credentials.email);
            return null;
          }

          // Verify password
          const isValid = await bcrypt.compare(
            credentials.password,
            data.password_hash
          );

          if (!isValid) {
            console.error("Invalid password for user:", credentials.email);
            return null;
          }

          return {
            id: data.id,
            email: data.email,
            name: data.name,
            role: data.role,
          };
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        }
      },
    }),
];

// Add Google provider only if credentials are available
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.unshift(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  // Using JWT sessions, so no adapter needed
  // SupabaseAdapter is only required for database sessions
  providers,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  pages: {
    signIn: "/login",
    signOut: "/logout",
    error: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Handle Google OAuth sign-in
      if (account?.provider === "google" && user.email) {
        try {
          const supabase = createAdminClient();
          
          // Check if user exists
          const { data: existingUser } = await supabase
            .from("users")
            .select("id, email, name, role")
            .eq("email", user.email)
            .single();

          if (existingUser) {
            // User exists, update the user object with database info
            user.id = existingUser.id;
            (user as any).role = existingUser.role;
            return true;
          }

          // User doesn't exist, create new user
          const { data: newUser, error } = await supabase
            .from("users")
            .insert({
              email: user.email,
              name: user.name || profile?.name || user.email.split("@")[0],
              role: "CLIENT",
              // No password_hash for OAuth users
            })
            .select()
            .single();

          if (error) {
            console.error("Error creating Google OAuth user:", error);
            return false;
          }

          // Update user object with database info
          user.id = newUser.id;
          (user as any).role = newUser.role;
          return true;
        } catch (error) {
          console.error("Error in Google OAuth sign-in:", error);
          return false;
        }
      }

      // For credentials provider, user is already validated
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || (() => {
    if (process.env.NODE_ENV === "production") {
      throw new Error("NEXTAUTH_SECRET is required in production");
    }
    console.warn("⚠️  NEXTAUTH_SECRET is not set. Please add it to .env.local for authentication to work properly.");
    return "development-fallback-secret";
  })(),
};

