// import { useState } from "react";
// import {
//   KeyboardAvoidingView,
//   Platform,
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { Alert } from "react-native";
// import uuid from "react-native-uuid";

// import { createEntry } from "../../database/vaultRepository";

// export default function AddPasswordScreen() {
//   const [title, setTitle] = useState("");
//   const [website, setWebsite] = useState("");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const save = async () => {
//     try {
//       const search_index = `${title} ${website} ${username}`
//         .toLowerCase()
//         .replace(/\s+/g, " ");

//       const entry = {
//         id: uuid.v4().toString(),
//         title,
//         website,
//         username,
//         password,
//         createdAt: Date.now(),
//         updatedAt: Date.now(),
//         search_index: search_index,
//       };

//       await createEntry(entry.id, JSON.stringify(entry));

//       Alert.alert("Success", "Password saved successfully");

//       setTitle("");
//       setWebsite("");
//       setUsername("");
//       setPassword("");
//     } catch (error) {
//       console.error(error);

//       Alert.alert("Error", "Failed to save password");
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <KeyboardAvoidingView
//         style={styles.keyboardView}
//         behavior={Platform.OS === "ios" ? "padding" : undefined}
//       >
//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           // keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           <Text style={styles.heading}>Add Password</Text>

//           <Text style={styles.subtitle}>
//             Store a new credential securely in your vault.
//           </Text>

//           <View style={styles.field}>
//             <Text style={styles.label}>Title</Text>

//             <TextInput
//               placeholder="GitHub"
//               value={title}
//               onChangeText={setTitle}
//               style={styles.input}
//               placeholderTextColor="#999"
//             />
//           </View>

//           <View style={styles.field}>
//             <Text style={styles.label}>Website / App</Text>

//             <TextInput
//               placeholder="github.com"
//               value={website}
//               onChangeText={setWebsite}
//               style={styles.input}
//               autoCapitalize="none"
//               placeholderTextColor="#999"
//             />
//           </View>

//           <View style={styles.field}>
//             <Text style={styles.label}>Username / Email</Text>

//             <TextInput
//               placeholder="john@example.com"
//               value={username}
//               onChangeText={setUsername}
//               style={styles.input}
//               autoCapitalize="none"
//               placeholderTextColor="#999"
//             />
//           </View>

//           <View style={styles.field}>
//             <Text style={styles.label}>Password</Text>

//             <TextInput
//               placeholder="Enter password"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry
//               style={styles.input}
//               placeholderTextColor="#999"
//             />
//           </View>

//           <TouchableOpacity style={styles.saveButton} onPress={save}>
//             <Text style={styles.saveButtonText}>Save Password</Text>
//           </TouchableOpacity>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F9FB",
//     height: "100%",
//   },

//   scrollContent: {
//     flexGrow: 1,
//     paddingTop: 40,
//   },
//   keyboardView: {
//     flex: 1,
//   },

//   heading: {
//     fontSize: 30,
//     fontWeight: "700",
//     color: "#111",
//     marginBottom: 8,
//   },

//   subtitle: {
//     fontSize: 15,
//     color: "#666",
//     marginBottom: 32,
//   },

//   field: {
//     marginBottom: 20,
//   },

//   label: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#222",
//     marginBottom: 8,
//   },

//   input: {
//     backgroundColor: "#FFF",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     borderRadius: 14,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: "#111",
//   },

//   saveButton: {
//     marginTop: 12,
//     height: 56,
//     borderRadius: 14,
//     backgroundColor: "#111827",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   saveButtonText: {
//     color: "#FFF",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import uuid from "react-native-uuid";
import { createEntry } from "../../database/vaultRepository";

import { useNavigation } from "@react-navigation/native";

// IMPORTANT: replace this with your real encryption service
// import { encryptVaultEntry } from "../../services/crypto/cryptoService";

export default function AddPasswordScreen() {
  const navigation = useNavigation<any>();
  const [title, setTitle] = useState("");
  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const save = async () => {
    try {
      if (!title || !username || !password) {
        Alert.alert(
          "Missing fields",
          "Title, username and password are required",
        );
        return;
      }

      const search_index = `${title} ${website} ${username}`
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();

      console.log("Generated search index:", search_index);

      const entry = {
        id: uuid.v4().toString(),
        title: title.trim(),
        website: website.trim(),
        username: username.trim(),
        password: password,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        search_index,
      };

      console.log("Prepared vault entry:", entry);

      // ✅ Pass search_index as third argument
      await createEntry(
        entry.id,
        JSON.stringify(entry), // encrypted_data
        entry.search_index, // search_index
      );

      Alert.alert("Success", "Password saved successfully");

      setTitle("");
      setWebsite("");
      setUsername("");
      setPassword("");

      navigation.replace("Dashboard");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to save password");
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="automatic"
        >
          <Text style={styles.heading}>Add Password</Text>

          <Text style={styles.subtitle}>
            Store a new credential securely in your vault.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              placeholder="GitHub"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Website / App</Text>
            <TextInput
              placeholder="github.com"
              value={website}
              onChangeText={setWebsite}
              style={styles.input}
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Username / Email</Text>
            <TextInput
              placeholder="john@example.com"
              value={username}
              onChangeText={setUsername}
              style={styles.input}
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Enter password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={save}>
            <Text style={styles.saveButtonText}>Save Password</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#002e53",
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 190, // 👈 KEY FIX
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 8,
    marginTop: 20,
  },

  subtitle: {
    fontSize: 15,
    color: "#b6b6b6",
    marginBottom: 32,
  },

  field: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#111",
  },

  saveButton: {
    marginTop: 12,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#00ce11",
    justifyContent: "center",
    alignItems: "center",
  },

  saveButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
