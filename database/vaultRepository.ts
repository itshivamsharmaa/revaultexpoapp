import db from "./database";

export async function createEntry(
  id: string,
  encryptedData: string,
  searchIndex: string, // ← Add this parameter
) {
  const now = Date.now();

  await db.runAsync(
    `
      INSERT INTO vault_entries
      (
        id,
        encrypted_data,
        search_index,
        created_at,
        updated_at
      )
      VALUES (?, ?, ?, ?, ?)
    `,
    [id, encryptedData, searchIndex, now, now], // ← Pass it here
  );
}

export async function getAllEntries() {
  return db.getAllAsync(
    `
      SELECT *
      FROM vault_entries
      ORDER BY updated_at DESC
    `,
  );
}




export async function updateEntry(
  id: string,
  encryptedData: string,
  searchIndex: string,
) {
  const now = Date.now();

  await db.runAsync(
    `
      UPDATE vault_entries
      SET
        encrypted_data = ?,
        search_index = ?,
        updated_at = ?
      WHERE id = ?
    `,
    [encryptedData, searchIndex, now, id],
  );
}

export async function getEntryById(id: string) {
  return db.getFirstAsync(
    `
      SELECT *
      FROM vault_entries
      WHERE id = ?
    `,
    [id],
  );
}



export async function deleteEntry(id: string) {
  await db.runAsync(
    `
      DELETE FROM vault_entries
      WHERE id = ?
    `,
    [id],
  );
}