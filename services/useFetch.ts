// This hook will allow us to handle API request without cluttering the components by abstracting away the logic for fetching the data, managing loading and error state and It'll also provide us a way to manually trigger a refetch when needed

import { useEffect, useState } from "react"

const useFetch = <T>(fetchFunction: () => Promise<T> , autoFetch = true) => {
    const [ data, setData ] = useState<T | null>(null)
    const [ loading , setloading ] = useState(false);
    const [ error, setError ] = useState<Error | null>(null)

    const fetchData = async() => {
        try {   
            setloading(true)
            setError(null)

            const result = await fetchFunction()

            setData(result)
        } catch (err) {
            setError(err instanceof Error ? err : new Error("An Error occurred"))
        } finally {
            setloading(false)
        }
    }


    const reset = () => {
        setData(null)
        setError(null)
        setloading(false)
    }


    useEffect(() => {
        if(autoFetch){
            fetchData()
        }
    },[])

    return { data, loading , error, refetch : fetchData , reset}
}


export default useFetch