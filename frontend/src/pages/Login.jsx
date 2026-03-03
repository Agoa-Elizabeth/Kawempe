import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Home, Lock, Shield, Facebook, Twitter, Instagram, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Login = () => {
   const navigate = useNavigate()
   const { login } = useAuth()
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)

   const [formData, setFormData] = useState({
      email: '',
      password: '',
      rememberMe: false
   })

   const handleSubmit = async (e) => {
      e.preventDefault()
      setError(null)
      setLoading(true)

      const result = await login(formData.email, formData.password)

      if (result.success) {
         // Redirect to home or dashboard
         navigate('/')
      } else {
         // Show error message
         setError(result.error?.error || result.error?.message || 'Login failed')
      }

      setLoading(false)
   }

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex items-center justify-between h-16">
                  <Link to="/" className="flex items-center gap-2">
                     <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <Home className="w-6 h-6 text-white" />
                     </div>
                     <span className="text-xl font-bold text-gray-900">Community Hub</span>
                  </Link>
                  <div className="flex items-center gap-4">
                     <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
                     <Link to="/about" className="text-gray-600 hover:text-gray-900">About</Link>
                     <Link to="/signup" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Join Community
                     </Link>
                  </div>
               </div>
            </div>
         </header>

         {/* Main Content */}
         <div className="flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
               <div className="bg-white rounded-2xl shadow-sm border p-8">
                  <div className="text-center mb-8">
                     <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                     <p className="text-gray-600">Log in to access your community dashboard</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                     {/* Error Message */}
                     {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                           {error}
                        </div>
                     )}

                     {/* Email */}
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                           Email Address
                        </label>
                        <div className="relative">
                           <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">✉️</span>
                           <input
                              type="email"
                              placeholder="jane@example.com"
                              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                           />
                        </div>
                     </div>

                     {/* Password */}
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                           Password
                        </label>
                        <div className="relative">
                           <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                           <input
                              type="password"
                              placeholder="••••••••"
                              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              required
                           />
                        </div>
                     </div>

                     {/* Remember Me & Forgot Password */}
                     <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input
                              type="checkbox"
                              className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                              checked={formData.rememberMe}
                              onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                           />
                           <span className="text-sm text-gray-700">Remember me</span>
                        </label>
                        <Link to="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                           Forgot password?
                        </Link>
                     </div>

                     {/* Submit Button */}
                     <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-3 rounded-lg hover:bg-blue-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                        {loading ? 'Logging in...' : 'Log In'}
                     </button>

                     {/* Divider */}
                     <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                           <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                           <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                     </div>

                     {/* Social Login Buttons */}
                     <div className="grid grid-cols-2 gap-3">
                        <button
                           type="button"
                           className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                           <svg className="w-5 h-5" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                           </svg>
                           <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>
                        <button
                           type="button"
                           className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                           <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                           </svg>
                           <span className="text-sm font-medium text-gray-700">Facebook</span>
                        </button>
                     </div>

                     {/* Sign Up Link */}
                     <p className="text-center text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-primary hover:underline font-medium">
                           Sign up here
                        </Link>
                     </p>
                  </form>
               </div>

               {/* Trust Indicators */}
               <div className="mt-8 text-center">
                  <div className="inline-flex items-center gap-6 text-sm text-gray-600">
                     <div className="flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        <span>Secure Login</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        <span>Privacy Protected</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <span className="text-lg">✓</span>
                        <span>Trusted by 1000+</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Footer */}
         <footer className="bg-white border-t mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                     <div className="flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                           <Home className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-bold">Community Hub</span>
                     </div>
                     <p className="text-gray-600 text-sm">Building stronger bonds through shared experiences and accessible engagement.</p>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Quick Links</h3>
                     <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link to="/events" className="hover:text-gray-900">Upcoming Events</Link></li>
                        <li><Link to="/members" className="hover:text-gray-900">Member Directory</Link></li>
                        <li><Link to="/announcements" className="hover:text-gray-900">Announcements</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Support</h3>
                     <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link to="/help" className="hover:text-gray-900">Help Center</Link></li>
                        <li><Link to="/privacy" className="hover:text-gray-900">Privacy Policy</Link></li>
                        <li><Link to="/contact" className="hover:text-gray-900">Contact Us</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Connect</h3>
                     <div className="flex gap-4 text-gray-600">
                        <a href="#" className="hover:text-primary"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-primary"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-primary"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-primary"><Mail className="w-5 h-5" /></a>
                     </div>
                  </div>
               </div>
               <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
                  © 2026 Community Hub. All rights reserved.
               </div>
            </div>
         </footer>
      </div>
   )
}

export default Login
