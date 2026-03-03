import { useState } from 'react'
import { Camera, X } from 'lucide-react'

const CreateGroupModal = ({ isOpen, onClose, onSubmit }) => {
   const [formData, setFormData] = useState({
      name: '',
      description: '',
      category: 'Sports',
      privacy: 'public',
      image: null
   })
   const [imagePreview, setImagePreview] = useState(null)
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)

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

   const handleSubmit = async (e) => {
      e.preventDefault()
      setError(null)
      setLoading(true)

      try {
         await onSubmit(formData)
         // Reset form
         setFormData({
            name: '',
            description: '',
            category: 'Sports',
            privacy: 'public',
            image: null
         })
         setImagePreview(null)
      } catch (err) {
         setError(err.message || 'Failed to create group')
      } finally {
         setLoading(false)
      }
   }

   if (!isOpen) return null

   return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
         <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
               <h2 className="text-2xl font-bold text-gray-900">Create New Group</h2>
               <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
               >
                  <X className="w-6 h-6" />
               </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
               {/* Error Message */}
               {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                     {error}
                  </div>
               )}

               {/* Group Name */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Group Name <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     placeholder="e.g., Football Enthusiasts"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                     value={formData.name}
                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                     required
                  />
               </div>

               {/* Description */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     placeholder="Tell people what this group is about..."
                     rows="4"
                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                     value={formData.description}
                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                     required
                  ></textarea>
               </div>

               {/* Category and Privacy */}
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category <span className="text-red-500">*</span>
                     </label>
                     <select
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                     >
                        <option value="Sports">Sports</option>
                        <option value="Technology">Technology</option>
                        <option value="Arts & Culture">Arts & Culture</option>
                        <option value="Education">Education</option>
                        <option value="Volunteering">Volunteering</option>
                        <option value="Social">Social</option>
                        <option value="Other">Other</option>
                     </select>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">
                        Privacy <span className="text-red-500">*</span>
                     </label>
                     <select
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.privacy}
                        onChange={(e) => setFormData({ ...formData, privacy: e.target.value })}
                        required
                     >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                     </select>
                  </div>
               </div>

               {/* Group Image */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Group Image
                  </label>
                  <div
                     className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition cursor-pointer"
                     onClick={() => document.getElementById('group-image-input').click()}
                  >
                     <input
                        id="group-image-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                     />
                     {imagePreview ? (
                        <div className="relative">
                           <img
                              src={imagePreview}
                              alt="Preview"
                              className="max-h-48 mx-auto rounded-lg"
                           />
                           <button
                              type="button"
                              onClick={(e) => {
                                 e.stopPropagation()
                                 setImagePreview(null)
                                 setFormData({ ...formData, image: null })
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                           >
                              <X className="w-4 h-4" />
                           </button>
                        </div>
                     ) : (
                        <div className="space-y-2">
                           <Camera className="w-12 h-12 text-gray-400 mx-auto" />
                           <p className="text-sm text-gray-600">Click to upload group image</p>
                           <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                        </div>
                     )}
                  </div>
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
                     {loading ? 'Creating...' : 'Create Group'}
                  </button>
               </div>
            </form>
         </div>
      </div>
   )
}

export default CreateGroupModal
