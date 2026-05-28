import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import { AnimatedIcon } from "screens/SplashScreen";
import { getVaultMetadata } from "../../services/auth/authService";
import { hashPassword } from "../../services/crypto/cryptoService";

export default function UnlockScreen() {
  const navigation = useNavigation<any>();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const unlockVault = async () => {
    try {
      setError("");

      const metadata = await getVaultMetadata();

      if (!metadata) {
        setError("Vault not found");
        return;
      }

      const enteredHash = await hashPassword(password, metadata.salt);

      if (enteredHash !== metadata.passwordHash) {
        setError("Incorrect password");
        return;
      }

      navigation.replace("Dashboard");
    } catch (err) {
      console.error(err);
      setError("Failed to unlock vault");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AnimatedIcon />
      </View>
      <Text style={styles.appTitle}>ReVault</Text>
      <Text style={styles.title}>Unlock Your Vault</Text>

      <View style={{ height: 24 }} />
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Master Password"
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={unlockVault}>
        <Text style={styles.buttonText}>Unlock</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 34,
    gap: 8,
  },

  appTitle: {
    fontSize: 32,
    fontWeight: "800",
    marginTop: 12,
    color: "#fff",

    textAlign: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#292929",
    color: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
    color: "#fff",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
    backgroundColor: "#c0c0c0",
    color: "#fff",
  },

  error: {
    color: "red",
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#0cc0df",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
