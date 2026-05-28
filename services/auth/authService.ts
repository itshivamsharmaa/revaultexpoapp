import * as SecureStore from "expo-secure-store";

const VAULT_METADATA_KEY = "vault_metadata";

export const saveVaultMetadata = async (
  metadata: {
    salt: string;
    passwordHash: string;
  }
) => {
  await SecureStore.setItemAsync(
    VAULT_METADATA_KEY,
    JSON.stringify(metadata)
  );
};

export const getVaultMetadata = async () => {
  const data = await SecureStore.getItemAsync(
    VAULT_METADATA_KEY
  );

  if (!data) {
    return null;
  }

  return JSON.parse(data);
};