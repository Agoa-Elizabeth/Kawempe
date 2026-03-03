import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Home, User, Lock, Shield, Heart, Phone, Code, Palette, Dumbbell, HandHeart, BookOpen, Globe } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const SignUp = () => {
   const navigate = useNavigate()
   const { signup } = useAuth()
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)

   const [formData, setFormData] = useState({
      fullName: '',
      age: '',
      email: '',
      status: '',
      statusOther: '',
      password: '',
      interests: []
   })

   const handleInterestChange = (e) => {
      const value = e.target.value
      if (value && !formData.interests.includes(value)) {
         setFormData(prev => ({
            ...prev,
            interests: [...prev.interests, value]
         }))
      }
   }

   const removeInterest = (interest) => {
      setFormData(prev => ({
         ...prev,
         interests: prev.interests.filter(i => i !== interest)
      }))
   }

   const handleSubmit = async (e) => {
      e.preventDefault()
      setError(null)
      setLoading(true)

      // Prepare data for API
      const signupData = {
         full_name: formData.fullName,
         email_or_phone: formData.email,
         age: parseInt(formData.age),
         current_status: formData.status === 'other' ? formData.statusOther : formData.status,
         password: formData.password,
         interests: formData.interests
      }

      const result = await signup(signupData)

      if (result.success) {
         // Redirect to home or dashboard
         navigate('/')
      } else {
         // Show error message
         setError(result.error)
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
                     <Link to="/login" className="text-gray-600 hover:text-gray-900">Log In</Link>
                     <Link to="/signup" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Join Community
                     </Link>
                  </div>
               </div>
            </div>
         </header>

         {/* Main Content */}
         <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-sm border p-8">
               <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
                  <p className="text-gray-600">Join our vibrant community and start exploring events today.</p>
               </div>

               <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Error Message */}
                  {error && (
                     <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                        <p className="font-medium">Error:</p>
                        {typeof error === 'object' ? (
                           <ul className="list-disc list-inside text-sm mt-1">
                              {Object.entries(error).map(([key, value]) => (
                                 <li key={key}>{key}: {Array.isArray(value) ? value.join(', ') : value}</li>
                              ))}
                           </ul>
                        ) : (
                           <p className="text-sm">{error}</p>
                        )}
                     </div>
                  )}

                  {/* Full Name and Age */}
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <div className="relative">
                           <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                           <input
                              type="text"
                              placeholder="Jane Doe"
                              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                           />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                        <input
                           type="number"
                           placeholder="25"
                           className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.age}
                           onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        />
                     </div>
                  </div>

                  {/* Phone or Email */}
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Phone or Email</label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">✉️</span>
                        <input
                           type="email"
                           placeholder="jane@example.com"
                           className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.email}
                           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                     </div>
                  </div>

                  {/* Current Status */}
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Current Status</label>
                     <select
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-white"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value, statusOther: e.target.value !== 'other' ? '' : formData.statusOther })}
                     >
                        <option value="">Select your status</option>
                        <option value="student">Student</option>
                        <option value="professional">Professional</option>
                        <option value="retired">Retired</option>
                        <option value="other">Other</option>
                     </select>

                     {/* Show text input when "Other" is selected */}
                     {formData.status === 'other' && (
                        <input
                           type="text"
                           placeholder="Please specify..."
                           className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mt-2"
                           value={formData.statusOther}
                           onChange={(e) => setFormData({ ...formData, statusOther: e.target.value })}
                        />
                     )}
                  </div>

                  {/* Password */}
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                     <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                           type="password"
                           placeholder="••••••••"
                           className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.password}
                           onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                     </div>
                     <p className="text-xs text-gray-500 mt-1">Minimum 8 characters including a number.</p>
                  </div>

                  {/* Interests */}
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">What are you interested in?</label>
                     <select
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-white"
                        onChange={handleInterestChange}
                        value=""
                     >
                        <option value="">Select interests...</option>
                        <option value="Technology">Technology</option>
                        <option value="Arts & Culture">Arts & Culture</option>
                        <option value="Sports">Sports</option>
                        <option value="Volunteering">Volunteering</option>
                        <option value="Education">Education</option>
                        <option value="Networking">Networking</option>
                     </select>

                     {/* Selected Interests Tags */}
                     {formData.interests.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                           {formData.interests.map((interest) => (
                              <span
                                 key={interest}
                                 className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm"
                              >
                                 {interest}
                                 <button
                                    type="button"
                                    onClick={() => removeInterest(interest)}
                                    className="hover:text-blue-900"
                                 >
                                    ×
                                 </button>
                              </span>
                           ))}
                        </div>
                     )}
                  </div>

                  {/* Submit Button */}
                  <button
                     type="submit"
                     disabled={loading}
                     className="w-full bg-primary text-white py-3 rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     {loading ? 'Creating Account...' : 'Create Account →'}
                  </button>

                  {/* Login Link */}
                  <p className="text-center text-sm text-gray-600">
                     Already have an account?{' '}
                     <Link to="/login" className="text-primary hover:underline font-medium">
                        Log in here
                     </Link>
                  </p>
               </form>

               {/* Trust Indicators */}
               <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t">
                  <div className="text-center">
                     <Shield className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                     <div className="text-xs font-semibold text-gray-700">SECURE DATA</div>
                  </div>
                  <div className="text-center">
                     <Heart className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                     <div className="text-xs font-semibold text-gray-700">COMMUNITY LED</div>
                  </div>
                  <div className="text-center">
                     <Phone className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                     <div className="text-xs font-semibold text-gray-700">24/7 SUPPORT</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default SignUp
