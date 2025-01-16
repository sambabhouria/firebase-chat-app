import { useRouter } from 'expo-router'
import React from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import ChatItem from './ChatItem'

type UserType = {
  profileUrl: string
  userId: string
  userName: string
}

type Props = {
  users: UserType[]
}

const ChatList = (props: Props) => {
  const router = useRouter()
  const { users } = props
  return (
    <View className="flex-1">
      <FlatList
        data={users}
        contentContainerStyle={{ flex: 1, paddingVertical: 25 }}
        keyExtractor={(user) => user.userId}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ChatItem
            noBorder={index + 1 === users?.length}
            user={item}
            index={index}
            router={router}
          />
        )}
      />
    </View>
  )
}

export default ChatList

const styles = StyleSheet.create({})
