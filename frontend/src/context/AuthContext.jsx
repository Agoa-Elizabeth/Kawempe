import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext()

export const useAuth = () => {
   const context = useContext(AuthContext)
   if (!context) {
      throw new Error('useAuth must be used within an AuthProvider')
   }
   return context
}

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null)
   const [member, setMember] = useState(null)
   const [token, setToken] = useState(localStorage.getItem('token'))
   const [loading, setLoading] = useState(true)

   // Set token in axios headers
   useEffect(() => {
      if (token) {
         api.defaults.headers.common['Authorization'] = `Token ${token}`
         fetchCurrentUser()
      } else {
         delete api.defaults.headers.common['Authorization']
         setLoading(false)
      }
   }, [token])

   const fetchCurrentUser = async () => {
      try {
         const response = await api.get('/members/auth/me/')
         setUser(response.data.user)
         setMember(response.data.member)
      } catch (error) {
         console.error('Failed to fetch user:', error)
         logout()
      } finally {
         setLoading(false)
      }
   }

   const signup = async (signupData) => {
      try {
         const response = await api.post('/members/auth/signup/', signupData)
         const { token: newToken, user: newUser } = response.data

         localStorage.setItem('token', newToken)
         setToken(newToken)
         setUser(newUser)

         return { success: true, data: response.data }
      } catch (error) {
         return {
            success: false,
            error: error.response?.data || { message: 'Signup failed' }
         }
      }
   }

   const login = async (email, password) => {
      try {
         const response = await api.post('/members/auth/login/', { email, password })
         const { token: newToken, user: newUser, member: newMember } = response.data

         localStorage.setItem('token', newToken)
         setToken(newToken)
         setUser(newUser)
         setMember(newMember)

         return { success: true, data: response.data }
      } catch (error) {
         return {
            success: false,
            error: error.response?.data || { message: 'Login failed' }
         }
      }
   }

   const logout = async () => {
      try {
         if (token) {
            await api.post('/members/auth/logout/')
         }
      } catch (error) {
         console.error('Logout error:', error)
      } finally {
         localStorage.removeItem('token')
         setToken(null)
         setUser(null)
         setMember(null)
      }
   }

   const updateMember = (updatedMemberData) => {
      setMember(updatedMemberData)
   }

   const value = {
      user,
      member,
      token,
      loading,
      signup,
      login,
      logout,
      updateMember,
      isAuthenticated: !!token
   }

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
