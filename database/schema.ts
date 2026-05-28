export const CREATE_VAULT_TABLE = `
CREATE TABLE IF NOT EXISTS vault_entries (
  id TEXT PRIMARY KEY NOT NULL,
  search_index TEXT ,
  encrypted_data TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL

);
`;

