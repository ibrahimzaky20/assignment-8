import { config } from "dotenv";

const envFile =
  process.env.NODE_ENV === "production"
    ? "config/.env.production"
    : "config/.env.development";
config({ path: envFile });
// DB
const dbName = process.env.DB_NAME;
const dbURI = process.env.DB_URI;
export const db = { name: dbName, uri: dbURI };
// Server
export const serverPort = process.env.PORT;
