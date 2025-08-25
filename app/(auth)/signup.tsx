import { StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { router } from 'expo-router';
import { useDispatch } from 'react-redux';
import useFetch from '@/services/useFetch';
import { signUpUser } from '@/services/appwrite';
import { login } from '@/feature/authSlice';

const Signup = () => {
  //@ts-ignore
  // const user = useSelector((state) => state.auth.user)
  // if(user){
  //   router.push('/(tabs)')
  // }

  const [email, setemail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setusername] = useState('')
  const dispatch = useDispatch()




  const handleSignUp = async() => {
    if(!username.trim() || !email.trim() || !password.trim()){
        ToastAndroid.show("All the fields are required",ToastAndroid.SHORT)
        return; 
    }

    const userInfo = await signUpUser(username, email, password)
    if(userInfo){
      dispatch(login(userInfo))
      ToastAndroid.show("User Signed up in successfully",ToastAndroid.SHORT)
      return router.push(`/(tabs)`)
    }

    // @ts-ignore
    ToastAndroid.show(userInfo,ToastAndroid.SHORT)

  }

  return (
    <View className="flex-1 bg-gradient-to-b from-purple-900 via-black to-black justify-center items-center px-6">
      
      {/* Card */}
      <View className="w-full max-w-md bg-white  border border-white/20 rounded-2xl p-8 shadow-xl backdrop-blur-xl">
        
        <Text className="text-black text-3xl font-extrabold text-center mb-2">
          Sign Up
        </Text>
        <Text className="text-gray-500 text-md text-center mb-6">
          Sign up to continue
        </Text>

        {/* Email */}
        <TextInput
          keyboardType='email-address'
          placeholder="Enter Email"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setemail}
          className="w-full transition-all duration-300 focus:border-purple-600 px-4 py-3 mb-4 rounded-xl bg-white/20 text-gray-500 border border-white/30"
        />
        <TextInput
          placeholder="Enter Username"
          placeholderTextColor="#aaa"
          value={username}
          onChangeText={setusername}
          className="w-full transition-all duration-300 focus:border-purple-600 px-4 py-3 mb-4 rounded-xl bg-white/20 text-gray-500 border border-white/30"
        />

        {/* Password */}
        <TextInput
          placeholder="Enter Password"
          placeholderTextColor="#aaa"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          className="w-full transition-all duration-300 focus:border-purple-600 px-4 py-3 mb-6 rounded-xl bg-white/20 text-gray-500 border border-white/30"
        />

        {/* Button */}
        <TouchableOpacity
          onPress={handleSignUp}
          className="w-full py-3 bg-purple-600 rounded-xl shadow-lg"
        >
          <Text className="text-white font-semibold text-center text-lg">
            Sign up
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-400">Already have an account? </Text>
          <Text onPress={() => router.push('/(auth)/login')} className="text-blue-400 font-semibold">Login</Text>
        </View>
      </View>
    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({});
