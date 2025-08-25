import { Stack } from "expo-router";
import './globals.css'
import { StatusBar } from "react-native";
import { Provider } from 'react-redux'
import { store } from "@/store/store";

export default function RootLayout() {
  return (

// We had added these options in the stack so that we can customize it like we don't want the route on top of the page
    // Hide the status bar
    <>
    <StatusBar hidden={true} /> 
    <Provider store={store}>
      <Stack
    screenOptions={{
      headerShown: false,
      animation : 'fade',
      animationDuration : 500
    }}
  >
    {/* This will hide the header inside of the */}


    <Stack.Screen 
  name="index"
  options={{
    headerShown: false
  }}
/>


    <Stack.Screen 
    // name of directory
    name="(auth)"
    options={{
      headerShown : false
    }}
    />



    <Stack.Screen
      name="(tabs)"
      options={{
        headerShown : false
      }}
    /> 
    {/* This is to hide the route on the header of movie/[id] route */}
    <Stack.Screen
    name="movie/[id]"
  
    options={{
      headerShown : false
    }}
    /> 
  </Stack>
    </Provider>
  </>
  );
}
