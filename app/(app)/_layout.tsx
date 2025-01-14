import HomeHeader from '@/components/HomeHeader'
import { Stack } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'

type Props = {}

const AppLayout = (props: Props) => {
  return (
    <Stack>
      <Stack.Screen
        name="home"
        options={{
          header: () => <HomeHeader />,
        }}
      />
    </Stack>
  )
}

export default AppLayout

const styles = StyleSheet.create({})
