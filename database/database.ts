import * as SQLite from "expo-sqlite";
import { CREATE_VAULT_TABLE } from "./schema";

const db = SQLite.openDatabaseSync("revault.db");

export const initializeDatabase = async () => {
  console.log("Initializing database...", db);
  await db.execAsync(CREATE_VAULT_TABLE);
};

export default db;
