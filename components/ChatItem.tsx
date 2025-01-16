import { useAuth } from '@/context/authContext'
import { db } from '@/firebaseConfig'
import { blurhash, formatDate, getRoomId } from '@/utils/common'
import { Image } from 'expo-image'
import { Router } from 'expo-router'
import { collection, doc, DocumentData, onSnapshot, orderBy, query } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen'

type UserType = {
  profileUrl: string
  userId: string
  userName: string
}

type Props = {
  user: UserType
  index: number
  noBorder: boolean
  router: Router
}

const ChatItem = (props: Props) => {
  const { user, noBorder, router } = props
  const [lasMessages, setLastMessages] = useState<DocumentData | null>(null)
  const openChatRoom = () => router.push({ pathname: '/chatRoom', params: user })
  const {
    user: {
      auth: { currentUser },
    },
  } = useAuth()

  const renderTime = () => {
    if (lasMessages) {
      let date = lasMessages?.createdAt
      return formatDate(new Date(date?.seconds * 1000))
    }
  }

  const renderLastMessage = () => {
    if (typeof lasMessages === 'undefined') return 'Loading...'
    if (lasMessages) {
      if (currentUser?.uid === lasMessages?.uid) return 'You ' + lasMessages
      return lasMessages?.text
    } else {
      return 'Say Hi 👋'
    }
  }

  useEffect(() => {
    let roomId = getRoomId(user?.userId, currentUser?.uid)
    const docRef = doc(db, 'rooms', roomId)
    const messageRef = collection(docRef, 'messages')
    const q = query(messageRef, orderBy('createdAt', 'desc'))
    let unsub = onSnapshot(q, (snapshot) => {
      let allMessages = snapshot.docs.map((doc) => {
        return doc.data()
      })
      setLastMessages(allMessages[0] ? allMessages[0] : null)
    })
    return unsub
  }, [])

  return (
    <TouchableOpacity
      className={`flex-row justify-between mx-4 items-center gap-3 mb-4 pb-2 ${
        noBorder ? '' : ' border-b border-b-neutral-200'
      }`}
      onPress={openChatRoom}
    >
      {/* <Image
        source={{ uri: user?.profileUrl }}
        style={{ height: hp(8), width: wp(8), aspectRatio: 1 }}
        className="rounded-full"
      /> */}

      <Image
        style={{
          height: hp(8),
          width: wp(8),
          aspectRatio: 1,
          borderRadius: 100,
        }}
        source={user?.profileUrl}
        placeholder={blurhash}
        contentFit="cover"
        transition={500}
      />
      {/* name and last message */}
      <View className="flex-1 gap-1">
        <View className="flex-row justify-between">
          <Text style={{ fontSize: hp(1.8) }} className="font-semibold text-neutral-800">
            {user?.userName}
          </Text>
          <Text style={{ fontSize: hp(1.6) }} className="font-medium text-neutral-500">
            {renderTime()}
          </Text>
        </View>
        <Text style={{ fontSize: hp(1.6) }} className="font-medium text-neutral-500">
          {renderLastMessage()}
        </Text>
      </View>
    </TouchableOpacity>
  )
}

export default ChatItem

const styles = StyleSheet.create({})
