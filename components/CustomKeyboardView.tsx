import React, { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native'

type Props = {
  children: ReactNode
}

const ios = Platform.OS === 'ios'

const CustomKeyboardView = ({ children }: Props) => {
  return (
    <KeyboardAvoidingView
      behavior={ios ? 'padding' : 'height'}
      style={{
        flex: 1,
      }}
    >
      <ScrollView style={{ flex: 1 }} bounces={false} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default CustomKeyboardView

const styles = StyleSheet.create({})
