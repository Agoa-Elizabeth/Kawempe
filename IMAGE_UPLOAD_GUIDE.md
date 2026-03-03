# Event Image Upload - Testing Guide

## ✅ Implementation Complete

The event image upload feature has been fully implemented. When you upload an image while creating an event, it will appear on the event card.

## How It Works

### Backend (Django)
1. Event model has an `image` field that stores uploaded images in `media/events/`
2. Media files are served at `http://localhost:8000/media/`
3. CORS is enabled to allow frontend access

### Frontend (React)
1. EventFormModal allows image selection with preview
2. Image is sent as `multipart/form-data` to the backend
3. Event cards check if image exists and display it
4. Falls back to gradient background if no image

## Testing Steps

### 1. Start the Backend Server
```bash
cd backend
python manage.py runserver
```

### 2. Start the Frontend Server
```bash
cd frontend
npm run dev
```

### 3. Create an Event with Image

1. Go to http://localhost:5173
2. Click "Post an Event" button (on Home page or Events page)
3. Fill in the event details:
   - Event Name: "Test Event"
   - Description: "This is a test event with an image"
   - Start Date: Select any future date
   - Start Time: Select time (e.g., 2:00 PM)
   - End Date: Same or later date
   - End Time: Later time (e.g., 4:00 PM)
   - Location: "Test Location"
   - Organizer: "Test Organizer"
   - Category: Select any category
   - Capacity: 50
4. **Upload an Image**: Click on the image upload area and select an image file
5. You should see a preview of the image
6. Click "Publish Event"

### 4. Verify Image Display

After creating the event:
- The event should appear in the events list
- The uploaded image should be displayed on the event card
- If you didn't upload an image, you'll see the default gradient background

## Troubleshooting

### Image Not Showing?

1. **Check Browser Console**: Open DevTools (F12) and check for errors
2. **Check Network Tab**: Look for failed image requests
3. **Verify Backend**: 
   - Check if image was saved: `backend/media/events/`
   - Check API response includes image URL
4. **Check CORS**: Make sure backend is running and CORS is enabled

### Common Issues

#### Issue: 404 Error for Image
**Solution**: Make sure Django server is running and media URLs are configured

#### Issue: Image Upload Fails
**Solution**: 
- Check file size (should be under 5MB)
- Check file format (PNG, JPG, JPEG)
- Check backend logs for errors

#### Issue: Image Shows Broken Icon
**Solution**: 
- Verify the image URL in the API response
- Check if the URL starts with `/media/`
- Ensure the full URL is: `http://localhost:8000/media/events/filename.jpg`

## API Response Example

When you create an event with an image, the API response should look like:

```json
{
  "id": 1,
  "title": "Test Event",
  "description": "This is a test event",
  "category": "Tech",
  "date": "2026-03-15",
  "time": "14:00:00",
  "location": "Test Location",
  "capacity": 50,
  "registered_count": 0,
  "status": "active",
  "image": "/media/events/image_name.jpg",
  "is_virtual": false,
  "created_at": "2026-02-21T10:30:00Z"
}
```

## Image Display Logic

The frontend checks the image URL and constructs the full path:

```javascript
{event.image ? (
  <img 
    src={event.image.startsWith('http') ? event.image : `http://localhost:8000${event.image}`} 
    alt={event.title}
    className="w-full h-full object-cover"
  />
) : (
  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
)}
```

## Files Modified

### Backend
- `backend/events/models.py` - Event model with image field
- `backend/community_hub/settings.py` - Media configuration
- `backend/community_hub/urls.py` - Media URL serving

### Frontend
- `frontend/src/components/EventFormModal.jsx` - Image upload form
- `frontend/src/components/EventCard.jsx` - Image display
- `frontend/src/pages/Events.jsx` - FormData submission
- `frontend/src/pages/Home.jsx` - FormData submission

## Next Steps

If the image still doesn't appear after following these steps:
1. Check the browser console for errors
2. Verify the API response includes the image URL
3. Check if the image file exists in `backend/media/events/`
4. Ensure both servers (backend and frontend) are running
5. Try uploading a different image file

The feature is fully implemented and should work as expected!
