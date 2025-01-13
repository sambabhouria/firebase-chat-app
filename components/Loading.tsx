import LottieView from 'lottie-react-native'
import React from 'react'
import { StyleSheet, View } from 'react-native'

type Props = {
  size: number
}

const Loading = (props: Props) => {
  const { size } = props
  return (
    <View style={{ height: size, aspectRatio: 1 }}>
      <LottieView
        style={{ flex: 1 }}
        source={require('@/assets/images/loading.json')}
        autoPlay
        loop
      />
    </View>
  )
}

export default Loading

const styles = StyleSheet.create({})
