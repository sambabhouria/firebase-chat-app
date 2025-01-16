import ChatList from '@/components/ChatList'
import { useAuth } from '@/context/authContext'
import { userRef } from '@/firebaseConfig'
import { StatusBar } from 'expo-status-bar'
import { getDocs, query, where } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

import { heightPercentageToDP as hp } from 'react-native-responsive-screen'

type UserType = {
  profileUrl: string
  userId: string
  userName: string
}

const Home = () => {
  const { logout, user } = useAuth()
  const [users, setUsers] = useState<UserType[]>([])
  const getUsers = async () => {
    // Fetch the users from the data base

    const q = query(userRef, where('userId', '!=', user?.uid))
    const querySnapShot = await getDocs(q)
    let data: any = []
    querySnapShot.forEach((doc) => {
      data.push({ ...doc.data() })
    })
    setUsers(data)
  }

  useEffect(() => {
    if (user?.uid) {
      getUsers()
    }
  }, [])
  return (
    <View className="flex-1 bg-white">
      <StatusBar style="light" />
      {users?.length > 0 ? (
        <ChatList users={users} />
      ) : (
        <View className="flex items-center" style={{ top: hp(30) }}>
          <ActivityIndicator size={'large'} />
        </View>
      )}
    </View>
  )
}

export default Home

const styles = StyleSheet.create({})
