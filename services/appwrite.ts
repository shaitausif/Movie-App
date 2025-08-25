import { Client, Databases, ID, Query } from "react-native-appwrite";
import { underDampedSpringCalculations } from "react-native-reanimated/lib/typescript/animation/springUtils";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const SAVED_COLLECTION_ID =
  process.env.EXPO_PUBLIC_APPWRITE_SAVED_COLLECTION_ID!;
const USER_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_USER_COLLECTION_ID!

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

// Track the searches made by a user
export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    // Check if the record of that search has already been stored
    // if a document is found increment the searchCount field by 1
    // if no document is found
    // create a new document in appwrite database -> 1

    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      // The below condition can lead to duplicate documents as the different query can give the same movie and we shouldn't make documents as per the query because that can't give us the unique movie
      // Query.equal("searchTerm",query),
      Query.equal("movie_id", movie.id),
    ]);

    // if the document of this searchQuery exist then update the count of search for it to increase it's chances of being on trending page
    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        {
          count: existingMovie.count + 1,
        }
      );
    } else {
      // And if the document for the search query don't exist then create the one
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        title: movie.title,
      });
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// This function will be responsible for fetching the trending movies searched by the user from appwrote
export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.log(error);
    return undefined;
  }
};



export const toggleSavedMovie = async (
  movie: MovieDetails,
  user_id : string
): Promise<SavedMovies[] | undefined | string | any> => {

  try {

    if(!movie || !user_id){
      throw new Error("UserId and movie are required")
    }


    const isUserExist = await database.listDocuments(
        DATABASE_ID,
        USER_COLLECTION_ID,
        [
            Query.equal("$id",user_id)
        ]
    )

    if(!isUserExist) return "No user found"

    const isSavedMovie = await database.listDocuments(
      DATABASE_ID,
      SAVED_COLLECTION_ID,
      [Query.equal("movie_id", movie.id.toString()), Query.equal("user_id",user_id)]
    );

    if(isSavedMovie.documents.length > 0){

        await database.deleteDocument(
        DATABASE_ID,
        SAVED_COLLECTION_ID,
        isSavedMovie.documents[0].$id
    )
    return false
    }

    const saveMovie = await database.createDocument(
        DATABASE_ID,
        SAVED_COLLECTION_ID,
        ID.unique(),
        {
            movie_id : movie.id.toString(),
            user_id : isUserExist.documents[0].$id,
            poster_url : movie.poster_path,
            title : movie.title
        }
    )
    if(saveMovie) return true


  } catch (error) {
    console.log(error);
    throw error;
  }
};



export const isSavedMovie = async(
  userId : string,
  movie_id : string
) => {
  try {

    if (!userId || !movie_id) {
    throw new Error("userId and movie_id are required");
  }

    const isSaved = await database.listDocuments(
      DATABASE_ID,
      SAVED_COLLECTION_ID,
      [
        Query.equal("user_id",userId),
        Query.equal("movie_id",movie_id)
      ]
    )

    if(isSaved.documents.length > 0) {
      return true
    }

    return false

  } catch (error) {
    console.log(error)
    throw error
  }
}



export const fetchSavedMovies = async(
    user_id: string
): Promise<SavedMovies[] | undefined | string> => {
    try {
        
        const movies = await database.listDocuments(
            DATABASE_ID,
            SAVED_COLLECTION_ID,
            [
                Query.equal("user_id",user_id)
            ]
        )
        if(movies.documents.length < 1){
            return "No movies found"
        }

        return movies.documents as unknown as SavedMovies[]

    } catch (error) {
        console.log(error)
        throw error
    }
}


// Authentication 

export const signUpUser = async(
  username : string,
  email : string,
  password : string
) => {
  try {
      // First I will search if the user with this email or username exists and if it does then return undefined 
      // else create a new document and then return the document 
  
      const isUserExist = await database.listDocuments(
        DATABASE_ID,
        USER_COLLECTION_ID,
        [
          Query.or([
            Query.equal("email",email),
            Query.equal("username",username)
          ])
        ]
      )
      
      if(isUserExist.documents.length > 0) return "User already exists"

      // If there's no user document then create one
      const createUser = await database.createDocument(
        DATABASE_ID,
        USER_COLLECTION_ID,
        ID.unique(),
        {
          email,
          username,
          password
        }
      )

      if(createUser){
        return createUser
      }
      return "Something went wrong"




  } catch (error) {
    console.log(error)
    throw error
  }
}


export const loginUser = async(
  identifier : string,
  password : string
) => {
  try {
    console.log("User")
    const user = await database.listDocuments(
      DATABASE_ID,
      USER_COLLECTION_ID,
      [
        // Query.equal("password",password), It will not work
        Query.or([
          Query.equal("username",identifier),
          Query.equal("email",identifier)
        ])
      ]
    )
    if(user.documents.length === 0) return "No user found"

    if(user.documents[0].password === password){
      return user.documents[0]
    }


    return "Incorrect Password"

  } catch (error) {
    console.log(error)
    throw error
  }
}