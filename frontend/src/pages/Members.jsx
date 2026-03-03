import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Settings, Download, Plus } from 'lucide-react'
import api from '../api/axios'

const Members = () => {
   const [members, setMembers] = useState([])
   const [stats, setStats] = useState({ total_active_members: 242, pending_approvals: 8, community_moderators: 14 })
   const [search, setSearch] = useState('')
   const [loading, setLoading] = useState(true)
   const [currentPage, setCurrentPage] = useState(1)

   useEffect(() => {
      fetchMembers()
      fetchStats()
   }, [])

   const fetchMembers = async () => {
      try {
         const response = await api.get('/members/')
         setMembers(response.data.results || response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching members:', error)
         setLoading(false)
      }
   }

   const fetchStats = async () => {
      try {
         const response = await api.get('/members/stats/')
         setStats(response.data)
      } catch (error) {
         console.error('Error fetching stats:', error)
      }
   }

   const filteredMembers = members.filter(member =>
      member.name?.toLowerCase().includes(search.toLowerCase()) ||
      member.email?.toLowerCase().includes(search.toLowerCase()) ||
      member.role?.toLowerCase().includes(search.toLowerCase())
   )

   const getRoleColor = (role) => {
      if (role === 'admin') return 'bg-blue-500 text-white'
      if (role === 'moderator') return 'bg-green-500 text-white'
      return 'bg-gray-100 text-gray-800'
   }

   const getStatusColor = (status) => {
      if (status === 'active') return 'text-gray-800'
      if (status === 'inactive') return 'text-gray-500'
      return 'text-gray-600'
   }

   const getInitials = (name) => {
      return name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
   }

   return (
      <div className="flex min-h-screen bg-gray-50">
         {/* Sidebar */}
         <div className="w-64 bg-white border-r">
            <div className="p-6">
               <div className="space-y-2">
                  <Link to="/members" className="block px-4 py-3 bg-gray-100 rounded-lg font-medium text-gray-900">
                     Member Management
                  </Link>
                  <Link to="/event-management" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                     Event Management
                  </Link>
                  <Link to="/analytics" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                     Analytics & Reports
                  </Link>
               </div>
            </div>
            <div className="absolute bottom-8 left-6">
               <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  Settings
               </button>
            </div>
         </div>

         {/* Main Content */}
         <div className="flex-1">
            <div className="max-w-7xl mx-auto px-8 py-8">
               <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Member Management</h1>
                  <p className="text-gray-600">View, search, and manage all registered members of the Community Hub.</p>
               </div>

               {/* Search and Actions */}
               <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                     <input
                        type="text"
                        placeholder="Search by name, email, or role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                     />
                  </div>
                  <button className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                     <Settings className="w-5 h-5" /> Filters
                  </button>
                  <div className="text-sm text-gray-600">
                     Showing 5 of 254 members
                  </div>
                  <button className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                     <Download className="w-4 h-4" /> Export Data
                  </button>
                  <button className="px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                     <Plus className="w-5 h-5" /> Add New Member
                  </button>
               </div>

               {/* Members Table */}
               <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
                  <table className="w-full">
                     <thead className="bg-gray-50 border-b">
                        <tr>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Member ⬍
                           </th>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Role
                           </th>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                           </th>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Joined Date ⬍
                           </th>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                           </th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-200">
                        {loading ? (
                           <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">Loading...</td></tr>
                        ) : filteredMembers.length === 0 ? (
                           <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No members found</td></tr>
                        ) : (
                           filteredMembers.slice(0, 5).map((member) => (
                              <tr key={member.id} className="hover:bg-gray-50">
                                 <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                          {getInitials(member.name)}
                                       </div>
                                       <div>
                                          <div className="font-medium text-gray-900">{member.name}</div>
                                          <div className="text-sm text-gray-500">{member.email}</div>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                                       {member.role?.charAt(0).toUpperCase() + member.role?.slice(1)}
                                    </span>
                                 </td>
                                 <td className="px-6 py-4">
                                    <span className={`text-sm ${getStatusColor(member.status)}`}>
                                       {member.status?.charAt(0).toUpperCase() + member.status?.slice(1)}
                                    </span>
                                 </td>
                                 <td className="px-6 py-4 text-sm text-gray-600">
                                    {new Date(member.joined_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                 </td>
                                 <td className="px-6 py-4">
                                    <button className="text-gray-400 hover:text-gray-600">
                                       <span className="text-xl">⋮</span>
                                    </button>
                                 </td>
                              </tr>
                           ))
                        )}
                     </tbody>
                  </table>

                  {/* Pagination */}
                  <div className="px-6 py-4 border-t flex items-center justify-between">
                     <div className="text-sm text-gray-600">
                        Showing 1-5 of 254 members
                     </div>
                     <div className="flex items-center gap-2">
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 text-sm">
                           ← Previous
                        </button>
                        <button className="px-3 py-1 bg-primary text-white rounded text-sm">1</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 text-sm">2</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 text-sm">3</button>
                        <span className="px-2">...</span>
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 text-sm">26</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 text-sm">
                           Next →
                        </button>
                     </div>
                  </div>
               </div>

               {/* Stats Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                     <div className="flex items-center gap-2 text-sm text-blue-600 mb-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        Total Active Members
                     </div>
                     <div className="text-4xl font-bold text-blue-900 mb-2">{stats.total_active_members || 242}</div>
                     <div className="text-sm text-blue-600">+12% from last month</div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                     <div className="text-sm text-gray-600 mb-2">Pending Approvals</div>
                     <div className="text-4xl font-bold text-gray-900 mb-2">{stats.pending_approvals || 8}</div>
                     <div className="text-sm text-gray-600">Requires admin review</div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6">
                     <div className="flex items-center gap-2 text-sm text-green-600 mb-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                        Community Moderators
                     </div>
                     <div className="text-4xl font-bold text-green-900 mb-2">{stats.community_moderators || 14}</div>
                     <div className="text-sm text-green-600">Across all neighborhoods</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default Members
