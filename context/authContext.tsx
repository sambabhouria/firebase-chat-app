import { useStorageState } from '@/hooks/useStorageState'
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

export const AuthContext = createContext<{
  login: ({ email, password }: AuthContextProps) => void
  logout: () => void
  register: ({ email, password, userName, profileUrl }: AuthContextProps) => void
  user: AuthContextProps | null
  isAuthenticated?: boolean
  session?: string | null
  isLoading: boolean
  setUser: Dispatch<SetStateAction<AuthContextProps | null>>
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
  const [user, setUser] = useState<AuthContextProps | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined)
  const [[isLoading, session], setSession] = useStorageState('session')

  useEffect(() => {
    // onAuthStateChanged

    setTimeout(() => {
      setIsAuthenticated(false)
    }, 2000)
  }, [])

  const login = async ({ email, password }: AuthContextProps) => {
    try {
      // Perform sign-in logic here
      setSession('xxx')
    } catch (error) {}
  }

  const logout = async () => {
    try {
      setSession(null)
    } catch (error) {}
  }
  const register = async ({ email, password, userName, profileUrl }: AuthContextProps) => {
    try {
    } catch (error) {}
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
  if (process.env.NODE_ENV !== 'production') {
    if (!value) {
      throw new Error('useAuth must be wrapped in a <AuthContextProvider />')
    }
  }

  return value
}
