


// import { Stack } from "expo-router";
// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase/config";

// export default function RootLayout() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, []);

//   if (loading) return null;

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       {user ? (
//         <Stack.Screen name="(tabs)" />
//       ) : (
//         <Stack.Screen name="(tabs)/(auth)/signup" />
//       )}
//     </Stack>
//   );
// }

// import { Stack } from "expo-router";
// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase/config";

// export default function RootLayout() {
//   const [user, setUser] = useState(undefined);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });

//     return unsubscribe;
//   }, []);

//   if (user === undefined) return null;

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       {user ? (
//         <Stack.Screen name="(tabs)" />
//       ) : (
//         <Stack.Screen name="(tabs)/(auth)" />
//       )}
//     </Stack>
//   );
// }


import { Slot, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";

export default function RootLayout() {
  const [user, setUser] = useState(undefined);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (user === undefined) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)/signup");
    } else if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, segments]);

  return <Slot />;
}