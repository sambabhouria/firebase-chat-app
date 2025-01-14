import { StatusBar } from 'expo-status-bar'
import React, { useRef, useState } from 'react'
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

import CustomKeyboardView from '@/components/CustomKeyboardView'
import Loading from '@/components/Loading'
import { useAuth } from '@/context/authContext'
import { Feather, Octicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen'

type Props = {}

const SignUp = (props: Props) => {
  const router = useRouter()
  const { register } = useAuth()
  const emailRef = useRef('')
  const passwordRef = useRef('')
  const usernameRef = useRef('')
  const profileRef = useRef('')

  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!emailRef.current || !passwordRef.current || !usernameRef.current || !profileRef.current) {
      Alert.alert('Sign Up', 'Please fill all the fields!')
      return
    }
    // register process
    setLoading(true)

    try {
      let response = await register({
        email: emailRef.current,
        password: passwordRef.current,
        userName: usernameRef.current,
        profileUrl: profileRef.current,
      })
      if (!response?.success) {
        Alert.alert('Sing Up', response?.msg)
      }
    } catch (error) {
      console.log('Error', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <CustomKeyboardView>
      <StatusBar style="dark" />
      {/* sign in image */}
      <View style={styles.contentWrapper} className="flex-1 gap-12">
        <View className=" items-center">
          <Image style={styles.image} source={require('@/assets/images/register.png')} />
        </View>
        <View className="gap-10">
          <Text
            style={styles.signinText}
            className="font-bold tracking-wider text-center text-neutral-800"
          >
            Sign Up
          </Text>
          {/* input  */}
          <View className="gap-4">
            <View
              style={styles.inputWrapper}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Feather name="user" size={hp(2.7)} color={'gray'} />
              <TextInput
                style={{ fontSize: hp(2) }}
                onChangeText={(value) => (usernameRef.current = value)}
                className="flex-1 font-semibold text-neutral-700"
                placeholder="User Name"
                placeholderTextColor={'gray'}
              />
            </View>

            <View
              style={styles.inputWrapper}
              className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
            >
              <Octicons name="mail" size={hp(2.7)} color={'gray'} />
              <TextInput
                style={{ fontSize: hp(2) }}
                onChangeText={(value) => (emailRef.current = value)}
                className="flex-1 font-semibold text-neutral-700"
                placeholder="Email address"
                placeholderTextColor={'gray'}
              />
            </View>
            <View className="gap-3">
              <View
                style={styles.inputWrapper}
                className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
              >
                <Octicons name="lock" size={hp(2.7)} color={'gray'} />
                <TextInput
                  style={{ fontSize: hp(2) }}
                  secureTextEntry
                  onChangeText={(value) => (passwordRef.current = value)}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Password"
                  placeholderTextColor={'gray'}
                />
              </View>

              <View
                style={styles.inputWrapper}
                className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl"
              >
                <Feather name="image" size={hp(2.7)} color={'gray'} />
                <TextInput
                  style={{ fontSize: hp(2) }}
                  onChangeText={(value) => (profileRef.current = value)}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Profile url"
                  placeholderTextColor={'gray'}
                />
              </View>
            </View>
            {/* submit button */}
            <View>
              {loading ? (
                <View className="flex-row justify-center">
                  <Loading size={hp(6.5)} />
                </View>
              ) : (
                <TouchableOpacity
                  onPress={handleRegister}
                  style={{ height: hp(6.5) }}
                  className="bg-indigo-500 rounded-xl justify-center items-center"
                >
                  <Text
                    style={{ fontSize: hp(2.7) }}
                    className="text-white font-bold tracking-wider"
                  >
                    Sign Up
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* sign up text */}
            <View className="flex-row justify-center">
              <Text style={{ fontSize: hp(1.8) }} className="font-semibold text-neutral-500">
                Aready have an account
              </Text>
              <TouchableOpacity onPress={() => router.push('/signIn')}>
                <Text style={{ fontSize: hp(1.8) }} className="font-bold text-indigo-500">
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  )
}

export default SignUp

const styles = StyleSheet.create({
  image: {
    height: hp(20),
    resizeMode: 'contain',
  },
  contentWrapper: {
    paddingTop: hp(7),
    paddingHorizontal: wp(5),
  },
  signinText: {
    fontSize: hp(4),
  },
  inputWrapper: {
    height: hp(7),
  },
})
