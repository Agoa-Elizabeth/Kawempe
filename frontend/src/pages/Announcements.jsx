import { useState, useEffect } from 'react'
import { Bell, AlertTriangle, Megaphone, FileText, Clock, Check } from 'lucide-react'
import api from '../api/axios'

const Announcements = () => {
   const [announcements, setAnnouncements] = useState([])
   const [filter, setFilter] = useState('All Updates')
   const [loading, setLoading] = useState(true)

   useEffect(() => {
      fetchAnnouncements()
   }, [])

   const fetchAnnouncements = async () => {
      try {
         const response = await api.get('/announcements/')
         setAnnouncements(response.data.results || response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching announcements:', error)
         setLoading(false)
      }
   }

   const getIcon = (category) => {
      switch (category) {
         case 'urgent': return <AlertTriangle className="w-6 h-6 text-red-600" />
         case 'event': return <Megaphone className="w-6 h-6 text-blue-600" />
         case 'alert': return <AlertTriangle className="w-6 h-6 text-yellow-600" />
         default: return <FileText className="w-6 h-6 text-gray-600" />
      }
   }

   const getTimeAgo = (date) => {
      const now = new Date()
      const created = new Date(date)
      const hours = Math.floor((now - created) / (1000 * 60 * 60))
      if (hours < 24) return `${hours} hours ago`
      const days = Math.floor(hours / 24)
      return `${days} days ago`
   }

   return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
               <Bell className="w-6 h-6 text-primary" />
               <span className="text-xs bg-blue-100 text-primary px-2 py-1 rounded">STAY UPDATED</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">Announcements & Notifications</h1>
            <p className="text-gray-600">The latest updates from your community and alerts for your activity.</p>
         </div>

         <div className="flex justify-between items-center mb-6">
            <div className="flex gap-2 overflow-x-auto">
               {['All Updates', 'Announcements', 'Important Alerts'].map((tab) => (
                  <button
                     key={tab}
                     onClick={() => setFilter(tab)}
                     className={`px-4 py-2 rounded-lg whitespace-nowrap ${filter === tab ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                  >
                     {tab}
                  </button>
               ))}
            </div>
            <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 whitespace-nowrap flex items-center gap-2">
               <Check className="w-4 h-4" /> Mark all as read
            </button>
         </div>

         {loading ? (
            <div className="text-center py-12">Loading announcements...</div>
         ) : announcements.length === 0 ? (
            <div className="text-center py-12">No announcements</div>
         ) : (
            <div className="space-y-4">
               {announcements.map((announcement) => (
                  <div key={announcement.id} className="bg-white border-l-4 border-primary rounded-lg p-6 hover:shadow-md transition">
                     <div className="flex items-start justify-between">
                        <div className="flex gap-4 flex-1">
                           <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full flex-shrink-0">
                              {getIcon(announcement.category)}
                           </div>
                           <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                 <h3 className="font-bold text-lg">{announcement.title}</h3>
                                 {announcement.category === 'urgent' && (
                                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">URGENT</span>
                                 )}
                              </div>
                              <p className="text-gray-700 mb-3">{announcement.content}</p>
                              <div className="flex gap-4 text-sm">
                                 <button className="text-primary hover:underline">View details</button>
                                 <button className="text-gray-600 hover:underline">Mark as read</button>
                              </div>
                           </div>
                        </div>
                        <div className="text-sm text-gray-500 whitespace-nowrap ml-4 flex items-center gap-1">
                           <Clock className="w-4 h-4" /> {getTimeAgo(announcement.created_at)}
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         )}

         <div className="text-center mt-8">
            <button className="text-primary hover:underline">Load previous updates →</button>
         </div>
      </div>
   )
}

export default Announcements
