import React, { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native'

type Props = {
  children: ReactNode
  inChat?: boolean
}

const ios = Platform.OS === 'ios'

const CustomKeyboardView = ({ children, inChat }: Props) => {
  let kavConfig = {}
  let scrollViewConfig = {}
  if (inChat) {
    kavConfig = { keyboardVerticalOffset: 90 }
    scrollViewConfig = { contentContainerStyle: { flex: 1 } }
  }

  return (
    <KeyboardAvoidingView
      behavior={ios ? 'padding' : 'height'}
      {...kavConfig}
      style={{
        flex: 1,
      }}
    >
      <ScrollView
        // this push all items in the initially place
        // contentContainerStyle={{
        //   flex: 1,
        // }}
        {...scrollViewConfig}
        style={{ flex: 1 }}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default CustomKeyboardView

const styles = StyleSheet.create({})
