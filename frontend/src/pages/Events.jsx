import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Settings, Calendar, Clock, MapPin, Globe } from 'lucide-react'
import api from '../api/axios'
import EventFormModal from '../components/EventFormModal'
import EventRegistrationModal from '../components/EventRegistrationModal'

const Events = () => {
   const [events, setEvents] = useState([])
   const [filter, setFilter] = useState('All')
   const [search, setSearch] = useState('')
   const [loading, setLoading] = useState(true)
   const [isModalOpen, setIsModalOpen] = useState(false)
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false)
   const [selectedEvent, setSelectedEvent] = useState(null)

   useEffect(() => {
      fetchEvents()
   }, [])

   const fetchEvents = async () => {
      try {
         const response = await api.get('/events/?ordering=date')
         setEvents(response.data.results || response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching events:', error)
         setLoading(false)
      }
   }

   const handleEventSubmit = async (formData) => {
      try {
         // Create FormData for file upload
         const data = new FormData()
         data.append('title', formData.title)
         data.append('description', formData.description)
         if (formData.agenda) {
            data.append('agenda', formData.agenda)
         }
         if (formData.organizer) {
            data.append('organizer', formData.organizer)
         }
         data.append('category', formData.category)
         data.append('date', formData.startDate)
         data.append('time', formData.time)
         data.append('location', formData.location)
         data.append('capacity', formData.capacity || 50)
         data.append('is_virtual', formData.isVirtual)
         data.append('registered_count', 0)
         data.append('status', 'active')

         // Add image if uploaded
         if (formData.image) {
            data.append('image', formData.image)
         }

         const response = await api.post('/events/', data, {
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         })

         setEvents([response.data, ...events])
         setIsModalOpen(false)
         alert('Event posted successfully!')
      } catch (error) {
         console.error('Error posting event:', error)
         alert('Failed to post event. Please try again.')
      }
   }

   const handleRegister = async (formData) => {
      try {
         const response = await api.post(`/events/${selectedEvent.id}/register/`, formData)
         alert(response.data.message || 'Successfully registered!')
         fetchEvents() // Refresh events to update count
      } catch (error) {
         const errorMsg = error.response?.data?.error ||
            error.response?.data?.telephone?.[0] ||
            'Failed to register. Please try again.'
         throw new Error(errorMsg)
      }
   }

   const openRegisterModal = (event, e) => {
      e.preventDefault()
      e.stopPropagation()
      setSelectedEvent(event)
      setIsRegisterModalOpen(true)
   }

   const categories = ['All', 'Tech', 'Sports', 'Arts', 'Social']

   const filteredEvents = events.filter(event => {
      const matchesFilter = filter === 'All' || event.category === filter
      const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) ||
         event.location.toLowerCase().includes(search.toLowerCase())
      return matchesFilter && matchesSearch
   })

   return (
      <div className="min-h-screen bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
               <h1 className="text-4xl font-bold text-gray-900 mb-2">Upcoming Events</h1>
               <p className="text-gray-600">Discover workshops, classes, and gatherings designed to help you grow and connect with fellow members.</p>
            </div>

            {/* Tabs for Live Events and Your Groups */}
            <div className="flex gap-4 mb-8 border-b">
               <button className="px-6 py-3 font-medium text-primary border-b-2 border-primary">
                  LIVE EVENTS
               </button>
               <button className="px-6 py-3 font-medium text-gray-500 hover:text-gray-700">
                  YOUR GROUPS
               </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
               <div className="relative flex-1">
                  <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                     type="text"
                     placeholder="Search events or locations..."
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                     className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
               </div>
               <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  <span>Filters</span>
               </button>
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

            {/* Results Count and Sort */}
            <div className="flex justify-between items-center mb-6">
               <div className="text-sm text-gray-600">
                  Showing <span className="font-medium">{filteredEvents.length}</span> results
               </div>
               <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Sort by: Latest Date</option>
                  <option>Sort by: Title</option>
                  <option>Sort by: Popularity</option>
               </select>
            </div>

            {/* Events Grid */}
            {loading ? (
               <div className="text-center py-20">
                  <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
                  <p className="mt-4 text-gray-600">Loading events...</p>
               </div>
            ) : filteredEvents.length === 0 ? (
               <div className="text-center py-20">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No events found</h3>
                  <p className="text-gray-600">Try adjusting your filters or search terms</p>
               </div>
            ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {filteredEvents.map((event) => (
                     <Link key={event.id} to={`/events/${event.id}`} className="group">
                        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                           {/* Event Image */}
                           <div className="relative h-48 overflow-hidden">
                              {event.image ? (
                                 <img
                                    src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                 />
                              ) : (
                                 <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400"></div>
                              )}
                              {event.is_virtual && (
                                 <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                    <Globe className="w-3 h-3" /> Virtual
                                 </div>
                              )}
                              <div className="absolute top-4 left-4">
                                 <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                                    {event.category}
                                 </span>
                              </div>
                           </div>

                           {/* Event Details */}
                           <div className="p-6">
                              <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-primary transition line-clamp-2">
                                 {event.title}
                              </h3>

                              <div className="space-y-2 text-sm text-gray-600 mb-4">
                                 <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{new Date(event.date).toLocaleDateString('en-US', {
                                       weekday: 'short',
                                       month: 'short',
                                       day: 'numeric',
                                       year: 'numeric'
                                    })}</span>
                                    <span>•</span>
                                    <Clock className="w-4 h-4" />
                                    <span>{event.time.slice(0, 5)}</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span className="truncate">{event.location}</span>
                                 </div>
                              </div>

                              {/* Attendees and Register */}
                              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                 <div className="flex items-center gap-2">
                                    <div className="flex -space-x-2">
                                       {[1, 2, 3].map((i) => (
                                          <div key={i} className="w-7 h-7 bg-gray-300 rounded-full border-2 border-white"></div>
                                       ))}
                                    </div>
                                    <span className="text-xs text-gray-600 font-medium">
                                       {event.registered_count}/{event.capacity} joined
                                    </span>
                                 </div>
                                 <button
                                    onClick={(e) => openRegisterModal(event, e)}
                                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition"
                                    disabled={event.status === 'full'}
                                 >
                                    {event.status === 'full' ? 'Full' : 'Register'}
                                 </button>
                              </div>
                           </div>
                        </div>
                     </Link>
                  ))}
               </div>
            )}

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 text-center">
               <div className="max-w-2xl mx-auto">
                  <span className="inline-block bg-blue-200 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                     Community Exclusive
                  </span>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Have an idea for an event?</h2>
                  <p className="text-gray-600 mb-6">
                     We're always looking for new community-driven activities. Share your passion with the hub and host your own session!
                  </p>
                  <button
                     onClick={() => setIsModalOpen(true)}
                     className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition shadow-lg"
                  >
                     Pitch an Event
                  </button>
               </div>
            </div>
         </div>

         {/* Event Form Modal */}
         <EventFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleEventSubmit}
         />

         {/* Event Registration Modal */}
         <EventRegistrationModal
            isOpen={isRegisterModalOpen}
            onClose={() => setIsRegisterModalOpen(false)}
            event={selectedEvent}
            onSubmit={handleRegister}
         />
      </div>
   )
}

export default Events
