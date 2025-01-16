import { UserType } from '@/@types'
import ChatRoomHeader from '@/components/ChatRoomHeader'
import CustomKeyboardView from '@/components/CustomKeyboardView'
import MessageList from '@/components/MessageList'
import { useAuth } from '@/context/authContext'
import { db } from '@/firebaseConfig'
import { getRoomId } from '@/utils/common'
import { Feather } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import {
  addDoc,
  collection,
  doc,
  DocumentData,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  Timestamp,
} from 'firebase/firestore'
import React, { useEffect, useRef, useState } from 'react'
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'

const ChatRoom = () => {
  const user = useLocalSearchParams<UserType>()
  const {
    user: {
      auth: { currentUser },
    },
  } = useAuth()

  const router = useRouter()
  const [messages, setMessages] = useState<DocumentData[]>()
  const textRef = useRef('') // usefull it's not reerender page every time we time somethings
  const inputRef = useRef<TextInput>(null)
  const scrollViewRef = useRef<ScrollView>(null)

  const createRoomIfNotExists = async () => {
    // roomId
    let roomId = getRoomId(user?.userId, currentUser?.uid)
    await setDoc(doc(db, 'rooms', roomId), {
      roomId,
      createdAt: Timestamp.fromDate(new Date()),
    })
  }

  const handleSendMessage = async () => {
    let message = textRef?.current?.trim()
    if (!message) return
    try {
      let roomId = getRoomId(user?.userId, currentUser?.uid)
      const docRef = doc(db, 'rooms', roomId)
      const messageRef = collection(docRef, 'messages')
      textRef.current = ''
      if (inputRef) inputRef?.current?.clear()

      const newDoc = await addDoc(messageRef, {
        userId: currentUser?.uid,
        text: message,
        email: currentUser?.email,
        createdAt: Timestamp.fromDate(new Date()),
      })
    } catch (error: any) {
      Alert.alert('Message', error?.message)
    }
  }

  const updateScrollView = () => {
    setTimeout(() => {
      scrollViewRef?.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  useEffect(() => updateScrollView(), [messages?.length])

  useEffect(() => {
    createRoomIfNotExists()
    let roomId = getRoomId(user?.userId, currentUser?.uid)
    const docRef = doc(db, 'rooms', roomId)
    const messageRef = collection(docRef, 'messages')
    const q = query(messageRef, orderBy('createdAt', 'asc'))
    let unsub = onSnapshot(q, (snapshot) => {
      let allMessages = snapshot.docs.map((doc) => {
        return doc.data()
      })
      setMessages([...allMessages])
    })
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', updateScrollView)

    return () => {
      unsub()
      keyboardDidShowListener.remove()
    }
  }, [])
  return (
    <CustomKeyboardView inChat={true}>
      <View className="flex-1 bg-white">
        <StatusBar style="dark" />
        <ChatRoomHeader user={user} router={router} />
        <View className="h-3 border-b border-neutral-300" />
        <View className="flex-1 justify-between bg-neutral-100 overflow-visible">
          <View className="flex-1">
            <MessageList
              scrollViewRef={scrollViewRef}
              messages={messages}
              currentUser={currentUser}
            />
          </View>
          <View style={{ marginBottom: hp(3) }} className="pt-2">
            {/* <View className="flex-row justify-between items-center mx-3"> */}
            <View className="flex-row justify-between bg-white border p-2 border-neutral-300 rounded-full pl-4 mx-3">
              <TextInput
                ref={inputRef}
                placeholder="Type message..."
                className="flex-1 mr-2"
                style={{ fontSize: hp(2) }}
                onChangeText={(value) => (textRef.current = value)}
              />
              <TouchableOpacity
                onPress={handleSendMessage}
                className="bg-neutral-200 p-2 mr-[1px] rounded-full"
              >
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
