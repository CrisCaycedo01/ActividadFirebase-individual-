import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyC3cgTP2Roy4KgCtmmqqkQq85dHmBDQ84Q",
  authDomain: "studiogibli-17c8f.firebaseapp.com",
  projectId: "studiogibli-17c8f",
  storageBucket: "studiogibli-17c8f.firebasestorage.app",
  messagingSenderId: "514623711664",
  appId: "1:514623711664:web:0458057c3f2563de190e75",
  measurementId: "G-R32RJXYLZ1"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };