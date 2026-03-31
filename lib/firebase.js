// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBwWeAUPb8NVMu8u5MDay7WSY1vW8J2RCo",
  authDomain: "trustedsystem-dd8f3.firebaseapp.com",
  projectId: "trustedsystem-dd8f3",
  storageBucket: "trustedsystem-dd8f3.firebasestorage.app",
  messagingSenderId: "1082173511429",
  appId: "1:1082173511429:web:4cc6dbc468e888a907c96c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);