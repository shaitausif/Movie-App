import { Image, RefreshControl, StyleSheet, Text, ToastAndroid, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FlatList } from "react-native";
import SavedCard from "@/components/SavedCard";
import { fetchSavedMovies, isSavedMovie } from "@/services/appwrite";
import { images } from "@/constants/images";

const saved = () => {
  // @ts-ignore
  const user = useSelector((state) => state.auth.user);
  const [savedMovies, setsavedMovies] = useState<SavedMovies[]>([])
  const [refreshing, setrefreshing] = useState(false)




   const getSavedMovies = async() => {
     try {
       const result = await fetchSavedMovies(user.$id)
 
       if(typeof result === 'string'){
         return ToastAndroid.show(result,ToastAndroid.SHORT)
       }
 
       
       console.log(result)
       // @ts-ignore
       setsavedMovies(result)
       ToastAndroid.show("Fetched Movies",ToastAndroid.SHORT)
 
 
     } catch (error) {
      console.log(error)
      throw error
     }
    }

  useEffect(() => {
    getSavedMovies()
  },[])


  const onRefresh = useCallback(async () => {
    setrefreshing(true);
    await getSavedMovies();
    setrefreshing(false);
  }, []);


  return (
    <View className="bg-primary flex-1 px-10 py-20">
      {savedMovies.length > 0 && (<Text className='text-lg text-white font-bold mb-3'>Saved Movies</Text>)}
      <Image
            source={images.bg}
            className='w-full absolute z-0'
            />
      <View className="">
        <FlatList
          data={savedMovies}
          renderItem={({ item }) => <SavedCard {...item} />}
          keyExtractor={(item) => item.user_id.toString()}
          // This will work for individual elements in the list
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            marginBottom: 10,
          }}
          numColumns={3}
          // This className will apply on the entire flatlist
          className="mt-2 pb-32"
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View className="flex justify-center items-center w-full h-[40vh]">
              <Text className="text-gray-400 text-2xl">No Videos Saved</Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

export default saved;

const styles = StyleSheet.create({});
