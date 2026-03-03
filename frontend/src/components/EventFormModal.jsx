import { useState } from 'react'
import { Camera } from 'lucide-react'

const EventFormModal = ({ isOpen, onClose, onSubmit }) => {
   const [formData, setFormData] = useState({
      title: '',
      description: '',
      agenda: '',
      category: '',
      startDate: '',
      startHour: '',
      startMinute: '',
      startPeriod: 'AM',
      endDate: '',
      endHour: '',
      endMinute: '',
      endPeriod: 'AM',
      location: '',
      organizer: '',
      image: null,
      additionalNotes: '',
      capacity: '',
      isVirtual: false
   })

   const [imagePreview, setImagePreview] = useState(null)

   const handleImageChange = (e) => {
      const file = e.target.files[0]
      if (file) {
         setFormData({ ...formData, image: file })
         const reader = new FileReader()
         reader.onloadend = () => {
            setImagePreview(reader.result)
         }
         reader.readAsDataURL(file)
      }
   }

   // Convert 12-hour time to 24-hour format for API
   const convertTo24Hour = (hour, minute, period) => {
      let hour24 = parseInt(hour)
      if (period === 'PM' && hour24 !== 12) {
         hour24 += 12
      } else if (period === 'AM' && hour24 === 12) {
         hour24 = 0
      }
      return `${hour24.toString().padStart(2, '0')}:${minute.padStart(2, '0')}`
   }

   const handleSubmit = (e) => {
      e.preventDefault()

      // Convert 12-hour time to 24-hour format
      const startTime = convertTo24Hour(formData.startHour, formData.startMinute, formData.startPeriod)
      const endTime = convertTo24Hour(formData.endHour, formData.endMinute, formData.endPeriod)

      // Prepare event data with image
      const eventData = {
         title: formData.title,
         description: formData.description,
         agenda: formData.agenda,
         organizer: formData.organizer,
         category: formData.category,
         startDate: formData.startDate,
         time: startTime,
         location: formData.location,
         capacity: formData.capacity || 50,
         isVirtual: formData.isVirtual,
         image: formData.image // Include the image file
      }

      onSubmit(eventData)

      // Reset form
      setFormData({
         title: '',
         description: '',
         agenda: '',
         category: '',
         startDate: '',
         startHour: '',
         startMinute: '',
         startPeriod: 'AM',
         endDate: '',
         endHour: '',
         endMinute: '',
         endPeriod: 'AM',
         location: '',
         organizer: '',
         image: null,
         additionalNotes: '',
         capacity: '',
         isVirtual: false
      })
      setImagePreview(null)
   }

   if (!isOpen) return null

   return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
         <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
               <h2 className="text-2xl font-bold text-gray-900">Post New Event</h2>
               <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
               >
                  ×
               </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
               {/* Event Name/Title */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Event Name / Title <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     placeholder="e.g. Community Potluck Picnic"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.title}
                     onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                     required
                  />
               </div>

               {/* Description */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     placeholder="Provide a detailed description of your event..."
                     rows="4"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                     value={formData.description}
                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                     required
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">Minimum 50 characters</p>
               </div>

               {/* Event Agenda */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Event Agenda <span className="text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                     placeholder="e.g. 2:00 PM - Welcome & Registration&#10;2:30 PM - Opening Remarks&#10;3:00 PM - Main Activity&#10;4:30 PM - Closing"
                     rows="5"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                     value={formData.agenda}
                     onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">List the schedule or activities for your event</p>
               </div>

               {/* Start Date and Time */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="date"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        required
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Time <span className="text-red-500">*</span>
                     </label>
                     <div className="flex gap-2">
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.startHour}
                           onChange={(e) => setFormData({ ...formData, startHour: e.target.value })}
                           required
                        >
                           <option value="">HH</option>
                           {[...Array(12)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>{i + 1}</option>
                           ))}
                        </select>
                        <span className="flex items-center text-gray-500">:</span>
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.startMinute}
                           onChange={(e) => setFormData({ ...formData, startMinute: e.target.value })}
                           required
                        >
                           <option value="">MM</option>
                           {['00', '15', '30', '45'].map((min) => (
                              <option key={min} value={min}>{min}</option>
                           ))}
                        </select>
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.startPeriod}
                           onChange={(e) => setFormData({ ...formData, startPeriod: e.target.value })}
                           required
                        >
                           <option value="AM">AM</option>
                           <option value="PM">PM</option>
                        </select>
                     </div>
                  </div>
               </div>

               {/* End Date and Time */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="date"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        required
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Time <span className="text-red-500">*</span>
                     </label>
                     <div className="flex gap-2">
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.endHour}
                           onChange={(e) => setFormData({ ...formData, endHour: e.target.value })}
                           required
                        >
                           <option value="">HH</option>
                           {[...Array(12)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>{i + 1}</option>
                           ))}
                        </select>
                        <span className="flex items-center text-gray-500">:</span>
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.endMinute}
                           onChange={(e) => setFormData({ ...formData, endMinute: e.target.value })}
                           required
                        >
                           <option value="">MM</option>
                           {['00', '15', '30', '45'].map((min) => (
                              <option key={min} value={min}>{min}</option>
                           ))}
                        </select>
                        <select
                           className="w-20 px-2 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                           value={formData.endPeriod}
                           onChange={(e) => setFormData({ ...formData, endPeriod: e.target.value })}
                           required
                        >
                           <option value="AM">AM</option>
                           <option value="PM">PM</option>
                        </select>
                     </div>
                  </div>
               </div>

               {/* Location */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Location <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                     <input
                        type="text"
                        placeholder="e.g. Community Center, Room 35"
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                        disabled={formData.isVirtual}
                     />
                     <label className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                           type="checkbox"
                           className="w-4 h-4 text-primary rounded"
                           checked={formData.isVirtual}
                           onChange={(e) => setFormData({
                              ...formData,
                              isVirtual: e.target.checked,
                              location: e.target.checked ? 'Virtual Event' : ''
                           })}
                        />
                        <span className="text-sm font-medium text-gray-700">Virtual</span>
                     </label>
                  </div>
               </div>

               {/* Organizer and Category */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Organizer <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        placeholder="Your name or organization"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.organizer}
                        onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                        required
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category <span className="text-red-500">*</span>
                     </label>
                     <select
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-white"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                     >
                        <option value="">Select category</option>
                        <option value="Social">Social</option>
                        <option value="Tech">Tech</option>
                        <option value="Sports">Sports</option>
                        <option value="Arts">Arts</option>
                        <option value="Education">Education</option>
                        <option value="Volunteering">Volunteering</option>
                     </select>
                  </div>
               </div>

               {/* Capacity */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Capacity <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="number"
                     placeholder="Maximum number of attendees"
                     min="1"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.capacity}
                     onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                     required
                  />
               </div>

               {/* Image Upload */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Event Image
                  </label>
                  <div className="flex items-center gap-4">
                     <label className="flex-1 cursor-pointer">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition">
                           {imagePreview ? (
                              <div className="space-y-2">
                                 <img src={imagePreview} alt="Preview" className="max-h-32 mx-auto rounded" />
                                 <p className="text-sm text-gray-600">Click to change image</p>
                              </div>
                           ) : (
                              <div className="space-y-2">
                                 <Camera className="w-12 h-12 text-gray-400 mx-auto" />
                                 <p className="text-sm text-gray-600">Click to upload event image</p>
                                 <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                              </div>
                           )}
                        </div>
                        <input
                           type="file"
                           accept="image/*"
                           className="hidden"
                           onChange={handleImageChange}
                        />
                     </label>
                  </div>
               </div>

               {/* Additional Notes (Optional) */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Additional Notes <span className="text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                     placeholder="Any additional information for attendees..."
                     rows="3"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                     value={formData.additionalNotes}
                     onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                  ></textarea>
               </div>

               {/* Action Buttons */}
               <div className="flex gap-3 pt-4 border-t">
                  <button
                     type="button"
                     onClick={onClose}
                     className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                  >
                     Cancel
                  </button>
                  <button
                     type="submit"
                     className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition"
                  >
                     Publish Event
                  </button>
               </div>
            </form>
         </div>
      </div>
   )
}

export default EventFormModal
