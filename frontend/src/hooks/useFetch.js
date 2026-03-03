import { useState, useEffect } from 'react'
import api from '../api/axios'

export const useFetch = (url) => {
   const [data, setData] = useState(null)
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState(null)

   useEffect(() => {
      const fetchData = async () => {
         try {
            setLoading(true)
            const response = await api.get(url)
            setData(response.data.results || response.data)
            setError(null)
         } catch (err) {
            setError(err.message)
            setData(null)
         } finally {
            setLoading(false)
         }
      }

      if (url) {
         fetchData()
      }
   }, [url])

   return { data, loading, error }
}
