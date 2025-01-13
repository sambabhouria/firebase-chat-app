import { Slot } from 'expo-router'

// Import your global CSS file
import '../global.css'

import React from 'react'
import { StyleSheet, View } from 'react-native'

type Props = {}

const RootLayout = (props: Props) => {
  return (
    <View>
      <Slot />
    </View>
  )
}

export default RootLayout

const styles = StyleSheet.create({})
