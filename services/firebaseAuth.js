// Import the functions you need from the SDKs you need
import { initializeApp ,getApps} from "firebase/app";
import { initializeAuth , getReactNativePersistence, getAuth} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBLIC-SCJfo4klytVWkeNnETPfvCKcyHe0",
  authDomain: "auth-project-7e62e.firebaseapp.com",
  projectId: "auth-project-7e62e",
  storageBucket: "auth-project-7e62e.firebasestorage.app",
  messagingSenderId: "987287570495",
  appId: "1:987287570495:web:3d8394166edf232261908a"
};
let auth;
if (getApps(). length == 0){
// Initialize Firebase
     const app = initializeApp(firebaseConfig);
    auth = initializeAuth(app , {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
   })
}else {
    auth = getAuth();
}



export default auth;