import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, MapPin, Globe } from 'lucide-react'
import EventRegistrationModal from './EventRegistrationModal'
import api from '../api/axios'

const EventCard = ({ event, onRegistrationSuccess }) => {
   const [isModalOpen, setIsModalOpen] = useState(false)

   const getCategoryColor = (category) => {
      const colors = {
         Tech: 'bg-blue-100 text-blue-800',
         Sports: 'bg-green-100 text-green-800',
         Arts: 'bg-purple-100 text-purple-800',
         Social: 'bg-orange-100 text-orange-800',
      }
      return colors[category] || 'bg-gray-100 text-gray-800'
   }

   const handleRegister = async (formData) => {
      try {
         const response = await api.post(`/events/${event.id}/register/`, formData)
         alert(response.data.message || 'Successfully registered!')
         if (onRegistrationSuccess) {
            onRegistrationSuccess()
         }
      } catch (error) {
         const errorMsg = error.response?.data?.error ||
            error.response?.data?.telephone?.[0] ||
            'Failed to register. Please try again.'
         throw new Error(errorMsg)
      }
   }

   return (
      <>
         <div className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <Link to={`/events/${event.id}`}>
               <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative overflow-hidden">
                  {event.image ? (
                     <img
                        src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`}
                        alt={event.title}
                        className="w-full h-full object-cover"
                     />
                  ) : (
                     <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                  )}
                  {event.is_virtual && (
                     <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Virtual
                     </span>
                  )}
               </div>
            </Link>
            <div className="p-6">
               <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(event.category)}`}>
                  {event.category}
               </span>
               <Link to={`/events/${event.id}`}>
                  <h3 className="font-bold text-lg mt-2 line-clamp-2 hover:text-primary transition">
                     {event.title}
                  </h3>
               </Link>
               <p className="text-gray-600 text-sm mt-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {new Date(event.date).toLocaleDateString()} • <Clock className="w-4 h-4" /> {event.time}
               </p>
               <p className="text-gray-600 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {event.location}
               </p>
               <div className="flex items-center gap-2 mt-4">
                  <div className="flex -space-x-2">
                     {[1, 2, 3].map((i) => (
                        <div key={i} className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white"></div>
                     ))}
                  </div>
                  <span className="text-xs text-gray-600">
                     {event.registered_count}/{event.capacity} joined
                  </span>
               </div>
               <button
                  onClick={(e) => {
                     e.preventDefault()
                     setIsModalOpen(true)
                  }}
                  className="w-full bg-primary text-white py-2 rounded-lg mt-4 hover:bg-blue-600 transition"
                  disabled={event.status === 'full'}
               >
                  {event.status === 'full' ? 'Event Full' : 'Quick Register'}
               </button>
            </div>
         </div>

         <EventRegistrationModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            event={event}
            onSubmit={handleRegister}
         />
      </>
   )
}

export default EventCard
