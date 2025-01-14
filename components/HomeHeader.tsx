import { useAuth } from '@/context/authContext'

import { blurhash } from '@/utils/common'
import { AntDesign, Feather } from '@expo/vector-icons'
import { Image } from 'expo-image'
import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { Menu, MenuOptions, MenuTrigger } from 'react-native-popup-menu'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import MenuItems from './CustomMenuItems'
import Divider from './Divider'
type Props = {}

const ios = Platform.OS === 'ios'

// 1H37
const Header = (props: Props) => {
  const { top } = useSafeAreaInsets()
  const { user, logout } = useAuth()

  const handleProfile = () => {}
  const handleSignOut = async () => {
    await logout()
  }

  return (
    <View
      style={{ padding: ios ? top : top + 10 }}
      className="flex-row justify-between px-5 bg-indigo-500 pb-6 rounded-b-3xl shadow"
    >
      <View>
        <Text style={{ fontSize: hp(3) }} className="font-medium text-white">
          Chats
        </Text>
      </View>
      <View>
        <Menu>
          <MenuTrigger
            customStyles={{
              triggerWrapper: {
                // trigger wrapper style
              },
            }}
          >
            <Image
              style={{ height: hp(4.3), aspectRatio: 1, borderRadius: 100 }}
              source={user?.photoURL}
              placeholder={blurhash}
              contentFit="cover"
              transition={1000}
            />
          </MenuTrigger>
          <MenuOptions
            customStyles={{
              optionsContainer: {
                borderRadius: 10,
                borderCurve: 'continuous',
                backgroundColor: 'white',
                marginTop: 40,
                marginLeft: -30,
                shadowOpacity: 0.2,
                shadowOffset: { height: 0, width: 0 },
                width: 160,
              },
            }}
          >
            <MenuItems
              text="Profile"
              action={handleProfile}
              value={''}
              icon={<Feather name="user" size={hp(2)} color={'#737373'} />}
            />
            <Divider />
            <MenuItems
              text="Sign out"
              action={handleSignOut}
              value={''}
              icon={<AntDesign name="logout" size={hp(2)} color={'#737373'} />}
            />
          </MenuOptions>
        </Menu>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({})
