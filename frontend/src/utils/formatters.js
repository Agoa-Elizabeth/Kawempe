export const formatDate = (dateString) => {
   const date = new Date(dateString)
   return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
   })
}

export const formatTime = (timeString) => {
   const [hours, minutes] = timeString.split(':')
   const hour = parseInt(hours)
   const ampm = hour >= 12 ? 'PM' : 'AM'
   const displayHour = hour % 12 || 12
   return `${displayHour}:${minutes} ${ampm}`
}

export const getTimeAgo = (dateString) => {
   const now = new Date()
   const date = new Date(dateString)
   const seconds = Math.floor((now - date) / 1000)

   if (seconds < 60) return 'Just now'
   if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`
   if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`
   if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`
   return formatDate(dateString)
}

export const truncateText = (text, maxLength = 100) => {
   if (text.length <= maxLength) return text
   return text.substring(0, maxLength) + '...'
}
