import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
   Users, MapPin, Calendar, Clock, Edit, UserPlus, Plus,
   Search, Settings, Image as ImageIcon, Send, MoreVertical,
   Shield, Crown, User as UserIcon
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import EventFormModal from '../components/EventFormModal'

const GroupDetail = () => {
   const { id } = useParams()
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [group, setGroup] = useState(null)
   const [members, setMembers] = useState([])
   const [events, setEvents] = useState([])
   const [posts, setPosts] = useState([])
   const [loading, setLoading] = useState(true)
   const [activeTab, setActiveTab] = useState('about')
   const [newPost, setNewPost] = useState('')
   const [memberSearch, setMemberSearch] = useState('')
   const [isEventModalOpen, setIsEventModalOpen] = useState(false)

   useEffect(() => {
      fetchGroupDetails()
      fetchMembers()
      fetchGroupEvents()
   }, [id])

   const fetchGroupDetails = async () => {
      try {
         const response = await api.get(`/groups/${id}/`)
         setGroup(response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching group:', error)
         setLoading(false)
      }
   }

   const fetchMembers = async () => {
      try {
         const response = await api.get(`/groups/${id}/members_list/`)
         setMembers(response.data)
      } catch (error) {
         console.error('Error fetching members:', error)
      }
   }

   const fetchGroupEvents = async () => {
      try {
         // Fetch events related to this group (you may need to add group filter to events API)
         const response = await api.get('/events/')
         setEvents(response.data.results || response.data)
      } catch (error) {
         console.error('Error fetching events:', error)
      }
   }

   const handleJoinGroup = async () => {
      if (!isAuthenticated) {
         alert('Please login to join groups')
         navigate('/login')
         return
      }

      try {
         await api.post(`/groups/${id}/join/`)
         alert('Successfully joined the group!')
         fetchGroupDetails()
         fetchMembers()
      } catch (error) {
         alert(error.response?.data?.error || 'Failed to join group')
      }
   }

   const handleLeaveGroup = async () => {
      if (!window.confirm('Are you sure you want to leave this group?')) {
         return
      }

      try {
         await api.post(`/groups/${id}/leave/`)
         alert('Successfully left the group')
         fetchGroupDetails()
         fetchMembers()
      } catch (error) {
         alert(error.response?.data?.error || 'Failed to leave group')
      }
   }

   const handlePostSubmit = async (e) => {
      e.preventDefault()
      if (!newPost.trim()) return

      // This would need a posts API endpoint
      alert('Post feature coming soon!')
      setNewPost('')
   }

   const handleCreateEvent = async (eventData) => {
      try {
         const formData = new FormData()
         formData.append('title', eventData.title)
         formData.append('description', eventData.description)
         formData.append('date', eventData.startDate)
         formData.append('time', eventData.time)
         formData.append('location', eventData.location)
         formData.append('category', eventData.category)
         formData.append('organizer', eventData.organizer)
         formData.append('capacity', eventData.capacity)
         formData.append('is_virtual', eventData.isVirtual)

         if (eventData.agenda) {
            formData.append('agenda', eventData.agenda)
         }

         if (eventData.image) {
            formData.append('image', eventData.image)
         }

         const response = await api.post('/events/', formData, {
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         })

         alert('Event created successfully!')
         setIsEventModalOpen(false)
         fetchGroupEvents() // Refresh events list
      } catch (error) {
         console.error('Error creating event:', error)
         throw new Error(error.response?.data?.error || 'Failed to create event')
      }
   }

   const isAdmin = () => {
      if (!isAuthenticated || !group) return false
      const userMembership = members.find(m => m.user === user?.id)
      return userMembership?.role === 'admin'
   }

   const isModerator = () => {
      if (!isAuthenticated || !group) return false
      const userMembership = members.find(m => m.user === user?.id)
      return userMembership?.role === 'moderator' || userMembership?.role === 'admin'
   }

   const getRoleBadge = (role) => {
      if (role === 'admin') {
         return <Crown className="w-4 h-4 text-yellow-500" />
      } else if (role === 'moderator') {
         return <Shield className="w-4 h-4 text-blue-500" />
      }
      return <UserIcon className="w-4 h-4 text-gray-400" />
   }

   const filteredMembers = members.filter(member =>
      member.username?.toLowerCase().includes(memberSearch.toLowerCase()) ||
      member.email?.toLowerCase().includes(memberSearch.toLowerCase())
   )

   if (loading) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
               <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
               <p className="mt-4 text-gray-600">Loading group...</p>
            </div>
         </div>
      )
   }

   if (!group) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
               <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Group not found</h2>
               <Link to="/groups" className="text-primary hover:underline">← Back to Groups</Link>
            </div>
         </div>
      )
   }

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Group Header */}
         <div className="relative">
            {/* Cover Image */}
            <div className="h-64 md:h-80 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 relative">
               {group.image && (
                  <img
                     src={group.image.startsWith('http') ? group.image : `http://localhost:8000${group.image}`}
                     alt={group.name}
                     className="w-full h-full object-cover"
                  />
               )}
               <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            </div>

            {/* Group Info Overlay */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="relative -mt-20">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                     <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                           <div className="flex items-center gap-3 mb-2">
                              <h1 className="text-3xl font-bold text-gray-900">{group.name}</h1>
                              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                 {group.category}
                              </span>
                           </div>
                           <p className="text-gray-600 mb-4">{group.description}</p>
                           <div className="flex items-center gap-6 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                 <Users className="w-5 h-5" />
                                 <span>{group.member_count} members</span>
                              </div>
                              <div className="flex items-center gap-2">
                                 <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                 <span>{group.privacy === 'public' ? 'Public Group' : 'Private Group'}</span>
                              </div>
                           </div>
                        </div>

                        <div className="flex flex-col gap-2">
                           {group.is_member ? (
                              <>
                                 <button
                                    onClick={handleLeaveGroup}
                                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                                 >
                                    Leave Group
                                 </button>
                                 {isModerator() && (
                                    <button
                                       onClick={() => setIsEventModalOpen(true)}
                                       className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 flex items-center gap-2"
                                    >
                                       <Plus className="w-5 h-5" /> Create Event
                                    </button>
                                 )}
                                 {isAdmin() && (
                                    <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 flex items-center gap-2">
                                       <Settings className="w-5 h-5" /> Manage Group
                                    </button>
                                 )}
                              </>
                           ) : (
                              <button
                                 onClick={handleJoinGroup}
                                 className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600"
                              >
                                 Join Group
                              </button>
                           )}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Tabs */}
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
            <div className="border-b border-gray-200">
               <nav className="flex gap-8">
                  {['about', 'events', 'members', 'posts'].map((tab) => (
                     <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-4 px-2 border-b-2 font-medium text-sm capitalize ${activeTab === tab
                           ? 'border-primary text-primary'
                           : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                           }`}
                     >
                        {tab}
                     </button>
                  ))}
               </nav>
            </div>
         </div>

         {/* Tab Content */}
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* About Tab */}
            {activeTab === 'about' && (
               <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                     <div className="bg-white rounded-xl p-6 border">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Group</h2>
                        <div className="space-y-4">
                           <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Mission & Purpose</h3>
                              <p className="text-gray-700">{group.description}</p>
                           </div>
                           <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Who Can Join</h3>
                              <p className="text-gray-700">
                                 {group.privacy === 'public'
                                    ? 'This is a public group. Anyone can join and participate.'
                                    : 'This is a private group. You need an invitation to join.'}
                              </p>
                           </div>
                           <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Meeting Days/Times</h3>
                              <p className="text-gray-700">Check the Events tab for upcoming meetings and activities.</p>
                           </div>
                           <div>
                              <h3 className="font-semibold text-gray-900 mb-2">Rules & Guidelines</h3>
                              <ul className="list-disc list-inside text-gray-700 space-y-1">
                                 <li>Be respectful to all members</li>
                                 <li>Stay on topic related to {group.category}</li>
                                 <li>No spam or self-promotion</li>
                                 <li>Follow community guidelines</li>
                              </ul>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <div className="bg-white rounded-xl p-6 border">
                        <h3 className="font-semibold text-gray-900 mb-4">Contact Person</h3>
                        <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              {group.created_by_name?.charAt(0).toUpperCase()}
                           </div>
                           <div>
                              <div className="font-medium text-gray-900">{group.created_by_name}</div>
                              <div className="text-sm text-gray-600">Group Creator</div>
                           </div>
                        </div>
                     </div>

                     <div className="bg-white rounded-xl p-6 border">
                        <h3 className="font-semibold text-gray-900 mb-4">Group Stats</h3>
                        <div className="space-y-3">
                           <div className="flex justify-between">
                              <span className="text-gray-600">Total Members</span>
                              <span className="font-semibold">{group.member_count}</span>
                           </div>
                           <div className="flex justify-between">
                              <span className="text-gray-600">Created</span>
                              <span className="font-semibold">
                                 {new Date(group.created_at).toLocaleDateString()}
                              </span>
                           </div>
                           <div className="flex justify-between">
                              <span className="text-gray-600">Category</span>
                              <span className="font-semibold">{group.category}</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {/* Events Tab */}
            {activeTab === 'events' && (
               <div className="space-y-6">
                  <div className="flex justify-between items-center">
                     <h2 className="text-2xl font-bold text-gray-900">Group Events</h2>
                     {isModerator() && (
                        <button
                           onClick={() => setIsEventModalOpen(true)}
                           className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                        >
                           <Plus className="w-5 h-5" /> Create Event
                        </button>
                     )}
                  </div>

                  {/* Upcoming Events */}
                  <div>
                     <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
                     {events.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-4">
                           {events.slice(0, 4).map((event) => (
                              <div key={event.id} className="bg-white rounded-xl overflow-hidden border hover:shadow-lg transition">
                                 <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500">
                                    {event.image && (
                                       <img
                                          src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`}
                                          alt={event.title}
                                          className="w-full h-full object-cover"
                                       />
                                    )}
                                 </div>
                                 <div className="p-4">
                                    <h4 className="font-bold text-gray-900 mb-2">{event.title}</h4>
                                    <div className="space-y-1 text-sm text-gray-600 mb-3">
                                       <div className="flex items-center gap-2">
                                          <Calendar className="w-4 h-4" />
                                          <span>{new Date(event.date).toLocaleDateString()}</span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                          <MapPin className="w-4 h-4" />
                                          <span>{event.location}</span>
                                       </div>
                                    </div>
                                    <Link
                                       to={`/events/${event.id}`}
                                       className="block w-full py-2 bg-primary text-white rounded-lg text-center hover:bg-blue-600"
                                    >
                                       View Details
                                    </Link>
                                 </div>
                              </div>
                           ))}
                        </div>
                     ) : (
                        <div className="bg-white rounded-xl p-12 text-center border">
                           <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                           <p className="text-gray-600">No upcoming events</p>
                           {isModerator() && (
                              <button
                                 onClick={() => setIsEventModalOpen(true)}
                                 className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600"
                              >
                                 Create First Event
                              </button>
                           )}
                        </div>
                     )}
                  </div>
               </div>
            )}

            {/* Members Tab */}
            {activeTab === 'members' && (
               <div className="space-y-6">
                  <div className="flex justify-between items-center">
                     <h2 className="text-2xl font-bold text-gray-900">Members ({members.length})</h2>
                     {isModerator() && (
                        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                           <UserPlus className="w-5 h-5" /> Invite Members
                        </button>
                     )}
                  </div>

                  {/* Search */}
                  <div className="relative">
                     <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                     <input
                        type="text"
                        placeholder="Search members..."
                        value={memberSearch}
                        onChange={(e) => setMemberSearch(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     />
                  </div>

                  {/* Members List */}
                  <div className="bg-white rounded-xl border">
                     {filteredMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-4 border-b last:border-b-0 hover:bg-gray-50">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                 {member.username?.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                 <div className="flex items-center gap-2">
                                    <span className="font-medium text-gray-900">{member.username}</span>
                                    {getRoleBadge(member.role)}
                                 </div>
                                 <div className="text-sm text-gray-600">{member.email}</div>
                              </div>
                           </div>
                           <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600 capitalize">{member.role}</span>
                              {isAdmin() && member.role !== 'admin' && (
                                 <button className="p-2 hover:bg-gray-100 rounded-lg">
                                    <MoreVertical className="w-5 h-5 text-gray-600" />
                                 </button>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            )}

            {/* Posts Tab */}
            {activeTab === 'posts' && (
               <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">Activity Feed</h2>

                  {/* Create Post */}
                  {group.is_member && (
                     <div className="bg-white rounded-xl p-6 border">
                        <form onSubmit={handlePostSubmit}>
                           <textarea
                              placeholder="Share something with the group..."
                              rows="3"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none mb-3"
                              value={newPost}
                              onChange={(e) => setNewPost(e.target.value)}
                           ></textarea>
                           <div className="flex justify-between items-center">
                              <button
                                 type="button"
                                 className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg flex items-center gap-2"
                              >
                                 <ImageIcon className="w-5 h-5" /> Add Photo
                              </button>
                              <button
                                 type="submit"
                                 className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                              >
                                 <Send className="w-5 h-5" /> Post
                              </button>
                           </div>
                        </form>
                     </div>
                  )}

                  {/* Posts List */}
                  <div className="bg-white rounded-xl p-12 text-center border">
                     <p className="text-gray-600">No posts yet. Be the first to share something!</p>
                  </div>
               </div>
            )}
         </div>

         {/* Event Form Modal */}
         <EventFormModal
            isOpen={isEventModalOpen}
            onClose={() => setIsEventModalOpen(false)}
            onSubmit={handleCreateEvent}
         />
      </div>
   )
}

export default GroupDetail
