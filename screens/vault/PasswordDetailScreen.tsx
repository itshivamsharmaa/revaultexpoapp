// import { useFocusEffect, useRoute } from "@react-navigation/native";
// import * as Clipboard from "expo-clipboard";
// import { useCallback, useState } from "react";
// import {
//   View,
//   ScrollView,
//   StyleSheet,
//   Text,
//   ToastAndroid,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { getAllEntries } from "../../database/vaultRepository";

// export default function PasswordDetailScreen() {
//   const route = useRoute<any>();
//   const { entryId } = route.params;

//   const [entry, setEntry] = useState<any>(null);
//   const [showPassword, setShowPassword] = useState(false);

//   const loadEntry = async () => {
//     try {
//       const data = await getAllEntries();

//       const foundEntry = data.find((item) => item.id === entryId);

//       if (!foundEntry) {
//         setEntry(null);
//         return;
//       }

//       const parsed = JSON.parse(foundEntry.encrypted_data);
//       console.log("Parsed entry:", parsed);
//       setEntry(parsed);
//     } catch (error) {
//       console.error("Failed to load entry:", error);
//       setEntry(null);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       loadEntry();
//     }, [entryId]),
//   );

//   const copyToClipboard = async (text: string, label: string) => {
//     await Clipboard.setStringAsync(text);
//     console.log(`Copied ${label}:`, text);
//     ToastAndroid.show(`${label} copied`, ToastAndroid.SHORT);
//   };

//   // ✅ SAFE GUARD (prevents crash)
//   if (!entry) {
//     return (
//       <View style={styles.container}>
//         <View style={styles.container}>
//           <Text style={styles.value}>Loading entry...</Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <Text style={styles.heading}>{entry.title}</Text>

//         {entry.website ? (
//           <View style={styles.field}>
//             <Text style={styles.label}>Website / App</Text>
//             <View style={styles.valueRow}>
//               <Text style={styles.value}>{entry.website}</Text>
//               <TouchableOpacity
//                 onPress={() => copyToClipboard(entry.website, "Website")}
//                 style={styles.copyButton}
//               >
//                 <Text style={styles.copyButtonText}>Copy</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         ) : null}

//         <View style={styles.field}>
//           <Text style={styles.label}>Username / Email</Text>
//           <View style={styles.valueRow}>
//             <Text style={styles.value}>{entry.username}</Text>
//             <TouchableOpacity
//               onPress={() => copyToClipboard(entry.username, "Username")}
//               style={styles.copyButton}
//             >
//               <Text style={styles.copyButtonText}>Copy</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.field}>
//           <Text style={styles.label}>Username / Email</Text>
//           <View style={styles.valueRow}>
//             <Text style={styles.notes}>{entry.notes}</Text>
//             <TouchableOpacity
//               onPress={() => copyToClipboard(entry.notes, "Notes")}
//               style={styles.copyButton}
//             >
//               <Text style={styles.copyButtonText}>Copy</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.field}>
//           <Text style={styles.label}>Password</Text>

//           <View style={styles.valueRow}>
//             <Text style={styles.value}>
//               {showPassword ? entry.password : "••••••••"}
//             </Text>

//             <TouchableOpacity
//               onPress={() => setShowPassword((p) => !p)}
//               style={styles.toggleButton}
//             >
//               <Text style={styles.toggleButtonText}>
//                 {showPassword ? "Hide" : "Show"}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => copyToClipboard(entry.password, "Password")}
//               style={styles.copyButton}
//             >
//               <Text style={styles.copyButtonText}>Copy</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.metadata}>
//           <Text style={styles.metaLabel}>Created</Text>
//           <Text style={styles.metaValue}>
//             {new Date(entry.createdAt).toLocaleDateString()}
//           </Text>
//         </View>

//         <View style={styles.metadata}>
//           <Text style={styles.metaLabel}>Last Updated</Text>
//           <Text style={styles.metaValue}>
//             {new Date(entry.updatedAt).toLocaleDateString()}
//           </Text>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#002e53",
//   },

//   scrollContent: {
//     padding: 24,
//     paddingTop: 20,
//   },

//   heading: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: "#ffffff",
//     marginBottom: 24,
//     marginTop: 12,
//   },

//   field: {
//     marginBottom: 24,
//     color: "#ffffff ",
//   },

//   label: {
//     fontSize: 12,
//     fontWeight: "600",
//     marginBottom: 8,
//     textTransform: "uppercase",
//     letterSpacing: 0.5,
//     color: "#ffffff",
//   },

//   valueRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFF",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//   },

//   value: {
//     flex: 1,
//     fontSize: 16,
//     color: "#111",
//   },

//   copyButton: {
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     backgroundColor: "#F3F4F6",
//     borderRadius: 8,
//     marginLeft: 8,
//   },

//   copyButtonText: {
//     fontSize: 13,
//     fontWeight: "600",
//     color: "#374151",
//   },

