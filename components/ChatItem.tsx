import { blurhash } from '@/utils/common'
import { Image } from 'expo-image'
import { Router } from 'expo-router'
import React from 'react'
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

  const opneChatRoom = () => router.push({ pathname: '/chatRoom', params: user })
  return (
    <TouchableOpacity
      className={`flex-row justify-between mx-4 items-center gap-3 mb-4 pb-2 ${
        noBorder ? '' : ' border-b border-b-neutral-200'
      }`}
      onPress={opneChatRoom}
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
            Time
          </Text>
        </View>
        <Text style={{ fontSize: hp(1.6) }} className="font-medium text-neutral-500">
          Last message
        </Text>
      </View>
    </TouchableOpacity>
  )
}

export default ChatItem

const styles = StyleSheet.create({})
