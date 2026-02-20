// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import { useRouter } from "expo-router";

// export default function Navbar() {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       {/* Left Side - Logo / App Name */}
//       <Text style={styles.logo}>Rentify</Text>

//       {/* Right Side - Button */}
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => router.push("/signup")}
//       >
//         <Text style={styles.buttonText}>Create Account</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     height: 60,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     backgroundColor: "#ffffff",
//     borderBottomWidth: 1,
//     borderBottomColor: "#eee",
//   },
//   logo: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2E7D32", // Green theme
//   },
//   button: {
//     backgroundColor: "#2E7D32",
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 6,
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "600",
//   },
// });


import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { onAuthStateChanged, signOut } from "firebase/auth";
// import { auth } from "../firebase/config";
import { auth } from "@/firebase/config";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  // 🔥 Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  // 🔥 Logout Function
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/(tabs)/(auth)/signup");
    } catch (error) {
      console.log("Logout Error:", error.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Text style={styles.logo}>Rentify</Text>

      {/* Right Side */}
      {user ? (
        <View style={styles.rightSection}>
          {/* Profile Icon */}
          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Ionicons name="person-circle" size={32} color="#2E7D32" />
          </TouchableOpacity>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/(tabs)/(auth)/signup")}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoutBtn: {
    backgroundColor: "#E53935",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  logoutText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});