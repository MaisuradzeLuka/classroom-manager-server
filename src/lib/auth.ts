import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import db from "../db/index";
import * as user from "../db/schemas/auth";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET!,
  database: drizzleAdapter(db, {
    schema: user,
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
});
