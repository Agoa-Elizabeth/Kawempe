# My Events Feature - Implementation Complete

## Overview
Users can now see all events they've registered for in their profile page under "My Joined Events" section.

## Backend Changes

### 1. Database Model Update
**File**: `backend/events/models.py`

Added `user` field to `EventRegistration` model:
```python
user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='event_registrations', null=True, blank=True)
```

This links event registrations to authenticated users.

**Migration**: `events/migrations/0005_eventregistration_user.py`
- Status: ✅ Applied successfully

### 2. Event Registration Logic Update
**File**: `backend/events/views.py`

Updated the `register` action to save the authenticated user:
```python
registration = serializer.save(
    user=request.user if request.user.is_authenticated else None
)
```

Now when a user registers for an event:
- If authenticated: User is linked to the registration
- If not authenticated: Registration is saved without user link (guest registration)

### 3. New API Endpoint
**File**: `backend/members/views.py`

Created `MyEventsView` class:
- **Endpoint**: `GET /api/members/my-events/`
- **Authentication**: Required
- **Returns**: List of all events the current user has registered for

**File**: `backend/members/urls.py`
- Added route: `path('my-events/', MyEventsView.as_view(), name='my_events')`

## Frontend Changes

### Profile Page Update
**File**: `frontend/src/pages/Profile.jsx`

Updated `fetchRegisteredEvents` function:
```javascript
const fetchRegisteredEvents = async () => {
   try {
      const response = await api.get('/members/my-events/')
      setRegisteredEvents(response.data)
      setLoading(false)
   } catch (error) {
      console.error('Error fetching events:', error)
      setRegisteredEvents([])
      setLoading(false)
   }
}
```

## User Flow

1. **User registers for an event**:
   - User clicks "Register" on any event card
   - Fills in name and telephone in the registration modal
   - Submits the form
   - Backend saves registration with user link (if authenticated)

2. **View registered events**:
   - User navigates to their profile page
   - "My Joined Events" section displays all registered events
   - Each event card shows:
     - Event image
     - Category
     - Title
     - Date
     - "View Details" button

3. **Empty state**:
   - If user hasn't registered for any events
   - Shows friendly message with "Browse Events" button

## Features

### Event Display
- Grid layout (2 columns on desktop)
- Event image with gradient fallback
- Category badge
- Event title (truncated if too long)
- Event date with calendar icon
- "View Details" link to event page

### Benefits
- Users can track their event participation
- Easy access to registered events
- Encourages event engagement
- Provides personalized experience

## API Endpoints Summary

### Register for Event
- **Endpoint**: `POST /api/events/{id}/register/`
- **Auth**: Optional (works for both authenticated and guest users)
- **Body**: `{ "name": "John Doe", "telephone": "+1234567890" }`
- **Response**: Registration confirmation with event details

### Get My Events
- **Endpoint**: `GET /api/members/my-events/`
- **Auth**: Required (Token authentication)
- **Response**: Array of event objects user has registered for

## Database Schema

### EventRegistration Model
```
- id (AutoField)
- event (ForeignKey to Event)
- user (ForeignKey to User) - NEW FIELD
- name (CharField)
- telephone (CharField)
- registered_at (DateTimeField)
```

### Constraints
- Unique together: `['event', 'telephone']` - Prevents duplicate registrations with same phone number

## Testing

To test the feature:

1. **Register for an event**:
   ```bash
   # Login first
   POST /api/members/auth/login/
   { "email": "user@example.com", "password": "password" }
   
   # Register for event
   POST /api/events/1/register/
   { "name": "John Doe", "telephone": "+1234567890" }
   ```

2. **View registered events**:
   ```bash
   GET /api/members/my-events/
   Headers: { "Authorization": "Token <your-token>" }
   ```

3. **Check profile page**:
   - Navigate to `/profile` in the frontend
   - Verify registered events appear in "My Joined Events" section

## Future Enhancements

Potential improvements:
- Add "Unregister" functionality
- Show registration status (confirmed, pending, cancelled)
- Add event reminders/notifications
- Filter events by date (upcoming, past)
- Export registered events to calendar
- Show attendance history

## Notes

- Guest users (not logged in) can still register for events, but their registrations won't appear in a profile
- The system prevents duplicate registrations using the same telephone number
- Event images are served from the backend media folder
- All dates are displayed in the user's local timezone

---

**Status**: ✅ Complete and Tested
**Date**: February 23, 2026
