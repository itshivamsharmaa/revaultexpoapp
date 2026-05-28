import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  CreateVaultForm,
  createVaultSchema,
} from "../../src/validation/createVaultSchema";

import { useNavigation } from "@react-navigation/native";
import {
  getVaultMetadata,
  saveVaultMetadata,
} from "../../services/auth/authService";
import {
  generateSalt,
  hashPassword,
} from "../../services/crypto/cryptoService";

export default function CreateVaultScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateVaultForm>({
    resolver: zodResolver(createVaultSchema),
  });

  const navigation = useNavigation<any>();

  const onSubmit = async (data: CreateVaultForm) => {
    const metadata = await getVaultMetadata();

    if (metadata) {
      console.log("Vault already exists");
      navigation.replace("Unlock");
      return;
    }
    try {
      const salt = await generateSalt();

      const passwordHash = await hashPassword(data.password, salt);

      await saveVaultMetadata({
        salt,
        passwordHash,
      });

      console.log("Vault created");
      const saved = await getVaultMetadata();
      console.log("Saved metadata JSON:", JSON.stringify(saved));

      navigation.replace("Unlock");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Master Password</Text>

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Master Password"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholderTextColor="#2c2c2c"
          />
        )}
      />

      {errors.password && (
        <Text style={styles.error}>{errors.password.message}</Text>
      )}

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholderTextColor="#2c2c2c"
          />
        )}
      />

      {errors.confirmPassword && (
        <Text style={styles.error}>{errors.confirmPassword.message}</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Create Vault</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#0cc0df",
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
    borderColor: "#ececec",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    color: "#000",
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  button: {
    marginTop: 10,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#0cc0df",
    fontWeight: "600",
  },
});
