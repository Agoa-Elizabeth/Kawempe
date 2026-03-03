# Registration System - Complete Guide

## Overview
A unified registration form (name + telephone) is used throughout the app for both event registration and general community joining.

## Features

### 1. Event Registration Modal
- **Fields**: Name, Telephone
- **Shows**: Event details (date, time, location, capacity)
- **Validates**: Event capacity, duplicate registrations
- **Updates**: Registered count automatically

### 2. Community Join Modal
- **Same form** but without specific event details
- **Purpose**: Collect contact info for general community interest
- **Message**: "Connect with your neighbors and discover local events"

## Where It Appears

### Home Page
1. **"Join the Community" button** (Hero section)
   - Opens modal without specific event
   - Collects general interest

2. **Event cards "Register →" buttons**
   - Opens modal with event details
   - Registers for specific event

### Events Page
1. **"Quick Register" button** (Event cards)
   - Opens modal with event details
   - Registers for specific event

2. **"Register" button** (Event grid)
   - Opens modal with event details
   - Registers for specific event

### Event Cards Component
- **"Quick Register" button**
   - Opens modal with event details
   - Disabled when event is full

## Backend API

### Event Registration
```
POST /api/events/{id}/register/
Body: { "name": "John Doe", "telephone": "+1234567890" }
```

**Features**:
- Prevents duplicate registrations (same phone number)
- Auto-increments registered_count
- Marks event as "full" when capacity reached
- Validates event is still active

**Response**:
```json
{
  "message": "Successfully registered for the event!",
  "registration": {
    "id": 1,
    "event": 1,
    "event_title": "Community Potluck",
    "name": "John Doe",
    "telephone": "+1234567890",
    "registered_at": "2026-02-21T10:30:00Z"
  }
}
```

## Database Models

### EventRegistration
- `event` - ForeignKey to Event
- `name` - CharField(max_length=200)
- `telephone` - CharField(max_length=20)
- `registered_at` - DateTimeField(auto_now_add=True)
- **Unique constraint**: (event, telephone) - prevents duplicates

## User Flow

### Joining Community
1. User clicks "Join the Community"
2. Modal opens with title "Join Community"
3. User enters name and telephone
4. Clicks "Join Now"
5. Success message: "Thank you {name}! We'll contact you at {telephone} soon."

### Registering for Event
1. User clicks "Register" or "Quick Register" on an event
2. Modal opens with title "Join Event"
3. Shows event details (date, time, location, capacity)
4. User enters name and telephone
5. Clicks "Register Now"
6. Success message: "Successfully registered for the event!"
7. Event's registered count updates
8. Button shows "Event Full" if capacity reached

## Error Handling

### Event Registration Errors
- **Event Full**: "This event is already full."
- **Event Inactive**: "This event is no longer accepting registrations."
- **Duplicate**: "You have already registered for this event."
- **Network Error**: "Failed to register. Please try again."

### Form Validation
- Name: Required field
- Telephone: Required field, tel input type
- Both fields show red asterisk (*)

## UI/UX Features

1. **Beautiful Modal Design**
   - Gradient header (primary to blue)
   - Clean white body
   - Responsive layout
   - Mobile-friendly

2. **Event Info Display**
   - Date with full format
   - Time display
   - Location
   - Capacity status (X/Y registered)

3. **Loading States**
   - Button shows "Submitting..." during submission
   - Button disabled during loading
   - Prevents double submissions

4. **Error Display**
   - Red error box at top of form
   - Clear error messages
   - Doesn't close modal on error

5. **Success Feedback**
   - Alert message on success
   - Modal closes automatically
   - Event list refreshes

## Testing

### Test Event Registration
1. Start both servers
2. Go to Home page or Events page
3. Click any "Register" button
4. Fill in name and telephone
5. Click "Register Now"
6. Verify success message
7. Check registered count increased

### Test Community Join
1. Go to Home page
2. Click "Join the Community" button
3. Fill in name and telephone
4. Click "Join Now"
5. Verify success message

### Test Full Event
1. Create event with capacity 1
2. Register once
3. Try to register again
4. Should see "Event Full" button (disabled)

### Test Duplicate Registration
1. Register for an event
2. Try to register again with same phone
3. Should see error message

## Future Enhancements

1. **Email Confirmation**: Send confirmation emails
2. **SMS Notifications**: Send event reminders via SMS
3. **Community Database**: Store general community registrations
4. **User Dashboard**: Show registered events
5. **Waitlist**: Allow joining waitlist for full events
6. **Calendar Integration**: Add to calendar button
7. **Social Sharing**: Share event registration
