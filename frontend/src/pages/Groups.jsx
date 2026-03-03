import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, Users, Lock, Globe } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import CreateGroupModal from '../components/CreateGroupModal'

const Groups = () => {
   const { isAuthenticated } = useAuth()
   const [groups, setGroups] = useState([])
   const [filter, setFilter] = useState('All')
   const [search, setSearch] = useState('')
   const [loading, setLoading] = useState(true)
   const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

   useEffect(() => {
      fetchGroups()
   }, [filter])

   const fetchGroups = async () => {
      try {
         let url = '/groups/'

         if (filter === 'My Groups' && isAuthenticated) {
            url = '/groups/my_groups/'
         } else if (filter !== 'All') {
            url = `/groups/?category=${filter}`
         }

         const response = await api.get(url)
         setGroups(response.data.results || response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching groups:', error)
         setLoading(false)
      }
   }

   const handleCreateGroup = async (formData) => {
      try {
         const data = new FormData()
         data.append('name', formData.name)
         data.append('description', formData.description)
         data.append('category', formData.category)
         data.append('privacy', formData.privacy)

         if (formData.image) {
            data.append('image', formData.image)
         }

         const response = await api.post('/groups/', data, {
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         })

         setGroups([response.data, ...groups])
         setIsCreateModalOpen(false)
         alert('Group created successfully!')
      } catch (error) {
         console.error('Error creating group:', error)
         throw new Error(error.response?.data?.error || 'Failed to create group')
      }
   }

   const handleJoinGroup = async (groupId) => {
      if (!isAuthenticated) {
         alert('Please login to join groups')
         return
      }

      try {
         await api.post(`/groups/${groupId}/join/`)
         alert('Successfully joined the group!')
         fetchGroups()
      } catch (error) {
         alert(error.response?.data?.error || 'Failed to join group')
      }
   }

   const categories = ['All', 'My Groups', 'Sports', 'Technology', 'Arts & Culture', 'Education', 'Volunteering', 'Social', 'Other']

   const filteredGroups = groups.filter(group =>
      group.name.toLowerCase().includes(search.toLowerCase()) ||
      group.description.toLowerCase().includes(search.toLowerCase())
   )

   return (
      <div className="min-h-screen bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
               <h1 className="text-4xl font-bold text-gray-900 mb-2">Community Groups</h1>
               <p className="text-gray-600">Connect with people who share your interests and passions</p>
            </div>

            {/* Search and Create */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
               <div className="relative flex-1">
                  <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                     type="text"
                     placeholder="Search groups..."
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                     className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
               </div>
               {isAuthenticated && (
                  <button
                     onClick={() => setIsCreateModalOpen(true)}
                     className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center gap-2 font-medium"
                  >
                     <Plus className="w-5 h-5" /> Create Group
                  </button>
               )}
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
               {categories.map((cat) => (
                  <button
                     key={cat}
                     onClick={() => setFilter(cat)}
                     className={`px-6 py-2 rounded-lg whitespace-nowrap font-medium transition ${filter === cat
                           ? 'bg-primary text-white'
                           : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                  >
                     {cat}
                  </button>
               ))}
            </div>

            {/* Groups Grid */}
            {loading ? (
               <div className="text-center py-20">
                  <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
                  <p className="mt-4 text-gray-600">Loading groups...</p>
               </div>
            ) : filteredGroups.length === 0 ? (
               <div className="text-center py-20">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No groups found</h3>
                  <p className="text-gray-600 mb-6">Be the first to create a group!</p>
                  {isAuthenticated && (
                     <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600"
                     >
                        Create Group
                     </button>
                  )}
               </div>
            ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredGroups.map((group) => (
                     <div key={group.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border">
                        {/* Group Image */}
                        <div className="relative h-48 overflow-hidden">
                           {group.image ? (
                              <img
                                 src={group.image.startsWith('http') ? group.image : `http://localhost:8000${group.image}`}
                                 alt={group.name}
                                 className="w-full h-full object-cover"
                              />
                           ) : (
                              <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 flex items-center justify-center">
                                 <Users className="w-16 h-16 text-white" />
                              </div>
                           )}
                           <div className="absolute top-4 right-4">
                              {group.privacy === 'private' ? (
                                 <div className="bg-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                    <Lock className="w-3 h-3" /> Private
                                 </div>
                              ) : (
                                 <div className="bg-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                    <Globe className="w-3 h-3" /> Public
                                 </div>
                              )}
                           </div>
                           <div className="absolute top-4 left-4">
                              <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                                 {group.category}
                              </span>
                           </div>
                        </div>

                        {/* Group Details */}
                        <div className="p-6">
                           <h3 className="font-bold text-xl text-gray-900 mb-2 line-clamp-1">
                              {group.name}
                           </h3>
                           <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                              {group.description}
                           </p>

                           <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                 <Users className="w-4 h-4" />
                                 <span>{group.member_count} members</span>
                              </div>
                              {group.is_member ? (
                                 <Link
                                    to={`/groups/${group.id}`}
                                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
                                 >
                                    View Group
                                 </Link>
                              ) : (
                                 <button
                                    onClick={() => handleJoinGroup(group.id)}
                                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition"
                                 >
                                    Join Group
                                 </button>
                              )}
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            )}
         </div>

         {/* Create Group Modal */}
         <CreateGroupModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSubmit={handleCreateGroup}
         />
      </div>
   )
}

export default Groups
