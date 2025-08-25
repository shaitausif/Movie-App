import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const SavedCard = ({movie_id, poster_url, title, release_date}: SavedMovies) => {
  return (
    // asChild means the card inside this link is acually clickable
    <Link href={`/movie/${movie_id}`} asChild>
        <TouchableOpacity className='w-[30%]'>
            <Image
                source={{
                    uri : poster_url ?
                    `https://image.tmdb.org/t/p/w500${poster_url}` :   
                    'https://placeholder.co/600x400/1a1a1a/ffffff/png'
                }}
                className='w-full rounded-lg h-52'
                resizeMode='cover'
            />
            <Text className='text-sm font-bold text-white mt-2' numberOfLines={1}>{title}</Text>
            
            <View className='flex-row items-center justify-between'>
                <Text className='text-xs text-light-300 font-medium mt-1'>
                    {release_date?.split("-")[0]}
                </Text>
                {/* <Text className='text-xs uppercase font-medium text-light-300'>Movie</Text> */}
            </View>
        </TouchableOpacity>
    </Link> 
  )
}

export default SavedCard

const styles = StyleSheet.create({})