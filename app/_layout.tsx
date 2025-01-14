import { Slot, useRouter, useSegments } from 'expo-router'

// Import your global CSS file
import '../global.css'

import { AuthContextProvider, useAuth } from '@/context/authContext'
import React, { useEffect } from 'react'
import { StyleSheet } from 'react-native'

import { MenuProvider } from 'react-native-popup-menu'

type Props = {}

const MainLayout = () => {
  const { isAuthenticated } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    // check if user is authenticated or not
    if (typeof isAuthenticated === 'undefined') return
    const inApp = segments[0] === '(app)'
    if (isAuthenticated && !inApp) {
      // redirect to home
      // replace not going back
      router.replace('/home')
    } else if (isAuthenticated === false) {
      // redirect to sign in
      router.replace('/signIn')
    }
  }, [isAuthenticated])

  return <Slot />
}
const RootLayout = (props: Props) => {
  return (
    <MenuProvider>
      <AuthContextProvider>
        <MainLayout />
      </AuthContextProvider>
    </MenuProvider>
  )
}

export default RootLayout

const styles = StyleSheet.create({})
