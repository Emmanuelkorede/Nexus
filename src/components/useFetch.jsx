import { useState, useEffect } from "react";

export function useFetch(url) {
    const [data , setData] = useState(null)
    const [loading , setLoading] = useState(true)
    const [error , setError] = useState(null)

    useEffect(() => {
        if(!url) return

        let cancelled = false

        setLoading(true)
        setError(null)

        fetch(url)
        .then(res => res.json())
        .then(data => {
            if(!cancelled) {
                setData(data)
                setLoading(false)
            } 
        })
        .catch(err => {
            if(!cancelled) {
                setError(err.message)
                setLoading(false)
            }
        })

        return() => {
            cancelled = true
        }
    }, [url]) ;

    return {data , loading , error}
}