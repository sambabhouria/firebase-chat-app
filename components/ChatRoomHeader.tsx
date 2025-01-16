import { UserType } from '@/@types'
import { blurhash } from '@/utils/common'
import { Entypo, Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { Router, Stack } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'

type Props = {
  user: UserType
  router: Router
}

const ChatRoomHeader = (props: Props) => {
  const { user, router } = props
  return (
    <Stack.Screen
      options={{
        title: '',
        headerShadowVisible: false,
        headerLeft: () => (
          <View className="flex-row items-center gap-4">
            <TouchableOpacity onPress={() => router.back()}>
              <Entypo name="chevron-left" size={hp(4)} color={'#737373'} />
            </TouchableOpacity>
            <View className="flex-row items-center gap-3">
              <Image
                source={user.profileUrl}
                style={{
                  height: hp(4.5),
                  aspectRatio: 1,
                  borderRadius: 100,
                }}
                placeholder={blurhash}
                contentFit="cover"
                transition={500}
              />
              <Text style={{ fontSize: hp(2.5) }} className="text-neutral-700 font-medium">
                {user?.userName}
              </Text>
            </View>
          </View>
        ),
        headerRight: () => (
          <View className="flex-row items-center gap-8">
            <Ionicons name="call" size={hp(2.8)} color={'#737373'} />
            <Ionicons name="videocam" size={hp(2.8)} color={'#737373'} />
          </View>
        ),
      }}
    />
  )
}

export default ChatRoomHeader

const styles = StyleSheet.create({})
