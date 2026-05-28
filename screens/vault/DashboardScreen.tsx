// import { useNavigation } from "@react-navigation/native";
// import {
//   FlatList,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { useFocusEffect } from "@react-navigation/native";
// import { useCallback, useState } from "react";

// import { getAllEntries } from "../../database/vaultRepository";

// export default function DashboardScreen() {
//   const [entries, setEntries] = useState<any[]>([]);

//   const navigation = useNavigation<any>();

//   const loadEntries = async () => {
//     const data = await getAllEntries();
//     setEntries(data);
//   };

//   useFocusEffect(
//     useCallback(() => {
//       loadEntries();
//     }, []),
//   );
//   const passwordCount = entries.length;

//   const websiteCount = new Set(
//     entries.map((item) => {
//       const entry = JSON.parse(item.encrypted_data);
//       return entry.website;
//     }),
//   ).size;

//   const parsedEntries = entries.map((item) => ({
//     ...item,
//     data: JSON.parse(item.encrypted_data),
//   }));

//   const openDetail = (item: { id: any }) => {
//     navigation.navigate("SavedDetail", {
//       entryId: item.id,
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.greeting}>Welcome back 👋</Text>
//           <Text style={styles.subtitle}>
//             Your passwords are stored securely.
//           </Text>
//         </View>
//       </View>

//       {/* Search */}
//       <View style={styles.searchBox}>
//         <TextInput
//           style={styles.searchPlaceholder}
//           placeholder="🔍 Search passwords..."
//         />
//       </View>

//       {/* Stats */}
//       <View style={styles.statsContainer}>
//         <View style={styles.statCard}>
//           <Text style={styles.statValue}>{passwordCount}</Text>
//           <Text style={styles.statLabel}>Passwords</Text>
//         </View>

//         <View style={styles.statCard}>
//           <Text style={styles.statValue}>{websiteCount}</Text>
//           <Text style={styles.statLabel}>Websites</Text>
//         </View>
//       </View>

//       {entries.length === 0 ? (
//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyEmoji}>🔐</Text>

//           <Text style={styles.emptyTitle}>Your vault is empty</Text>

//           <Text style={styles.emptyDescription}>
//             Start building your secure vault by adding your first password.
//           </Text>

//           {/* <TouchableOpacity
//             style={styles.primaryButton}
//             onPress={() => navigation.navigate("AddPassword")}
//           >
//             <Text style={styles.primaryButtonText}>Add First Password</Text>
//           </TouchableOpacity> */}
//         </View>
//       ) : (
//         <FlatList
//           data={entries}
//           keyExtractor={(item) => item.id}
//           contentContainerStyle={{
//             paddingTop: 20,
//             paddingBottom: 120,
//           }}
//           renderItem={({ item }) => {
//             const entry = JSON.parse(item.encrypted_data);

//             return (
//               <TouchableOpacity
//                 style={styles.passwordCard}
//                 onPress={() => openDetail(item)}
//               >
//                 <View style={styles.iconContainer}>
//                   <Text style={styles.icon}>🌐</Text>
//                 </View>

//                 <View style={{ flex: 1 }}>
//                   <Text style={styles.passwordTitle}>{entry.title}</Text>

//                   <Text style={styles.passwordUsername}>{entry.username}</Text>
//                 </View>
//               </TouchableOpacity>
//             );
//           }}
//         />
//       )}

//       {/* Floating Action Button */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => navigation.navigate("AddPassword")}
//       >
//         <Text style={styles.fabText}>＋</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#252525",
//     padding: 20,
//     color: "#fff",
//   },

//   header: {
//     marginTop: 36,
//     marginBottom: 24,
//   },

//   greeting: {
//     fontSize: 28,
//     fontWeight: "700",
//     color: "#ffffff",
//   },

//   subtitle: {
//     marginTop: 4,
//     fontSize: 14,
//     color: "#c2c2c2",
//   },

//   searchBox: {
//     height: 52,
//     borderRadius: 14,
//     justifyContent: "center",
//     paddingHorizontal: 16,
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     color: "#fff",
//     backgroundColor: "#838383",
//   },

//   searchPlaceholder: {
//     fontSize: 15,
//   },

//   statsContainer: {
//     flexDirection: "row",
//     gap: 12,
//     marginTop: 20,
//     color: "#fff",
//   },

//   statCard: {
//     flex: 1,
//     backgroundColor: "#ffffff",
//     borderRadius: 18,
//     padding: 18,
//     borderWidth: 1,
//     borderColor: "#ECECEC",
//   },

//   statValue: {
//     fontSize: 26,
//     fontWeight: "700",
//   },

//   statLabel: {
//     marginTop: 4,
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 30,
//     color: "#fff",
//   },

//   emptyEmoji: {
//     fontSize: 60,
//     marginBottom: 20,
//   },

