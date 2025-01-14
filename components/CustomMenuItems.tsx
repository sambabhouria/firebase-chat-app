import React, { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { MenuOption } from 'react-native-popup-menu'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'

export enum IconType {
  MaterialIcon,
  FontAwesomeIcon,
  Ionicons,
  Feather,
}

// type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

type Props = {
  text: string
  action: (value: string) => void
  value: string
  icon: ReactNode
  // icon: {
  //   name:
  //     | { type: IconType.MaterialIcon; name: keyof typeof MaterialIcons.glyphMap }
  //     | { type: IconType.FontAwesomeIcon; name: keyof typeof FontAwesome.glyphMap }
  //     | { type: IconType.FontAwesomeIcon; name: keyof typeof Feather.glyphMap }
  //     | { type: IconType.Ionicons; name: keyof typeof Ionicons.glyphMap }
  //   size: number
  // }
}

const MenuItems = (props: Props) => {
  const { text, action, value, icon } = props
  return (
    <MenuOption onSelect={() => action(value)}>
      <View className="px-4 flex-row justify-between items-center">
        <Text style={{ fontSize: hp(1.7) }} className="font-semibold text-neutral-600">
          {text}
        </Text>
        {icon}
      </View>
    </MenuOption>
  )
}

export default MenuItems

const styles = StyleSheet.create({})
