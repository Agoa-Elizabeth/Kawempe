import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Calendar, Heart, Clock, MapPin, AlertTriangle, Megaphone, FileText, Mail } from 'lucide-react'
import api from '../api/axios'
import EventFormModal from '../components/EventFormModal'
import EventRegistrationModal from '../components/EventRegistrationModal'

const Home = () => {
   const [events, setEvents] = useState([])
   const [announcements, setAnnouncements] = useState([])
   const [isModalOpen, setIsModalOpen] = useState(false)
   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false)
   const [selectedEvent, setSelectedEvent] = useState(null)

   useEffect(() => {
      fetchEvents()
      fetchAnnouncements()
   }, [])

   const fetchEvents = async () => {
      try {
         const response = await api.get('/events/?ordering=date')
         const data = response.data.results || response.data
         setEvents(data.slice(0, 3))
      } catch (error) {
         console.error('Error fetching events:', error)
      }
   }

   const fetchAnnouncements = async () => {
      try {
         const response = await api.get('/announcements/?ordering=-created_at')
         const data = response.data.results || response.data
         setAnnouncements(data.slice(0, 3))
      } catch (error) {
         console.error('Error fetching announcements:', error)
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

         await api.post('/events/', data, {
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         })

         setIsModalOpen(false)
         alert('Event posted successfully!')
         fetchEvents() // Refresh events
      } catch (error) {
         console.error('Error posting event:', error)
         alert('Failed to post event. Please try again.')
      }
   }

   const handleJoinCommunity = async (formData) => {
      try {
         // For now, just save the contact info
         alert(`Thank you ${formData.name}! We'll contact you at ${formData.telephone} soon.`)
         console.log('Community registration:', formData)
      } catch (error) {
         throw new Error('Failed to join community. Please try again.')
      }
   }

   const handleEventRegister = async (formData) => {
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
      if (e) {
         e.preventDefault()
         e.stopPropagation()
      }
      setSelectedEvent(event)
      setIsRegisterModalOpen(true)
   }

   const openJoinCommunityModal = (e) => {
      e.preventDefault()
      setSelectedEvent(null) // No specific event, just joining community
      setIsRegisterModalOpen(true)
   }

   return (
      <div>
         {/* Hero Section */}
         <section className="relative bg-white py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                     <div className="inline-block bg-blue-50 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 flex items-center gap-2">
                        <Users className="w-4 h-4" /> Join our community
                     </div>
                     <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Where Your Neighborhood <span className="text-primary">Connects</span>
                     </h1>
                     <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                        Empowering communities to thrive through shared activities, local events, and meaningful digital engagement.
                     </p>
                     <div className="flex flex-col sm:flex-row gap-4">
                        <button
                           onClick={openJoinCommunityModal}
                           className="bg-primary text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-600 transition text-center"
                        >
                           Join the Community
                        </button>
                        <Link to="/events" className="bg-white text-primary px-8 py-4 rounded-lg font-medium border-2 border-primary hover:bg-blue-50 transition text-center">
                           Browse Events
                        </Link>
                     </div>
                  </div>
                  <div className="relative">
                     <div className="rounded-2xl overflow-hidden shadow-2xl">
                        <img
                           src="public/kawempe.jpeg "
                           alt="Community gathering"
                           className="w-full h-full object-cover"
                        />
                     </div>
                     {/* <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg hidden md:block">
                        <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-2xl">✓</span>
                           </div>
                           <div>
                              <div className="font-bold text-gray-900">500+</div>
                              <div className="text-sm text-gray-600">Active Members</div>
                           </div>
                        </div>
                     </div> */}
                  </div>
               </div>
            </div>
         </section>

         {/* Stats Section */}
         <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="text-center">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                        <Users className="w-8 h-8 text-blue-600" />
                     </div>
                     <div className="text-4xl font-bold text-gray-900 mb-2">250+</div>
                     <div className="text-gray-600 font-medium">Active Members</div>
                  </div>
                  <div className="text-center">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                        <Calendar className="w-8 h-8 text-green-600" />
                     </div>
                     <div className="text-4xl font-bold text-gray-900 mb-2">12</div>
                     <div className="text-gray-600 font-medium">Monthly Events</div>
                  </div>
                  <div className="text-center">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                        <Heart className="w-8 h-8 text-purple-600" />
                     </div>
                     <div className="text-4xl font-bold text-gray-900 mb-2">8</div>
                     <div className="text-gray-600 font-medium">Excited Members</div>
                  </div>
                  <div className="text-center">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                        <Clock className="w-8 h-8 text-orange-600" />
                     </div>
                     <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
                     <div className="text-gray-600 font-medium">Volunteer Hours</div>
                  </div>
               </div>
            </div>
         </section>

         {/* Upcoming Events Section */}
         <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-center mb-12">
                  <div>
                     <h2 className="text-4xl font-bold text-gray-900 mb-2">Upcoming Community Events</h2>
                     <p className="text-gray-600">Discover workshops, classes, and gatherings designed to help you grow</p>
                  </div>
                  <Link to="/events" className="text-primary font-semibold hover:underline hidden md:block">
                     View All Events →
                  </Link>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {events.length > 0 ? events.map((event) => (
                     <Link key={event.id} to={`/events/${event.id}`} className="group">
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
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
                              <div className="absolute top-4 left-4">
                                 <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                                    {event.category}
                                 </span>
                              </div>
                           </div>
                           <div className="p-6">
                              <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-primary transition">
                                 {event.title}
                              </h3>
                              <div className="space-y-2 text-sm text-gray-600 mb-4">
                                 <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                    <span>•</span>
                                    <Clock className="w-4 h-4" />
                                    <span>{event.time}</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span className="truncate">{event.location}</span>
                                 </div>
                              </div>
                              <div className="flex items-center justify-between pt-4 border-t">
                                 <div className="flex -space-x-2">
                                    {[1, 2, 3].map((i) => (
                                       <div key={i} className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
                                    ))}
                                    <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium">
                                       +{event.registered_count}
                                    </div>
                                 </div>
                                 <button
                                    onClick={(e) => openRegisterModal(event, e)}
                                    className="text-primary font-semibold text-sm hover:underline"
                                 >
                                    Register →
                                 </button>
                              </div>
                           </div>
                        </div>
                     </Link>
                  )) : (
                     <div className="col-span-3 text-center py-12 text-gray-500">
                        Loading events...
                     </div>
                  )}
               </div>

               <div className="text-center mt-8 md:hidden">
                  <Link to="/events" className="text-primary font-semibold hover:underline">
                     View All Events →
                  </Link>
               </div>
            </div>
         </section>

         {/* Latest Announcements Section */}
         <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-center mb-12">
                  <div>
                     <h2 className="text-4xl font-bold text-gray-900 mb-2">Latest Announcements</h2>
                     <p className="text-gray-600">Stay up-to-date with the latest updates from the community</p>
                  </div>
                  <Link to="/announcements" className="text-primary font-semibold hover:underline hidden md:block">
                     View All Updates →
                  </Link>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {announcements.length > 0 ? announcements.slice(0, 2).map((announcement) => (
                     <div key={announcement.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
                        <div className="flex items-start gap-4">
                           <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                 {announcement.category === 'urgent' ? <AlertTriangle className="w-6 h-6 text-red-600" /> :
                                    announcement.category === 'event' ? <Megaphone className="w-6 h-6 text-blue-600" /> :
                                       announcement.category === 'alert' ? <AlertTriangle className="w-6 h-6 text-yellow-600" /> :
                                          <FileText className="w-6 h-6 text-gray-600" />}
                              </div>
                           </div>
                           <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                 <h3 className="font-bold text-lg text-gray-900">{announcement.title}</h3>
                                 {announcement.category === 'urgent' && (
                                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                                       URGENT
                                    </span>
                                 )}
                              </div>
                              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{announcement.content}</p>
                              <div className="flex items-center justify-between">
                                 <span className="text-xs text-gray-500">
                                    {new Date(announcement.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                 </span>
                                 <Link to="/announcements" className="text-primary text-sm font-medium hover:underline">
                                    Read more →
                                 </Link>
                              </div>
                           </div>
                        </div>
                     </div>
                  )) : (
                     <div className="col-span-2 text-center py-12 text-gray-500">
                        Loading announcements...
                     </div>
                  )}

                  {announcements.length > 2 && (
                     <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 flex items-center justify-center">
                        <div className="text-center">
                           <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                           <h3 className="font-bold text-xl text-gray-900 mb-2">More Updates Available</h3>
                           <p className="text-gray-600 mb-4">Check out all community announcements</p>
                           <Link to="/announcements" className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition">
                              View All
                           </Link>
                        </div>
                     </div>
                  )}
               </div>
            </div>
         </section>

         {/* CTA Section */}
         <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
               <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to be a part of something bigger?
               </h2>
               <p className="text-xl mb-10 text-blue-100">
                  Join Community Hub today and connect with neighbors, discover local events, and build a thriving network of neighbors.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/signup" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-center">
                     Create Your Account
                  </Link>
                  <button
                     onClick={() => setIsModalOpen(true)}
                     className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition"
                  >
                     Post an Event
                  </button>
               </div>
            </div>
         </section>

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
            onSubmit={selectedEvent ? handleEventRegister : handleJoinCommunity}
         />
      </div>
   )
}

export default Home
