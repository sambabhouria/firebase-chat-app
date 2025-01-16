import { UserType } from '@/@types'
import ChatRoomHeader from '@/components/ChatRoomHeader'
import CustomKeyboardView from '@/components/CustomKeyboardView'
import MessageList from '@/components/MessageList'
import { Feather } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React, { useState } from 'react'
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'

const ChatRoom = () => {
  const user = useLocalSearchParams<UserType>()
  const router = useRouter()
  const [messages, setMessages] = useState<string>()

  return (
    <CustomKeyboardView inChat={true}>
      <View className="flex-1 bg-white">
        <StatusBar style="dark" />
        <ChatRoomHeader user={user} router={router} />
        <View className="h-3 border-b border-neutral-300" />
        <View className="flex-1 justify-between bg-neutral-100 overflow-visible">
          <View className="flex-1">
            <MessageList messages={messages} />
          </View>
          <View style={{ marginBottom: hp(3) }} className="pt-2">
            {/* <View className="flex-row justify-between items-center mx-3"> */}
            <View className="flex-row justify-between bg-white border p-2 border-neutral-300 rounded-full pl-4 mx-3">
              <TextInput
                placeholder="Type message..."
                className="flex-1 mr-2"
                style={{ fontSize: hp(2) }}
              />
              <TouchableOpacity className="bg-neutral-200 p-2 mr-[1px] rounded-full">
                <Feather name="send" size={hp(2.7)} color={'#737373'} />
              </TouchableOpacity>
            </View>
            {/* </View> */}
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  )
}

export default ChatRoom

const styles = StyleSheet.create({})
