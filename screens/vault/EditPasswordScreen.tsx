import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    ToastAndroid,
    TouchableOpacity,
    View,
} from "react-native";

import { getEntryById, updateEntry } from "../../database/vaultRepository";

export default function EditPasswordScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { entryId } = route.params;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    loadEntry();
  }, []);

  const loadEntry = async () => {
    try {
      const record: any = await getEntryById(entryId);

      if (!record) {
        ToastAndroid.show("Entry not found", ToastAndroid.SHORT);

        navigation.goBack();
        return;
      }

      const data = JSON.parse(record.encrypted_data);

      setTitle(data.title || "");
      setWebsite(data.website || "");
      setUsername(data.username || "");
      setPassword(data.password || "");
      setNotes(data.notes || "");
    } catch (error) {
      console.error(error);

      ToastAndroid.show("Failed to load entry", ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      ToastAndroid.show("Title is required", ToastAndroid.SHORT);
      return;
    }

    try {
      setSaving(true);

      const encryptedData = JSON.stringify({
        title: title.trim(),
        website: website.trim(),
        username: username.trim(),
        password,
        notes,
      });

      const searchIndex = [title, website, username]
        .join(" ")
        .toLowerCase()
        .trim();

      await updateEntry(entryId, encryptedData, searchIndex);

      ToastAndroid.show("Password updated", ToastAndroid.SHORT);

      navigation.goBack();
    } catch (error) {
      console.error(error);

      ToastAndroid.show("Failed to save changes", ToastAndroid.SHORT);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Edit Password</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Title</Text>

          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="GitHub"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Website / App</Text>

          <TextInput
            value={website}
            onChangeText={setWebsite}
            placeholder="github.com"
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Username / Email</Text>

          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="john@example.com"
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Notes</Text>

          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Additional notes..."
            style={[styles.input, styles.notesInput]}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.saveButton, saving && { opacity: 0.7 }]}
          disabled={saving}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>
            {saving ? "Saving..." : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#002e53",
  },

  content: {
    padding: 24,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 24,
    marginTop: 20,
  },

  field: {
    marginBottom: 20,
  },

  label: {
    color: "#fff",
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#111",
  },

  notesInput: {
    minHeight: 120,
  },

  saveButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 40,
  },

  saveButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
