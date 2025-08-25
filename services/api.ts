export const TMDB_CONFIG = {
    BASE_URL : 'https://api.themoviedb.org/3',
    API_KEY : process.env.EXPO_PUBLIC_TMDB_API_KEY,
    headers : {
        accept : "application/json",
        Authorization : `Bearer ${process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN}`
    }
}

export const fetchMovies = async({query}: { query : string}) => {
    const endpoint = query ? 
    `${TMDB_CONFIG.BASE_URL}/search/movie?query=${query}`
     : `${TMDB_CONFIG.BASE_URL}/discover/movie?sortBy=popularity.desc`

    const response = await fetch(endpoint,{
        method : 'GET',
        headers : TMDB_CONFIG.headers
    })

    if(!response.ok){
        // For suppressing typescript for a particular line
        // @ts-ignore
        throw new Error("failed to fetch movies",response?.statusText)
    }
    const data = await response.json()  
    return data.results

}



// const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies?include_adult=false&language=en-US&page=1';



export const fetchMovieDetails = async(movieId : string): Promise<MovieDetails> => {
    try {
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`);

        if(!response.ok) throw new Error("Failed to fetch movie details")
        const data = await response.json()
        // console.log(data)
        return data;

    } catch (error) {   
        
        console.log(error)
        throw error
    }
}