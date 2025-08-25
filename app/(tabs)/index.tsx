import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'
import SearchBar from '@/components/SearchBar'
import { useRouter } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovies } from '@/services/api'
import MovieCard from '@/components/MovieCard'
import { getTrendingMovies } from '@/services/appwrite'
import TrendingCard from '@/components/TrendingCard'
import { useSelector } from 'react-redux'

const index = () => {

  const router = useRouter()
  //@ts-ignore
  const user = useSelector((state) => state.auth.user)



  const {
    data : trendingMovies,
    loading : trendingLoading,
    error  : trendingError,

  } = useFetch(getTrendingMovies)

  const { data: movies, loading: moviesLoading, error: moviesError } = useFetch(() => (
    fetchMovies({query : ""})
  ))  


  return (
    <View className='bg-primary flex-1'>
      <Image
      source={images.bg}
      className='w-full absolute z-0'
      />
      {/* SrollView is used to make the whole screen scrollable */}
      <ScrollView className='flex-1 px-5' showsVerticalScrollIndicator={false} contentContainerStyle={{
        minHeight : "100%" , paddingBottom : 10
      }}>
          <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto' /> 

          {moviesLoading || trendingLoading ? (
              <ActivityIndicator size={'large'} className='mt-10 self-center' color={"#000ff"} />            
          ) : moviesError || trendingError ? (
            <Text>Error: {moviesError?.message || trendingError ? trendingError?.message : ""}</Text>
          ) : (
            <View className='flex-1 mt-5'>

          <SearchBar 
          placeholder='Search for a Movie'
          onPress={() => router.push('/search')}
          />

            {/* Showing all trending Movies */}
            {
              trendingMovies && (
                <View className='mt-10'>
                  <Text className='text-lg text-white font-bold mb-3'>Trending Movies</Text>

                  <FlatList
                  horizontal
                  ItemSeparatorComponent={() => (
                    <View className='w-4' />
                  )}
                  data={trendingMovies}
                  className='mb-4 mt-3'
                  renderItem={({item, index}) => (
                    <TrendingCard movie={item} index={index} />
                  )}
                  keyExtractor={(item) => item.movie_id.toString()}
                  />
                </View>
              )
            }
          <>
          {/* Showing all the movies  */}
            <Text className='text-lg text-white font-bold mt-5 mb-3'>Latest Movies</Text>
            {/* FlatList in React Native serves the same purpose as using .map() in React — rendering a list of items from an array. */}
            <FlatList
            data={movies}
            renderItem={({item}) => (
              <MovieCard 
              {...item}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            // This will work for individual elements in the list
            columnWrapperStyle={{
              justifyContent : 'flex-start',
              gap : 20,
              paddingRight: 5,
              marginBottom : 10
            }}
            numColumns={3}
            // This className will apply on the entire flatlist 
            className='mt-2 pb-32'
            scrollEnabled={false}
            />
          </>
        </View>
          )}


        
      </ScrollView>
    </View>
  )
}

export default index

const styles = StyleSheet.create({})