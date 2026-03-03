import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Users, BarChart, Megaphone, Search, MapPin, Download } from 'lucide-react'
import api from '../api/axios'

const EventManagement = () => {
   const [events, setEvents] = useState([])
   const [activeTab, setActiveTab] = useState('post')
   const [formData, setFormData] = useState({
      title: '',
      category: '',
      date: '',
      capacity: '',
      location: '',
      description: ''
   })

   useEffect(() => {
      fetchEvents()
   }, [])

   const fetchEvents = async () => {
      try {
         const response = await api.get('/events/')
         setEvents(response.data.results || response.data)
      } catch (error) {
         console.error('Error fetching events:', error)
      }
   }

   const handleSubmit = async (e) => {
      e.preventDefault()
      // Handle form submission
   }

   return (
      <div className="flex min-h-screen bg-gray-50">
         {/* Sidebar */}
         <div className="w-64 bg-white border-r">
            <div className="p-6">
               <div className="space-y-2">
                  <Link to="/members" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                     Member Management
                  </Link>
                  <Link to="/event-management" className="block px-4 py-3 bg-gray-100 rounded-lg font-medium text-gray-900">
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
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Event Management</h1>
                  <p className="text-gray-600">Manage your community events and engagement metrics.</p>
               </div>

               {/* Stats Grid */}
               <div className="grid grid-cols-5 gap-4 mb-8">
                  <div className="bg-white rounded-lg p-4 border">
                     <div className="text-sm text-gray-600 mb-1">Active Events</div>
                     <div className="text-3xl font-bold text-gray-900">12</div>
                     <div className="text-xs text-gray-500 mt-1">+4% vs last month</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border flex items-center justify-center">
                     <Calendar className="w-10 h-10 text-blue-600" />
                  </div>
                  <div className="bg-white rounded-lg p-4 border">
                     <div className="text-sm text-gray-600 mb-1">Total Members</div>
                     <div className="text-3xl font-bold text-gray-900">2,450</div>
                     <div className="text-xs text-gray-500 mt-1">+11% vs last month</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border flex items-center justify-center">
                     <Users className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="bg-white rounded-lg p-4 border">
                     <div className="text-sm text-gray-600 mb-1">Avg. Attendance</div>
                     <div className="text-3xl font-bold text-gray-900">88%</div>
                     <div className="text-xs text-gray-500 mt-1">+3% vs last month</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border flex items-center justify-center">
                     <BarChart className="w-10 h-10 text-purple-600" />
                  </div>
                  <div className="bg-white rounded-lg p-4 border">
                     <div className="text-sm text-gray-600 mb-1">Announcements</div>
                     <div className="text-3xl font-bold text-gray-900">4</div>
                     <div className="text-xs text-gray-500 mt-1">+0% vs last week</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border flex items-center justify-center">
                     <Megaphone className="w-10 h-10 text-orange-600" />
                  </div>
               </div>

               <div className="grid grid-cols-3 gap-8">
                  {/* Left Column - Form */}
                  <div className="col-span-2">
                     <div className="bg-white rounded-lg p-6 border">
                        {/* Tabs */}
                        <div className="flex gap-4 mb-6 border-b">
                           <button
                              onClick={() => setActiveTab('post')}
                              className={`pb-3 px-1 font-medium ${activeTab === 'post'
                                 ? 'text-primary border-b-2 border-primary'
                                 : 'text-gray-500'
                                 }`}
                           >
                              Post New Event
                           </button>
                           <button
                              onClick={() => setActiveTab('announcement')}
                              className={`pb-3 px-1 font-medium ${activeTab === 'announcement'
                                 ? 'text-primary border-b-2 border-primary'
                                 : 'text-gray-500'
                                 }`}
                           >
                              Send Announcement
                           </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                              <input
                                 type="text"
                                 placeholder="e.g. Community Potluck Picnic"
                                 className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                 value={formData.title}
                                 onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              />
                           </div>

                           <div className="grid grid-cols-2 gap-4">
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                 <input
                                    type="text"
                                    placeholder="e.g. Social, Workshop..."
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                 />
                              </div>
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                 <input
                                    type="date"
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                 />
                              </div>
                           </div>

                           <div className="grid grid-cols-2 gap-4">
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                                 <input
                                    type="number"
                                    placeholder="50"
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={formData.capacity}
                                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                 />
                              </div>
                              <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                 <div className="flex items-center gap-2">
                                    <input
                                       type="text"
                                       placeholder="Room 35 or Virtual"
                                       className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                       value={formData.location}
                                       onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                    <label className="flex items-center gap-2 text-sm">
                                       <input type="checkbox" className="rounded" />
                                       Virtual
                                    </label>
                                 </div>
                              </div>
                           </div>

                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                              <textarea
                                 placeholder="What should attendees know about this event?"
                                 rows="4"
                                 className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                 value={formData.description}
                                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              ></textarea>
                           </div>

                           <button
                              type="submit"
                              className="w-full bg-primary text-white py-2.5 rounded-lg hover:bg-blue-600 font-medium"
                           >
                              Publish Event
                           </button>
                        </form>
                     </div>

                     {/* Manage Events */}
                     <div className="bg-white rounded-lg p-6 border mt-6">
                        <div className="flex items-center justify-between mb-4">
                           <div>
                              <h2 className="text-xl font-bold text-gray-900">Manage Events</h2>
                              <p className="text-sm text-gray-600">View list of all currently scheduled activities</p>
                           </div>
                           <div className="relative">
                              <Search className="absolute left-2.5 top-2.5 w-5 h-5 text-gray-400" />
                              <input
                                 type="text"
                                 placeholder="Search events..."
                                 className="pl-8 pr-4 py-2 border rounded-lg text-sm"
                              />
                           </div>
                        </div>

                        <table className="w-full">
                           <thead className="border-b">
                              <tr className="text-left text-sm text-gray-600">
                                 <th className="pb-3 font-medium">Event Name</th>
                                 <th className="pb-3 font-medium">Date</th>
                                 <th className="pb-3 font-medium">Capacity</th>
                                 <th className="pb-3 font-medium">Status</th>
                                 <th className="pb-3 font-medium">Actions</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y">
                              {events.slice(0, 4).map((event) => (
                                 <tr key={event.id} className="text-sm">
                                    <td className="py-3">
                                       <div className="font-medium text-gray-900">{event.title}</div>
                                       <div className="text-xs text-gray-500 flex items-center gap-1">
                                          <MapPin className="w-3 h-3" /> {event.location}
                                       </div>
                                    </td>
                                    <td className="py-3 text-gray-600">
                                       {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="py-3">
                                       <div className="flex items-center gap-2">
                                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                             <div
                                                className="h-full bg-blue-500"
                                                style={{ width: `${(event.registered_count / event.capacity) * 100}%` }}
                                             ></div>
                                          </div>
                                          <span className="text-xs text-gray-600">{event.registered_count}/{event.capacity}</span>
                                       </div>
                                    </td>
                                    <td className="py-3">
                                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${event.status === 'active' ? 'bg-blue-100 text-blue-800' :
                                          event.status === 'full' ? 'bg-gray-100 text-gray-800' :
                                             'bg-red-100 text-red-800'
                                          }`}>
                                          {event.status?.charAt(0).toUpperCase() + event.status?.slice(1)}
                                       </span>
                                    </td>
                                    <td className="py-3">
                                       <button className="text-gray-400 hover:text-gray-600">⋮</button>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t">
                           <div className="text-sm text-gray-600">Showing 4 of 12 events</div>
                           <div className="flex gap-2">
                              <button className="px-3 py-1 border rounded text-sm hover:bg-gray-50">← Previous</button>
                              <button className="px-3 py-1 border rounded text-sm hover:bg-gray-50">Next →</button>
                           </div>
                        </div>
                     </div>

                     {/* Attendance Trends */}
                     <div className="bg-white rounded-lg p-6 border mt-6">
                        <div className="flex items-center justify-between mb-6">
                           <div>
                              <h2 className="text-xl font-bold text-gray-900">Attendance Trends</h2>
                              <p className="text-sm text-gray-600">Monthly comparison of registrations vs actual check-ins</p>
                           </div>
                           <button className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2">
                              <Download className="w-4 h-4" /> Export
                           </button>
                        </div>
                        <div className="h-64 flex items-end justify-around gap-4">
                           {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => (
                              <div key={month} className="flex-1 flex flex-col items-center">
                                 <div className="w-full flex gap-1 items-end h-48">
                                    <div
                                       className="flex-1 bg-blue-500 rounded-t"
                                       style={{ height: `${40 + Math.random() * 60}%` }}
                                    ></div>
                                    <div
                                       className="flex-1 bg-green-500 rounded-t"
                                       style={{ height: `${30 + Math.random() * 50}%` }}
                                    ></div>
                                 </div>
                                 <div className="text-xs text-gray-600 mt-2">{month}</div>
                              </div>
                           ))}
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-4">
                           <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-blue-500 rounded"></div>
                              <span className="text-sm text-gray-600">Registered</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-green-500 rounded"></div>
                              <span className="text-sm text-gray-600">Attended</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Right Column - Event Diversity */}
                  <div>
                     <div className="bg-white rounded-lg p-6 border">
                        <h3 className="font-bold text-gray-900 mb-2">Event Diversity</h3>
                        <p className="text-sm text-gray-600 mb-6">Distribution by category</p>

                        <div className="flex items-center justify-center mb-6">
                           <div className="relative w-48 h-48">
                              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                                 <circle cx="50" cy="50" r="40" fill="none" stroke="#3B82F6" strokeWidth="20" strokeDasharray="75 25" />
                                 <circle cx="50" cy="50" r="40" fill="none" stroke="#10B981" strokeWidth="20" strokeDasharray="15 85" strokeDashoffset="-75" />
                                 <circle cx="50" cy="50" r="40" fill="none" stroke="#F59E0B" strokeWidth="20" strokeDasharray="7 93" strokeDashoffset="-90" />
                                 <circle cx="50" cy="50" r="40" fill="none" stroke="#EF4444" strokeWidth="20" strokeDasharray="3 97" strokeDashoffset="-97" />
                              </svg>
                           </div>
                        </div>

                        <div className="space-y-3">
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                 <span className="text-sm text-gray-700">Social</span>
                              </div>
                              <span className="text-sm font-medium text-gray-900">45%</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                 <span className="text-sm text-gray-700">Tech</span>
                              </div>
                              <span className="text-sm font-medium text-gray-900">30%</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                 <span className="text-sm text-gray-700">Sports</span>
                              </div>
                              <span className="text-sm font-medium text-gray-900">15%</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                 <span className="text-sm text-gray-700">Arts</span>
                              </div>
                              <span className="text-sm font-medium text-gray-900">10%</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default EventManagement
