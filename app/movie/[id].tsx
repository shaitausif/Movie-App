import { Image, ScrollView, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovieDetails } from '@/services/api'
import { icons } from '@/constants/icons'
import { useSelector } from 'react-redux'
import { isSavedMovie, toggleSavedMovie } from '@/services/appwrite'
import Saved, { Bookmark, Camera } from 'lucide-react-native'

interface MovieInfoProps{
  label : string
  value? : string | number | null
}

const MovieInfo = ({label, value}: MovieInfoProps) => (
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-light-200 font-normal text-sm'>{label}</Text>
    <Text className='text-light-100 font-bold text-sm mt-2'>{value || "N/A"}</Text>
  </View>
)


const MovieDetails = () => {
  const {id} = useLocalSearchParams()
  // @ts-ignore
  const user = useSelector((state) => state.auth.user)

  const [isSaved, setisSaved] = useState(false)


  const { data : movie , loading} = useFetch(() => fetchMovieDetails(id.toString()))


  useEffect(() => {
    const isSavedMovies = async() => {
      try {
        //@ts-ignore
      const result = await isSavedMovie(user.$id, movie?.id.toString()!)
      console.log(result)
      setisSaved(result)
      } catch (error) {
        console.log(error)
        throw error
      }
    } 
    isSavedMovies();
  },[movie])


  const handleToggleSave = async() => {
    try {
      //@ts-ignore
      const result = await toggleSavedMovie(movie, user.$id)
      console.log(result)
      setisSaved(result)
      ToastAndroid.show(result ? "Movie Saved" : "Movie Removed from Saved",ToastAndroid.SHORT)
    } catch (error) {
      console.log(error)
      throw error
    }
  }
  
  return (
    <View className='bg-primary flex-1 relative`'>
      <ScrollView contentContainerStyle={{paddingBottom : 60}}>
        <View>
          <Image
          source={{
            uri : `https://image.tmdb.org/t/p/w500${movie?.poster_path}`
          }}
          className='w-full h-[550px]' 
          resizeMode='stretch'
          />
        </View>
        <View className='flex-col items-start justify-center mt-5 px-5'>
          <View className='flex-1 w-full flex flex-row justify-between'>
            <Text className='font-bold text-xl text-white'>{movie?.title}</Text>
            <Text
            onPress={handleToggleSave}
            className=''>
                          <Bookmark color={`${isSaved ? '#d7a64b' : 'gray'}`} size={25} fill={`${isSaved ? '#d7a64b' : ''}`} />
            </Text>
          </View>
          <View className='flex-row items-center gap-x-1 mt-2'>
            <Text className='text-light-200 text-sm '>{movie?.release_date?.split("-")[0]}</Text>
            <Text className='text-light-200 text-sm '>{movie?.runtime}m</Text>
          </View>
          <View className='flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
            <Image
            className='size-4'
            source={icons.star}
            />
            <Text className='text-white font-bold text-sm'>{Math.round(movie?.vote_average!) ?? 0}/10</Text>
            <Text className='text-light-200 text-sm '>{movie?.vote_count} votes</Text>
          </View>
          <MovieInfo label='Overview' value={movie?.overview} />
          <MovieInfo label='Genres' value={movie?.genres.map((g) => g.name).join(' - ') || "N/A"} />
            <View className='flex  flex-row gap-6 justify-between w-1/2'>
              <MovieInfo 
                label='Budget'
                value={`$${Math.round(movie?.budget!/1_000_000 )} million`}
              />
              <MovieInfo
                label='Revenue'
                value={`$${Math.round(movie?.revenue!/1_000_000)} million`}
              />
            </View>
            <View className='mb-10'>
              <MovieInfo
              label='Production Companies'
              value={movie?.production_companies.map((company) => company.name).join(' - ') || "N/A"}
            />
            </View>
        </View>

      </ScrollView>
      <TouchableOpacity
      onPress={() => router.back()}
      className='absolute bottom-10 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50'>

        <Image
        source={icons.arrow}
        className='size-5 mr-1 mt-0.5 rotate-180' 
        tintColor={"#fff"}
        />
        <Text className='text-white font-semibold text-base'>Go Back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default MovieDetails

const styles = StyleSheet.create({})