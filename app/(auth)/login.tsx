import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { router } from 'expo-router';
import { ToastAndroid } from 'react-native';
import useFetch from '@/services/useFetch';
import { loginUser } from '@/services/appwrite';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '@/feature/authSlice';

const Login = () => {

  //@ts-ignore
    // const user = useSelector((state) => state.auth.user)
    // if(user){
    //   router.push('/(tabs)')
    // }
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch()


  const handleLogin = async() => {
    try {
      if(!identifier.trim() || !password.trim()){
      
        ToastAndroid.show("Both the fields are required",ToastAndroid.SHORT)
      return;
    } 

    const userInfo = await loginUser(identifier, password)

    if(typeof userInfo === 'string'){
      ToastAndroid.show(userInfo,ToastAndroid.SHORT)
      return;
    }


    if(userInfo){
      dispatch(login(userInfo))
      ToastAndroid.show("User logged in successfully",ToastAndroid.SHORT)
      return router.push(`/(tabs)`)
    }

    // @ts-ignore
    } catch (error) {
      console.log(error)
      throw error
    }

  }

  return (
    <View className="flex-1 bg-gradient-to-b from-purple-900 via-black to-black justify-center items-center px-6">
      
      {/* Card */}
      <View className="w-full max-w-md bg-white  border border-white/20 rounded-2xl p-8 shadow-xl backdrop-blur-xl">
        
        <Text className="text-black text-3xl font-extrabold text-center mb-2">
          Welcome Back 
        </Text>
        <Text className="text-gray-500 text-md text-center mb-6">
          Login to continue
        </Text>

        {/* Email */}
        <TextInput
          placeholder="Enter Email or Username"
          placeholderTextColor="#aaa"
          value={identifier}
          onChangeText={setIdentifier}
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
          onPress={handleLogin}
          className="w-full py-3 bg-purple-600 rounded-xl shadow-lg"
        >
          <Text className="text-white font-semibold text-center text-lg">
            Login
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-400">Don't have an account? </Text>
          <Text onPress={() => router.push('/(auth)/signup')} className="text-blue-400 font-semibold">Sign Up</Text>
        </View>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({});
