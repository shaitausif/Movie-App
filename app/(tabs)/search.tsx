import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import { useRouter } from "expo-router";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { updateSearchCount } from "@/services/appwrite";

const search = () => {
  const router = useRouter();
  const [searchQuery, setsearchQuery] = useState("");
  const inputRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
    if (inputRef.current) {
      // @ts-ignore
      inputRef.current?.focus();
    }
  }, 100); // small delay ensures the input is mounted

  return () => clearTimeout(timer);
  },)

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(() => fetchMovies({ query: searchQuery }), false);

  useEffect(() => {
  
    const timeoutId = setTimeout( async () => {
      if (searchQuery.trim()) {
        await loadMovies();
        
      } else {
        reset();
      }
    },500)
    
    // The above setTimeout will execute the loadMovies function after 500ms of searchQuery change but if searchQuery changes before 500ms then the below function clearthe Timeout and new one will run
    // Before running the new effect, React runs the cleanup of the previous one.
    return () => clearTimeout(timeoutId)
  }, [searchQuery]);


  useEffect(() => {
    if(movies?.length > 0 && movies?.[0]){
      // Update the search count as the movie changes because if the movies are changing that means user is searching
           updateSearchCount(searchQuery , movies?.[0])
    }
  },[movies])

  
  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="flex-1 absolute z-0 w-full"
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}

        // It allows to specify what the user will see if there's nothing in the list
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery.trim() ? "No movies found" : "Search for a movie" }
              </Text>
            </View>
          ) : null
        }

        // This proper will show the header component of the list Item
        // which will render at the top of all the items
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>
            <View className="my-5">
              <SearchBar 
                ref={inputRef}
                placeholder="Search movies..."
                value={searchQuery}
                onChangeText={(text: string) => setsearchQuery(text)}
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator
                size={"large"}
                color={"#0000ff"}
                className="my-3"
              />
            )}
            {moviesError && (
              <Text className="text-red-500 px-5 my-3">
                Error: {moviesError.message}
              </Text>
            )}
            {!moviesError &&
              !moviesLoading &&
              searchQuery.trim() &&
              movies?.length > 0 && (
                <Text className="text-xl text-white font-bold">
                  Search Results for{" "}
                  <Text className="text-accent">{searchQuery}</Text>
                </Text>
              )}
          </>
        }
      />
    </View>
  );
};

export default search;

const styles = StyleSheet.create({});
