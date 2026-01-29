import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL!;

// Disable prefetch biar serverless friendly
const client = postgres(connectionString, { prepare: false });

export const db : any = drizzle(client, { schema });