//   toggleButton: {
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     backgroundColor: "#EEF2FF",
//     borderRadius: 8,
//     marginLeft: 8,
//   },

//   toggleButtonText: {
//     fontSize: 13,
//     fontWeight: "600",
//     color: "#4F46E5",
//   },

//   metadata: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#F3F4F6",
//   },

//   metaLabel: {
//     fontSize: 14,
//     color: "#d3d3d3",
//   },

//   metaValue: {
//     fontSize: 14,
//     color: "#fdfdfd",
//     fontWeight: "500",
//   },
// });

import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import * as Clipboard from "expo-clipboard";
import { useCallback, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";

import { deleteEntry, getEntryById } from "../../database/vaultRepository";

export default function PasswordDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { entryId } = route.params;

  const [entry, setEntry] = useState<any>(null);
  const [showPassword, setShowPassword] = useState(false);

  const loadEntry = async () => {
    try {
      const record: any = await getEntryById(entryId);

      if (!record) {
        setEntry(null);
        return;
      }

      const decrypted = JSON.parse(record.encrypted_data);

      setEntry({
        id: record.id,
        ...decrypted,
        createdAt: record.created_at,
        updatedAt: record.updated_at,
      });
    } catch (error) {
      console.error("Failed to load entry:", error);
      setEntry(null);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEntry();
    }, [entryId]),
  );

  const copyToClipboard = async (text: string, label: string) => {
    if (!text) return;

    await Clipboard.setStringAsync(text);

    ToastAndroid.show(`${label} copied`, ToastAndroid.SHORT);
  };

  const deletePassword = () => {
    Alert.alert(
      "Delete Password",
      "Are you sure you want to delete this entry?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteEntry(entryId);

              ToastAndroid.show("Entry deleted", ToastAndroid.SHORT);

              navigation.goBack();
            } catch (error) {
              console.error(error);

              ToastAndroid.show("Failed to delete entry", ToastAndroid.SHORT);
            }
          },
        },
      ],
    );
  };

  if (!entry) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading entry...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>{entry.title}</Text>
        </View>

        {!!entry.website && (
          <View style={styles.field}>
            <Text style={styles.label}>Website / App</Text>

            <View style={styles.valueRow}>
              <Text style={styles.value}>{entry.website}</Text>

              <TouchableOpacity
                onPress={() => copyToClipboard(entry.website, "Website")}
                style={styles.copyButton}
              >
                <Text style={styles.copyButtonText}>Copy</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Username / Email</Text>

          <View style={styles.valueRow}>
            <Text style={styles.value}>{entry.username}</Text>

            <TouchableOpacity
              onPress={() => copyToClipboard(entry.username, "Username")}
              style={styles.copyButton}
            >
              <Text style={styles.copyButtonText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {!!entry.notes && (
          <View style={styles.field}>
            <Text style={styles.label}>Notes</Text>

            <View style={styles.valueRow}>
              <Text style={styles.notes}>{entry.notes}</Text>

              <TouchableOpacity
                onPress={() => copyToClipboard(entry.notes, "Notes")}
                style={styles.copyButton}
              >
                <Text style={styles.copyButtonText}>Copy</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>

          <View style={styles.valueRow}>
            <Text style={styles.value}>
              {showPassword ? entry.password : "••••••••••••"}
            </Text>

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.toggleButton}
            >
              <Text style={styles.toggleButtonText}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => copyToClipboard(entry.password, "Password")}
              style={styles.copyButton}
            >
              <Text style={styles.copyButtonText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.metadata}>
          <Text style={styles.metaLabel}>Created</Text>

          <Text style={styles.metaValue}>
            {new Date(entry.createdAt).toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.metadata}>
          <Text style={styles.metaLabel}>Last Updated</Text>

          <Text style={styles.metaValue}>
            {new Date(entry.updatedAt).toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate("EditPassword", {
                entryId,
              })
            }
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deletePassword()}
          >
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#002e53",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#fff",
    fontSize: 16,
  },

  scrollContent: {
    padding: 24,
    paddingTop: 20,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 24,
  },

  btnRow: {
    flexDirection: "row",
    gap: 12,
  },

  heading: {
    flex: 1,
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginRight: 12,
  },

  editButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 24,
    width: 165,
  },

  deleteButton: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 24,
    width: 165,
  },

  editButtonText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  field: {
    marginBottom: 24,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#fff",
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  value: {
    flex: 1,
    fontSize: 16,
    color: "#111",
  },

  notes: {
    flex: 1,
    fontSize: 16,
    color: "#111",
  },

  copyButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    marginLeft: 8,
  },

  copyButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },

  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#EEF2FF",
    borderRadius: 8,
    marginLeft: 8,
  },

  toggleButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4F46E5",
  },

  metadata: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  metaLabel: {
    fontSize: 14,
    color: "#d3d3d3",
  },

  metaValue: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "500",
  },
});
