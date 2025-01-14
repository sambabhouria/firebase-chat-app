import { auth, db } from '@/firebaseConfig'
import { useStorageState } from '@/hooks/useStorageState'
import { FirebaseError } from '@firebase/util'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth'
import { doc, FirestoreError, getDoc, setDoc } from 'firebase/firestore'
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'

type AuthContextProps = {
  email: string
  password: string
  userName?: string
  profileUrl?: string
}

type registerResponseType = Promise<{
  success: boolean
  userId?: string
  msg?: string
}> | null

type loginResponseType = Promise<{
  success: boolean
  msg?: string
}> | null

type logoutResponseType = Promise<{ success: boolean; msg: string }> | null

export const AuthContext = createContext<{
  login: ({ email, password }: AuthContextProps) => loginResponseType
  logout: () => logoutResponseType
  register: ({ email, password, userName, profileUrl }: AuthContextProps) => registerResponseType
  user: any | null
  isAuthenticated?: boolean
  session?: string | null
  isLoading: boolean
  setUser: Dispatch<SetStateAction<User | null>>
  setIsAuthenticated: Dispatch<SetStateAction<boolean | undefined>>
}>({
  login: () => null,
  logout: () => null,
  register: () => null,
  user: null,
  session: null,
  isLoading: false,
  isAuthenticated: false,
  setUser: () => null,
  setIsAuthenticated: () => null,
})

export function AuthContextProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined)
  const [[isLoading, session], setSession] = useStorageState('session')

  useEffect(() => {
    // onAuthStateChanged
    const unsub = onAuthStateChanged(auth, (user: User | null) => {
      if (user) {
        setIsAuthenticated(true)
        setUser(user)
        updateUserData(user.uid)
      } else {
        setIsAuthenticated(false)
        setUser(null)
      }
    })
    return unsub
  }, [])

  const updateUserData = async (userId: string) => {
    const docRef = doc(db, 'users', userId)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      let data = docSnap.data()
      console.log('🚀 ~ updateUserData ~ data:', data)
      console.log('🚀 ~ updateUserData ~ user:', user)

      user && setUser({ ...user, photoURL: data?.profileUrl, uid: data?.userId })
    }
  }

  const login = async ({ email, password }: AuthContextProps) => {
    try {
      // Perform sign-in logic here
      // setSession('xxx')
      const response = await signInWithEmailAndPassword(auth, email, password)
      return {
        success: true,
      }
    } catch (error: FirebaseError | FirestoreError | unknown) {
      let msg = 'Unknow error'
      if (error instanceof FirebaseError || error instanceof FirestoreError) {
        msg = error?.message
        if (msg.includes('(auth/invalid-email)')) msg = 'Invalid Email'
        if (msg.includes('(auth/invalid-credential)')) msg = 'Wrong credentials'
      }
      return {
        success: false,
        msg,
      }
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      return {
        success: true,
        msg: 'lougout done with success',
      }
    } catch (error: any) {
      return {
        success: false,
        msg: 'logout failed' + error?.message,
      }
    }
  }
  const register = async ({ email, password, userName, profileUrl }: AuthContextProps) => {
    try {
      const response = await createUserWithEmailAndPassword(auth, email, password)
      await setDoc(doc(db, 'users', response?.user.uid), {
        userName,
        profileUrl,
        userId: response?.user?.uid,
      })

      return {
        success: true,
        userId: response?.user?.uid,
      }
    } catch (error: FirebaseError | FirestoreError | unknown) {
      let msg = 'Unknow error'
      if (error instanceof FirebaseError || error instanceof FirestoreError) {
        msg = error?.message
        if (msg.includes('(auth/invalid-email)')) msg = 'Invalid Email'
        if (msg.includes('(auth/email-already-in-use)')) msg = 'Email already exists'
      }
      return {
        success: false,
        msg,
      }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        register,
        setUser,
        setIsAuthenticated,
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// This hook can be used to access the user info.
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) {
    throw new Error('useAuth must be wrapped in a <AuthContextProvider />')
  }
  return value
}
