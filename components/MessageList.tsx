import { DocumentData } from 'firebase/firestore'
import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import MessageItem from './MessageItem'

type Props = {
  messages?: DocumentData[]
  currentUser: any
}

const MessageList = (props: Props) => {
  const { messages, currentUser } = props
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 10 }}>
      {messages?.map((message, index) => (
        <MessageItem message={message} key={index} currentUser={currentUser} />
      ))}
    </ScrollView>
  )
}

export default MessageList

const styles = StyleSheet.create({})
