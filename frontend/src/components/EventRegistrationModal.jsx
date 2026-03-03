import { useState } from 'react'
import { Calendar, Clock, MapPin, Users, User, Phone } from 'lucide-react'

const EventRegistrationModal = ({ isOpen, onClose, event, onSubmit }) => {
   const [formData, setFormData] = useState({
      name: '',
      telephone: ''
   })
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)

   const handleSubmit = async (e) => {
      e.preventDefault()
      setError(null)
      setLoading(true)

      try {
         await onSubmit(formData)
         // Reset form
         setFormData({ name: '', telephone: '' })
         onClose()
      } catch (err) {
         setError(err.message || 'Failed to register for event')
      } finally {
         setLoading(false)
      }
   }

   if (!isOpen) return null

   return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
         <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-4 rounded-t-2xl">
               <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{event ? 'Join Event' : 'Join Community'}</h2>
                  <button
                     onClick={onClose}
                     className="text-white hover:text-gray-200 text-3xl leading-none"
                  >
                     ×
                  </button>
               </div>
               {event && (
                  <p className="text-blue-100 text-sm mt-2">{event.title}</p>
               )}
               {!event && (
                  <p className="text-blue-100 text-sm mt-2">Connect with your neighbors and discover local events</p>
               )}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
               {/* Error Message */}
               {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                     {error}
                  </div>
               )}

               {/* Event Info */}
               {event && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2 text-sm">
                     <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', {
                           weekday: 'long',
                           month: 'long',
                           day: 'numeric',
                           year: 'numeric'
                        })}</span>
                     </div>
                     <div className="flex items-center gap-2 text-gray-700">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                     </div>
                     <div className="flex items-center gap-2 text-gray-700">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                     </div>
                     <div className="flex items-center gap-2 text-gray-700">
                        <Users className="w-4 h-4" />
                        <span>{event.registered_count}/{event.capacity} registered</span>
                     </div>
                  </div>
               )}

               {/* Name Field */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                     <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                     <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                     />
                  </div>
               </div>

               {/* Telephone Field */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Telephone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                     <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                     <input
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={formData.telephone}
                        onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                        required
                     />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">We'll send you event reminders and updates</p>
               </div>

               {/* Action Buttons */}
               <div className="flex gap-3 pt-4">
                  <button
                     type="button"
                     onClick={onClose}
                     className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                     disabled={loading}
                  >
                     Cancel
                  </button>
                  <button
                     type="submit"
                     disabled={loading}
                     className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     {loading ? 'Submitting...' : (event ? 'Register Now' : 'Join Now')}
                  </button>
               </div>

               {/* Privacy Note */}
               <p className="text-xs text-gray-500 text-center pt-2">
                  {event
                     ? 'By registering, you agree to receive event updates via phone or SMS'
                     : 'By joining, you agree to receive community updates and event notifications'
                  }
               </p>
            </form>
         </div>
      </div>
   )
}

export default EventRegistrationModal
