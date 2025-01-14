import { useAuth } from '@/context/authContext'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = {}

const Home = (props: Props) => {
  const { logout } = useAuth()
  const handleLogout = async () => {
    await logout()
  }
  return (
    <View className="flex-1 bg-white">
      <Text>Home</Text>
      <TouchableOpacity onPress={handleLogout}>
        <Text>log out</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})
