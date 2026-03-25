import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "user@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Simulated logins for demonstration
        const users = [
          {
            id: "1",
            name: "John Doe",
            email: "user@example.com",
            password: "password",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
            role: "Customer"
          },
          {
            id: "2",
            name: "Jane Smith",
            email: "admin@example.com",
            password: "password",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
            role: "Administrator"
          },
          {
            id: "3",
            name: "Alex Johnson",
            email: "test@example.com",
            password: "password",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
            role: "Beta Tester"
          }
        ];

        const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password);
        
        if (user) {
          const { password, ...userWithoutPassword } = user;
          return userWithoutPassword;
        }

        // Add a "catch-all" for any email with the correct demo password
        if (credentials?.password === "password" && credentials?.email) {
          return {
            id: Date.now().toString(),
            name: credentials.email.split("@")[0].charAt(0).toUpperCase() + credentials.email.split("@")[0].slice(1),
            email: credentials.email,
            image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${credentials.email}`,
            role: "Customer"
          };
        }

        return null;
      }
    }),
  ],
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).role = (token as any).role;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        (token as any).role = (user as any).role;
      }
      return token;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-for-dev-only",
};
