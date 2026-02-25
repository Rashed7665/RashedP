import { defineConfig } from "drizzle-kit";

// Database is optional for this portfolio
// Only needed if you want to store contact form messages
if (!process.env.DATABASE_URL) {
  console.log("⚠️  DATABASE_URL not set - database migrations will not work");
  console.log("ℹ️  This is fine! Portfolio runs without database.");
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://placeholder",
  },
});
