import * as Crypto from "expo-crypto";

export const generateSalt = async () => {
  const random = Crypto.getRandomBytes(32);

  return Array.from(random)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

export const sha256 = async (
  value: string
): Promise<string> => {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    value
  );
};

export const hashPassword = async (
  password: string,
  salt: string
) => {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password + salt
  );
};