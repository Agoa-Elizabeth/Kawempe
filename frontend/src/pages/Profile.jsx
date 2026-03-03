import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, MapPin, Mail, Phone, Briefcase, GraduationCap, Edit, Trash2, Calendar, User } from 'lucide-react'
import api from '../api/axios'
import EditProfileModal from '../components/EditProfileModal'

const Profile = () => {
   const { user, member, isAuthenticated, updateMember } = useAuth()
   const navigate = useNavigate()
   const [registeredEvents, setRegisteredEvents] = useState([])
   const [loading, setLoading] = useState(true)
   const [isEditModalOpen, setIsEditModalOpen] = useState(false)

   useEffect(() => {
      if (isAuthenticated && member) {
         fetchRegisteredEvents()
      } else {
         setLoading(false)
      }
   }, [isAuthenticated, member])

   const fetchRegisteredEvents = async () => {
      try {
         // Fetch events where user is registered
         const response = await api.get('/members/my-events/')
         setRegisteredEvents(response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching events:', error)
         setRegisteredEvents([])
         setLoading(false)
      }
   }

   const handleUpdateProfile = async (formData) => {
      try {
         const response = await api.put('/members/profile/', formData)

         // Update member data in AuthContext
         if (updateMember) {
            updateMember(response.data.member)
         }

         return response.data
      } catch (error) {
         console.error('Error updating profile:', error)
         throw new Error(error.response?.data?.error || 'Failed to update profile')
      }
   }

   const handleDeleteProfile = async () => {
      if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
         return
      }

      try {
         await api.delete('/members/profile/')

         // Clear auth data and redirect to home
         localStorage.removeItem('token')
         navigate('/')
         window.location.reload()
      } catch (error) {
         console.error('Error deleting profile:', error)
         alert(error.response?.data?.error || 'Failed to delete profile')
      }
   }

   if (!isAuthenticated) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
               <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Please Log In</h2>
               <p className="text-gray-600 mb-6">You need to be logged in to view your profile</p>
               <Link to="/login" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600">
                  Go to Login
               </Link>
            </div>
         </div>
      )
   }

   if (loading) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
               <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
               <p className="mt-4 text-gray-600">Loading profile...</p>
            </div>
         </div>
      )
   }
   return (
      <div className="min-h-screen bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid md:grid-cols-3 gap-8">
               {/* Left Sidebar */}
               <div className="space-y-6">
                  {/* Profile Card */}
                  <div className="bg-white rounded-xl p-6 text-center border">
                     <div className="relative inline-block mb-4">
                        <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto flex items-center justify-center text-white text-5xl font-bold">
                           {member?.name ? member.name.charAt(0).toUpperCase() : user?.username?.charAt(0).toUpperCase() || <User className="w-16 h-16" />}
                        </div>
                        <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                     </div>

                     <h2 className="text-2xl font-bold text-gray-900 mb-1">
                        {member?.name || user?.username || 'User'}
                     </h2>
                     <p className="text-primary text-sm mb-4">
                        {member?.role === 'admin' ? 'Administrator' :
                           member?.role === 'moderator' ? 'Moderator' :
                              'Community Member'}
                     </p>

                     <div className="flex items-center justify-center gap-4 text-sm text-gray-600 mb-2">
                        <span>Member since {new Date(member?.joined_date || Date.now()).getFullYear()}</span>
                        <span>•</span>
                        <span className={`${member?.status === 'active' ? 'text-green-600' : 'text-yellow-600'}`}>
                           {member?.status === 'active' ? 'Active' :
                              member?.status === 'pending' ? 'Pending' : 'Inactive'}
                        </span>
                     </div>

                     <div className="space-y-3 mt-6 text-left">
                        {member?.location && (
                           <div className="flex items-center gap-3 text-sm text-gray-600">
                              <MapPin className="w-5 h-5" />
                              <span>{member.location}</span>
                           </div>
                        )}
                        {member?.email && (
                           <div className="flex items-center gap-3 text-sm text-gray-600">
                              <Mail className="w-5 h-5" />
                              <span>{member.email}</span>
                           </div>
                        )}
                        {member?.phone && (
                           <div className="flex items-center gap-3 text-sm text-gray-600">
                              <Phone className="w-5 h-5" />
                              <span>{member.phone}</span>
                           </div>
                        )}
                     </div>

                     {(member?.occupation || member?.education) && (
                        <div className="mt-6 pt-6 border-t">
                           <div className="text-sm font-semibold text-gray-700 mb-3">DETAILS</div>

                           <div className="space-y-3">
                              {member?.occupation && (
                                 <div className="flex items-center gap-3">
                                    <Briefcase className="w-5 h-5 text-gray-600" />
                                    <div className="text-left">
                                       <div className="text-xs text-gray-500">OCCUPATION</div>
                                       <div className="text-sm font-medium text-gray-900">{member.occupation}</div>
                                    </div>
                                 </div>
                              )}

                              {member?.education && (
                                 <div className="flex items-center gap-3">
                                    <GraduationCap className="w-5 h-5 text-gray-600" />
                                    <div className="text-left">
                                       <div className="text-xs text-gray-500">EDUCATION</div>
                                       <div className="text-sm font-medium text-gray-900">{member.education}</div>
                                    </div>
                                 </div>
                              )}
                           </div>
                        </div>
                     )}

                     <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="w-full mt-6 bg-primary text-white py-2.5 rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center gap-2"
                     >
                        <Edit className="w-5 h-5" /> Edit Profile
                     </button>

                     <button
                        onClick={handleDeleteProfile}
                        className="w-full mt-3 bg-red-50 text-red-600 py-2.5 rounded-lg hover:bg-red-100 font-medium flex items-center justify-center gap-2 border border-red-200"
                     >
                        <Trash2 className="w-5 h-5" /> Delete Account
                     </button>
                  </div>

                  {/* Community Impact - Remove for now */}
                  {/* <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                     <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-semibold text-blue-900">Community Impact</div>
                        <BarChart className="w-6 h-6 text-blue-600" />
                     </div>
                     <div className="text-4xl font-bold text-blue-900 mb-1">0</div>
                     <div className="text-sm text-blue-700">Points earned this month</div>
                  </div> */}
               </div>

               {/* Main Content */}
               <div className="md:col-span-2 space-y-6">
                  {/* About Me */}
                  <div className="bg-white rounded-xl p-6 border">
                     <h3 className="text-2xl font-bold text-gray-900 mb-4">About Me</h3>
                     {member?.bio ? (
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                           {member.bio}
                        </p>
                     ) : (
                        <p className="text-gray-500 italic">No bio added yet. Click "Edit Profile" to add one.</p>
                     )}
                  </div>

                  {/* Interests & Skills */}
                  <div className="bg-white rounded-xl p-6 border">
                     <h3 className="text-2xl font-bold text-gray-900 mb-4">Interests</h3>
                     {member?.interests && member.interests.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                           {member.interests.map((interest, index) => (
                              <span key={index} className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                 {interest}
                              </span>
                           ))}
                        </div>
                     ) : (
                        <p className="text-gray-500 italic">No interests added yet.</p>
                     )}
                  </div>

                  {/* My Joined Events */}
                  <div className="bg-white rounded-xl p-6 border">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gray-900">My Joined Events</h3>
                        <Link to="/events" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                           Explore More →
                        </Link>
                     </div>

                     {registeredEvents.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-4">
                           {registeredEvents.map((event) => (
                              <div key={event.id} className="relative rounded-xl overflow-hidden border">
                                 <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500">
                                    {event.image && (
                                       <img
                                          src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`}
                                          alt={event.title}
                                          className="w-full h-full object-cover"
                                       />
                                    )}
                                 </div>
                                 <div className="p-4 bg-white">
                                    <div className="text-xs text-blue-600 font-semibold mb-1">{event.category}</div>
                                    <h4 className="font-bold text-gray-900 mb-2 line-clamp-1">{event.title}</h4>
                                    <div className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                                       <Calendar className="w-4 h-4" /> {new Date(event.date).toLocaleDateString()}
                                    </div>
                                    <Link
                                       to={`/events/${event.id}`}
                                       className="block w-full py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 text-center"
                                    >
                                       View Details
                                    </Link>
                                 </div>
                              </div>
                           ))}
                        </div>
                     ) : (
                        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl">
                           <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                           <h4 className="font-bold text-gray-900 mb-2">No Events Yet</h4>
                           <p className="text-sm text-gray-600 mb-4">You haven't joined any events yet</p>
                           <Link
                              to="/events"
                              className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600"
                           >
                              Browse Events
                           </Link>
                        </div>
                     )}
                  </div>

                  {/* Notification Preferences - Remove for now */}
                  {/* <div className="bg-white rounded-xl p-6 border">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <span className="text-2xl">✉️</span>
                           <div>
                              <h4 className="font-bold text-gray-900">Notification Preferences</h4>
                              <p className="text-sm text-gray-600">Manage how you receive community alerts</p>
                           </div>
                        </div>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                           Manage
                        </button>
                     </div>
                  </div> */}
               </div>
            </div>
         </div>

         {/* Edit Profile Modal */}
         <EditProfileModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            member={member}
            onSubmit={handleUpdateProfile}
         />
      </div>
   )
}

export default Profile
