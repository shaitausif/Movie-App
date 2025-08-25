import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { MotiView } from 'moti'


const TabIcon = ({title, focused, icon}: any) => {
    if(!focused){
        return (
            <View className='justify-center items-center size-full mt-4 rounded-full'>
                <Image
                source={icon}
                tintColor={"#A8B5DB"}
                className='size-5'
                />
            </View>    
        )
    }
    return (
        <>
        <MotiView
        from={{opacity : 0, scale : 0}}
        animate={{opacity : 1, scale : 1}}
        transition={{type : "timing", duration : 500}}
        
        >
            <ImageBackground 
        
                    source={images.highlight}
                    className='flex flex-1 flex-row w-full min-w-[112px] min-h-16 mt-4 justify-center items-center overflow-hidden rounded-full'
                    >
                        <Image
                        className='size-5'
                        tintColor={'#151312'}
                        source={icon}
                        />
                        <Text className='text-base text-secondary font-semibold ml-2'>{title}</Text>
                    </ImageBackground>
        </MotiView>
                    </>
    )
}


const _layout = () => {
  return (
    
    <Tabs
    
        screenOptions={{
            tabBarShowLabel : false,
            tabBarItemStyle : {
                width : "100%",
                height : "100%",
                justifyContent : "center",
                alignItems : "center"
            },
            // Styling the Tab bar itself
            tabBarStyle : {
                backgroundColor : "#0f0D23",
                borderRadius : 50,
                marginHorizontal : 20,
                marginBottom : 36,
                height : 52,
                position : "absolute",
                overflow : 'hidden',
                borderWidth : 1,
                borderColor : "#0f0D23"
            }
        }}

    >
        {/* Tabs allow us to modify how our bottom navigation should look like */}
        <Tabs.Screen
        name='index'
        options={{
            title : 'Home',
            headerShown : false,
            // In this callback I am getting access to the state of this specific Icon whether it has been clicked or not
            tabBarIcon : ({ focused }) => (
                <TabIcon
                focused={focused}
                title="Home"
                icon={icons.home}
                />
            )
        }}
        />
        <Tabs.Screen
        name='search'
        options={{
            title : 'Search',
            headerShown : false,
            tabBarIcon : ({ focused }) => (
                <TabIcon
                focused={focused}
                title="Search"
                icon={icons.search}
                />
            )
        }}
        />
        <Tabs.Screen
        name='saved'
        options={{
            title : 'Saved',
            headerShown : false,
            tabBarIcon : ({ focused }) => (
                <TabIcon
                focused={focused}
                title="Saved"
                icon={icons.save}
                />
            )
        }}
        />
        <Tabs.Screen
        name='profile'
        options={{
            title : 'Profile',
            headerShown : false,
            tabBarIcon : ({ focused }) => (
                <TabIcon
                focused={focused}
                title="Profile"
                icon={icons.person}
                />
            )
        }}
        />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})