import NextAuth from 'next-auth';
import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const config = {
  providers: [
    Credentials({
        credentials: {
            npi: { label: "NPI Number", type: "text" },
            password: { label: "Password", type: "password" },
            code: { label: "MFA Code", type: "text" }, // Optional
            token: { label: "Magic Token", type: "text" }, // Optional for Magic Link
        },
        authorize: async (credentials) => {
            await dbConnect();

            const token = credentials.token as string;

            // --- Magic Link Flow ---
            if (token) {
                const user = await User.findOne({ 
                    magicLinkToken: token,
                    magicLinkExpires: { $gt: new Date() } 
                }).select('+magicLinkToken +magicLinkExpires');

                if (!user) return null;

                // Consume token
                user.magicLinkToken = undefined;
                user.magicLinkExpires = undefined;
                await user.save();

                return user;
            }

            // --- NPI/Password Flow ---
            const npi = credentials.npi as string;
            const password = credentials.password as string;
            const code = credentials.code as string; // MFA Code

            if (!npi || !password) {
                return null;
            }

            // Check if user exists (Select password and MFA fields)
            const user = await User.findOne({ npi }).select('+password +mfaSecret');
            
            if (!user) {
                 return null; 
            }

            // Verify Password
            if (user.password) {
                 // @ts-ignore
                 const isValid = await bcrypt.compare(password, user.password);
                 if (!isValid) return null;
            } else {
                 return null; 
            }

            // MFA Check
            if (user.mfaEnabled) {
                if (!code) {
                    throw new Error('MFA_REQUIRED'); // Signals client to prompt for code
                }

                const { authenticator } = await import('otplib');
                const isValidToken = authenticator.verify({ 
                    token: code, 
                    secret: user.mfaSecret 
                });

                if (!isValidToken) {
                    throw new Error('MFA_INVALID');
                }
            }

            return user;
        },
    }),
    // Authentication Scaffold for SAML/SSO (e.g. Okta, Azure AD)
    // In production, use: import BoxyHQSAML from "next-auth/providers/boxyhq-saml";
    /*
    BoxyHQSAML({
        clientId: "dummy",
        clientSecret: "dummy",
        issuer: "https://sso.example.com",
    }), 
    */
    Credentials({
        id: "sso-stub",
        name: "Enterprise SSO (SAML Stub)",
        credentials: {
             email: { label: "Enterprise Email", type: "text" },
        },
        authorize: async (credentials) => {
             // In real app, redirect to IdP
             return null;
        }
    })
  ],
  pages: {
    signIn: '/login',
  },
  session: {
      strategy: "jwt",
      maxAge: 900, // 15 minutes
  },
  callbacks: {
    async session({ session, token }) {
      if (token.sub) {
        await dbConnect();
        const user = await User.findOne({ _id: token.sub });
        if (user) {
            // @ts-ignore
            session.user.npi = user.npi;
            // @ts-ignore
            session.user.role = user.role;
            // @ts-ignore
            session.user.taxonomy = user.taxonomy;
            // @ts-ignore
            session.user.verified = user.verified;
            // @ts-ignore
            session.user.emailSettings = user.emailSettings;
        }
      }
      return session;
    },
    async jwt({ token, user: userParam }) {
        if (userParam) {
            // Ensure ID is string
            // @ts-ignore
            token.sub = userParam._id.toString();
        }
        return token;
    }
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(config);
