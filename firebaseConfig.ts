// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getReactNativePersistence, initializeAuth } from 'firebase/auth'
import { collection, getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import AsyncStorage from '@react-native-async-storage/async-storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCNlarbFhm1A9WasAvk7fUAjaBrE76i2vU',
  authDomain: 'chat-app-2cb78.firebaseapp.com',
  projectId: 'chat-app-2cb78',
  storageBucket: 'chat-app-2cb78.firebasestorage.app',
  messagingSenderId: '240024536890',
  appId: '1:240024536890:web:a083711d32272d3e883203',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})

export const db = getFirestore(app)

export const userRef = collection(db, 'users')
export const roomRef = collection(db, 'rooms')
