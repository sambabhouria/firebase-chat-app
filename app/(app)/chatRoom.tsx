import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const ChatRoom = () => {
  const user = useLocalSearchParams()
  console.log('🚀 ~ ChatRoom ~ user:', user)

  return (
    <View>
      <Text>ChatRoom</Text>
    </View>
  )
}

export default ChatRoom

const styles = StyleSheet.create({})
