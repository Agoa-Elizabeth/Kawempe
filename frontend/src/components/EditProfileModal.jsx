import { useState, useEffect } from 'react'

const EditProfileModal = ({ isOpen, onClose, member, onSubmit }) => {
   const [formData, setFormData] = useState({
      name: '',
      phone: '',
      location: '',
      occupation: '',
      education: '',
      bio: '',
      interests: []
   })
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)
   const [newInterest, setNewInterest] = useState('')

   useEffect(() => {
      if (member) {
         setFormData({
            name: member.name || '',
            phone: member.phone || '',
            location: member.location || '',
            occupation: member.occupation || '',
            education: member.education || '',
            bio: member.bio || '',
            interests: member.interests || []
         })
      }
   }, [member])

   const handleSubmit = async (e) => {
      e.preventDefault()
      setError(null)
      setLoading(true)

      try {
         await onSubmit(formData)
         onClose()
      } catch (err) {
         setError(err.message || 'Failed to update profile')
      } finally {
         setLoading(false)
      }
   }

   const addInterest = () => {
      if (newInterest.trim() && !formData.interests.includes(newInterest.trim())) {
         setFormData({
            ...formData,
            interests: [...formData.interests, newInterest.trim()]
         })
         setNewInterest('')
      }
   }

   const removeInterest = (interest) => {
      setFormData({
         ...formData,
         interests: formData.interests.filter(i => i !== interest)
      })
   }

   if (!isOpen) return null

   return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
         <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
               <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
               <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
               >
                  ×
               </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
               {/* Error Message */}
               {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                     {error}
                  </div>
               )}

               {/* Name */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     placeholder="John Doe"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.name}
                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                     required
                  />
               </div>

               {/* Phone */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Phone Number
                  </label>
                  <input
                     type="tel"
                     placeholder="+1 (555) 123-4567"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.phone}
                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
               </div>

               {/* Location */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Location
                  </label>
                  <input
                     type="text"
                     placeholder="New York, USA"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.location}
                     onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
               </div>

               {/* Occupation and Education */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Occupation
                     </label>
                     <input
                        type="text"
                        placeholder="Software Developer"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.occupation}
                        onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Education
                     </label>
                     <input
                        type="text"
                        placeholder="Bachelor's Degree"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                     />
                  </div>
               </div>

               {/* Bio */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     About Me
                  </label>
                  <textarea
                     placeholder="Tell us about yourself..."
                     rows="4"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                     value={formData.bio}
                     onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  ></textarea>
               </div>

               {/* Interests */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Interests
                  </label>
                  <div className="flex gap-2 mb-3">
                     <input
                        type="text"
                        placeholder="Add an interest..."
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={newInterest}
                        onChange={(e) => setNewInterest(e.target.value)}
                        onKeyPress={(e) => {
                           if (e.key === 'Enter') {
                              e.preventDefault()
                              addInterest()
                           }
                        }}
                     />
                     <button
                        type="button"
                        onClick={addInterest}
                        className="px-4 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                     >
                        Add
                     </button>
                  </div>

                  {/* Selected Interests */}
                  {formData.interests.length > 0 && (
                     <div className="flex flex-wrap gap-2">
                        {formData.interests.map((interest, index) => (
                           <span
                              key={index}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                           >
                              {interest}
                              <button
                                 type="button"
                                 onClick={() => removeInterest(interest)}
                                 className="hover:text-blue-900"
                              >
                                 ×
                              </button>
                           </span>
                        ))}
                     </div>
                  )}
               </div>

               {/* Action Buttons */}
               <div className="flex gap-3 pt-4 border-t">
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
                     {loading ? 'Saving...' : 'Save Changes'}
                  </button>
               </div>
            </form>
         </div>
      </div>
   )
}

export default EditProfileModal
