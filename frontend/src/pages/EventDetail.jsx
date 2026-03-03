import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, MapPin, Users, FileText, Globe, Share2, User, Frown } from 'lucide-react'
import api from '../api/axios'
import EventRegistrationModal from '../components/EventRegistrationModal'

const EventDetail = () => {
   const { id } = useParams()
   const [event, setEvent] = useState(null)
   const [loading, setLoading] = useState(true)
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false)

   useEffect(() => {
      fetchEvent()
   }, [id])

   const fetchEvent = async () => {
      try {
         const response = await api.get(`/events/${id}/`)
         setEvent(response.data)
         setLoading(false)
      } catch (error) {
         console.error('Error fetching event:', error)
         setLoading(false)
      }
   }

   const handleRegister = async (formData) => {
      try {
         const response = await api.post(`/events/${event.id}/register/`, formData)
         alert(response.data.message || 'Successfully registered!')
         fetchEvent() // Refresh event to update count
      } catch (error) {
         const errorMsg = error.response?.data?.error ||
            error.response?.data?.telephone?.[0] ||
            'Failed to register. Please try again.'
         throw new Error(errorMsg)
      }
   }

   if (loading) {
      return (
         <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
               <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
               <p className="mt-4 text-gray-600">Loading event...</p>
            </div>
         </div>
      )
   }

   if (!event) {
      return (
         <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
               <Frown className="w-16 h-16 text-gray-400 mx-auto mb-4" />
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Event not found</h2>
               <Link to="/events" className="text-primary hover:underline">← Back to Events</Link>
            </div>
         </div>
      )
   }

   return (
      <div className="min-h-screen bg-gray-50 py-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/events" className="inline-flex items-center text-primary hover:underline mb-6">
               ← Back to Events
            </Link>

            <div className="grid md:grid-cols-3 gap-8">
               {/* Main Content */}
               <div className="md:col-span-2">
                  {/* Event Header */}
                  <div className="bg-white rounded-xl overflow-hidden mb-6">
                     <div className="relative h-96">
                        {event.image ? (
                           <img
                              src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`}
                              alt={event.title}
                              className="w-full h-full object-cover"
                           />
                        ) : (
                           <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400"></div>
                        )}
                        {event.is_virtual && (
                           <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                              <Globe className="w-4 h-4" /> Virtual Event
                           </div>
                        )}
                     </div>
                     <div className="p-8">
                        <div className="flex items-center gap-2 mb-4">
                           <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                              {event.category}
                           </span>
                           <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                              {event.status}
                           </span>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">{event.title}</h1>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                 <Calendar className="w-6 h-6 text-blue-600" />
                              </div>
                              <div>
                                 <div className="text-sm text-gray-500">Date & Time</div>
                                 <div className="font-semibold text-gray-900">
                                    {new Date(event.date).toLocaleDateString('en-US', {
                                       weekday: 'long',
                                       year: 'numeric',
                                       month: 'long',
                                       day: 'numeric'
                                    })}
                                 </div>
                                 <div className="text-sm text-gray-600">{event.time}</div>
                              </div>
                           </div>

                           <div className="flex items-center gap-3 col-span-2">
                              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                 <MapPin className="w-6 h-6 text-green-600" />
                              </div>
                              <div>
                                 <div className="text-sm text-gray-500">Location</div>
                                 <div className="font-semibold text-gray-900">{event.location}</div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* About Event */}
                  <div className="bg-white rounded-xl p-8 mb-6">
                     <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <FileText className="w-6 h-6" /> About this Event
                     </h2>
                     <p className="text-gray-700 leading-relaxed">{event.description}</p>
                  </div>

                  {/* Event Agenda */}
                  {event.agenda && (
                     <div className="bg-white rounded-xl p-8 mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                           <Calendar className="w-6 h-6" /> Event Agenda
                        </h2>
                        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                           {event.agenda}
                        </div>
                     </div>
                  )}
               </div>

               {/* Sidebar */}
               <div className="space-y-6">
                  {/* Registration Card */}
                  <div className="bg-white rounded-xl p-6 sticky top-6">
                     <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-gray-600">Capacity</span>
                           <span className="font-bold text-gray-900">{event.capacity} spots</span>
                        </div>
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-gray-600">Registered</span>
                           <span className="font-bold text-primary">{event.registered_count} people</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                           <div
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{ width: `${(event.registered_count / event.capacity) * 100}%` }}
                           ></div>
                        </div>
                     </div>

                     <button
                        onClick={() => setIsRegisterModalOpen(true)}
                        className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition mb-4"
                     >
                        Register for Event
                     </button>

                     {/* Organizer Info */}
                     {event.organizer && (
                        <div className="border-t pt-4">
                           <div className="text-sm text-gray-600 mb-2">Organized by</div>
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                 {event.organizer ? event.organizer.charAt(0).toUpperCase() : <User className="w-6 h-6" />}
                              </div>
                              <div>
                                 <div className="font-semibold text-gray-900">{event.organizer}</div>
                                 <div className="text-sm text-gray-600">Event Organizer</div>
                              </div>
                           </div>
                        </div>
                     )}

                     <div className="border-t pt-4 mt-4">
                        <button className="w-full py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                           <Share2 className="w-4 h-4" /> Share Event
                        </button>
                     </div>
                  </div>

                  {/* Attendees Preview */}
                  <div className="bg-white rounded-xl p-6">
                     <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5" /> Attendees ({event.registered_count})
                     </h3>
                     <div className="flex -space-x-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                           <div key={i} className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full border-2 border-white"></div>
                        ))}
                        {event.registered_count > 5 && (
                           <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-sm font-medium text-gray-600">
                              +{event.registered_count - 5}
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Registration Modal */}
         <EventRegistrationModal
            isOpen={isRegisterModalOpen}
            onClose={() => setIsRegisterModalOpen(false)}
            event={event}
            onSubmit={handleRegister}
         />
      </div>
   )
}

export default EventDetail