//   emptyTitle: {
//     fontSize: 24,
//     fontWeight: "700",
//     marginBottom: 10,
//     color: "#fff",
//   },

//   emptyDescription: {
//     textAlign: "center",
//     lineHeight: 22,
//     marginBottom: 24,
//     color: "#fff",
//   },

//   primaryButton: {
//     backgroundColor: "#e2e2e2",
//     paddingHorizontal: 24,
//     paddingVertical: 14,
//     borderRadius: 14,
//   },

//   primaryButtonText: {
//     color: "#1f1f1f",
//     fontWeight: "600",
//     fontSize: 16,
//   },

//   fab: {
//     position: "absolute",
//     right: 24,
//     bottom: 60,
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: "#54aef7",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 5,
//   },

//   fabText: {
//     fontSize: 30,
//     fontWeight: "300",
//     color: "#fff",
//   },
//   passwordCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#222222",
//     padding: 16,
//     borderRadius: 16,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#ECECEC",
//   },

//   iconContainer: {
//     width: 48,
//     height: 48,
//     borderRadius: 12,
//     backgroundColor: "#F3F4F6",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//   },

//   icon: {
//     fontSize: 20,
//   },

//   passwordTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#111827",
//   },

//   passwordUsername: {
//     marginTop: 4,
//     color: "#6B7280",
//   },
// });

import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { getAllEntries } from "../../database/vaultRepository";

export default function DashboardScreen() {
  const navigation = useNavigation<any>();

  const [entries, setEntries] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const loadEntries = async () => {
    const data = await getAllEntries();
    setEntries(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, []),
  );

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText.trim().toLowerCase());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText]);

  const parsedEntries = useMemo(() => {
    return entries.map((item) => {
      const data = JSON.parse(item.encrypted_data);

      return {
        ...item,
        data,
      };
    });
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (!debouncedSearch) {
      return parsedEntries;
    }

    return parsedEntries.filter((item) => {
      const title = item.data?.title?.toLowerCase() || "";
      const username = item.data?.username?.toLowerCase() || "";
      const website = item.data?.website?.toLowerCase() || "";

      return (
        title.includes(debouncedSearch) ||
        username.includes(debouncedSearch) ||
        website.includes(debouncedSearch)
      );
    });
  }, [parsedEntries, debouncedSearch]);

  const passwordCount = entries.length;

  const websiteCount = new Set(parsedEntries.map((item) => item.data.website))
    .size;

  const openDetail = (item: { id: any }) => {
    navigation.navigate("SavedDetail", {
      entryId: item.id,
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.subtitle}>
            Your passwords are stored securely.
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchPlaceholder}
          placeholder="🔍 Search passwords..."
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
          placeholderTextColor="#000000"
        />
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{passwordCount}</Text>
          <Text style={styles.statLabel}>Passwords</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{websiteCount}</Text>
          <Text style={styles.statLabel}>Websites</Text>
        </View>
      </View>

      {filteredEntries.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🔐</Text>

          <Text style={styles.emptyTitle}>
            {searchText ? "No matching passwords found" : "Your vault is empty"}
          </Text>

          <Text style={styles.emptyDescription}>
            {searchText
              ? "Try a different search term."
              : "Start building your secure vault by adding your first password."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredEntries}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            paddingTop: 20,
            paddingBottom: 120,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.passwordCard}
              onPress={() => openDetail(item)}
            >
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🌐</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.passwordTitle}>{item.data.title}</Text>

                <Text style={styles.passwordUsername}>
                  {item.data.username}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddPassword")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#002e53",
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  header: {
    marginBottom: 20,
    marginTop: 30,
  },

  greeting: {
    fontSize: 24,
    fontWeight: "700",

    color: "#ffffff",
  },

  subtitle: {
    marginTop: 4,
    color: "#ffffff",
    fontSize: 14,
  },

  searchBox: {
    marginBottom: 20,
    color: "#000000",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ffffff",
    justifyContent: "center",
  },

  searchPlaceholder: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
  },

  statsContainer: {
    flexDirection: "row",
    gap: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  statValue: {
    fontSize: 22,
    fontWeight: "700",
  },

  statLabel: {
    marginTop: 4,
    color: "#666",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  emptyEmoji: {
    fontSize: 48,
    color: "#ececec",
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 16,

    color: "#ececec",
  },

  emptyDescription: {
    textAlign: "center",
    marginTop: 8,
    color: "#dfdede",
  },

  passwordCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#f8f8f8",
    marginBottom: 12,
  },

  iconContainer: {
    marginRight: 12,
  },

  icon: {
    fontSize: 24,
  },

  passwordTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  passwordUsername: {
    marginTop: 2,
    color: "#666",
  },

  fab: {
    position: "absolute",
    right: 24,
    bottom: 84,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },

  fabText: {
    color: "#fff",
    fontSize: 28,
  },
});
