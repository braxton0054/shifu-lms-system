import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { sendEmail } from "./resend";

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      try {
        await sendEmail({
          to: user.email,
          subject: "Verify your email address",
          text: `Please verify your email address by clicking the following link: ${url}`,
        });
      } catch (error) {
        if (process.env.NODE_ENV === "production") {
          throw error;
        }

        console.warn(
          `[auth] Could not send a verification email to ${user.email}. ` +
            `Open this link to verify the account instead:\n${url}`,
        );
      }
    },
  },
});
