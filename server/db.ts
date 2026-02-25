import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Database is optional - portfolio works without it
// Messages will be logged to console instead of database
let pool: pg.Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle(pool, { schema });
    console.log("✅ Database connected");
  } catch (error) {
    console.warn("⚠️  Database connection failed, running without database");
    pool = null;
    db = null;
  }
} else {
  console.log("ℹ️  No DATABASE_URL - running without database");
}

export { pool, db };
