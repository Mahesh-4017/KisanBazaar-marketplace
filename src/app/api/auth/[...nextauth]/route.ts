import NextAuth, { NextAuthOptions, Session, User } from "next-auth";
import { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";

interface CustomUser extends User {
  role: string;
}

type CustomToken = JWT & {
  role?: string;
};

interface CustomSession extends Session {
  user: CustomUser;
}

const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "OTP",
      credentials: {
        phone: { label: "Phone Number", type: "text" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials: Record<"phone" | "otp", string> | undefined) {
        if (credentials?.phone && credentials?.otp === "1234") {
          return {
            id: "1",
            name: "Farmer Ram",
            email: "ram@example.com",
            role: "USER",
          } as CustomUser;
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      const customToken = token as CustomToken;
      if (user) {
        customToken.role = (user as CustomUser).role;
      }
      return customToken as JWT;
    },
    async session({ session, token }) {
      const customToken = token as CustomToken;
      if (session.user) {
        (session.user as CustomUser).role = customToken.role ?? "USER";
      }
      return session as CustomSession;
    },
  },
  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(options);

export { handler as GET, handler as POST };