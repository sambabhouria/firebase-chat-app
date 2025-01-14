import { useAuth } from '@/context/authContext'
import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'

type Props = {}

const Home = (props: Props) => {
  const { logout } = useAuth()
  const handleLogout = async () => {
    await logout()
  }
  return (
    <View>
      <Text>Home</Text>
      <Button title="Sign Out" onPress={handleLogout} />
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})
