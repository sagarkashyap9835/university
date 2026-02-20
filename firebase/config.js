// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// // const firebaseConfig = {
// //   apiKey: "YOUR_API_KEY",
// //   authDomain: "YOUR_AUTH_DOMAIN",
// //   projectId: "YOUR_PROJECT_ID",
// //   storageBucket: "YOUR_STORAGE_BUCKET",
// //   messagingSenderId: "YOUR_MESSAGING_ID",
// //   appId: "YOUR_APP_ID",
// // };
// const firebaseConfig = {
//   apiKey: "AIzaSyCiZx74lRhbSlbj-XW-13WFKjxortujxAI",
//   authDomain: "rentify-699d0.firebaseapp.com",
//   projectId: "rentify-699d0",
//   storageBucket: "rentify-699d0.firebasestorage.app",
//   messagingSenderId: "1013249535750",
//   appId: "1:1013249535750:web:b5efd98e97939b01f17887",
//   measurementId: "G-XYCVPGET1E"
// };

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyCiZx74lRhbSlbj-XW-13WFKjxortujxAI",
//   authDomain: "rentify-699d0.firebaseapp.com",
//   projectId: "rentify-699d0",
//   storageBucket: "rentify-699d0.firebasestorage.app",
//   messagingSenderId: "1013249535750",
//   appId: "1:1013249535750:web:b5efd98e97939b01f17887",
//   measurementId: "G-XYCVPGET1E"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);


import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCiZx74lRhbSlbj-XW-13WFKjxortujxAI",
  authDomain: "rentify-699d0.firebaseapp.com",
  projectId: "rentify-699d0",
  storageBucket: "rentify-699d0.firebasestorage.app",
  messagingSenderId: "1013249535750",
  appId: "1:1013249535750:web:b5efd98e97939b01f17887",
  measurementId: "G-XYCVPGET1E"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export const db = getFirestore(app);