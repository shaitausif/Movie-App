import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'
import { useRouter } from 'expo-router'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '@/feature/authSlice'
import { LogOut } from 'lucide-react-native'

const profile = () => {
  const router = useRouter()
  //@ts-ignore
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()


  return (
    <View className='bg-primary flex-1 px-10'>
      <View className='flex justify-center items-center flex-1 flex-col gap-5'>
        <Image
          source={icons.person}
          className='size-10'
          tintColor={"#fff"}
        />
        <Text className='text-gray-500 text-base'>{user?.username}</Text>
        
        <Text className='text-gray-500 text-base'>{user?.email}</Text>
        <TouchableOpacity
              onPress={() => {
                dispatch(logout())
                router.push('/(auth)/login')
              }}
              className='absolute bottom-40 left-0 gap-5 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50'>
        
                <LogOut color={'white'} />
                <Text className='text-white font-semibold text-base'>Logout</Text>
              </TouchableOpacity>
      </View>
    </View>
  )
}

export default profile

const styles = StyleSheet.create({})