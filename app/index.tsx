import React from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

type Props = {}

const StartPage = (props: Props) => {
  return (
    <View className="flex-1 justify-center items-center">
      <ActivityIndicator size={'large'} color="gray" />
    </View>
  )
}

export default StartPage

const styles = StyleSheet.create({})
