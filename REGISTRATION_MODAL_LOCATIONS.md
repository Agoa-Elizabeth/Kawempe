# Registration Modal - All Locations

The same registration popup (with name and telephone fields) now appears in the following locations:

## 1. Home Page

### "Join the Community" Button (Hero Section)
- **Location**: Top of home page, hero section
- **Button Text**: "Join the Community"
- **Modal Title**: "Join Community"
- **Shows**: General community welcome message
- **Action**: Collects contact info for community interest

### Event Cards "Register →" Buttons
- **Location**: Featured events section on home page
- **Button Text**: "Register →"
- **Modal Title**: "Join Event"
- **Shows**: Event details (date, time, location, capacity)
- **Action**: Registers user for specific event

## 2. Events Page

### "Register" Buttons (Event Grid)
- **Location**: Each event card in the events grid
- **Button Text**: "Register"
- **Modal Title**: "Join Event"
- **Shows**: Event details
- **Action**: Registers user for specific event
- **Note**: Button shows "Full" and is disabled when event is at capacity

## 3. Event Detail Page

### "✓ Join Event" Button
- **Location**: Event detail page sidebar
- **Button Text**: "✓ Join Event"
- **Modal Title**: "Join Event"
- **Shows**: Event details
- **Action**: Registers user for specific event
- **Note**: Button shows "Event Full" and is disabled when capacity reached

## 4. Event Cards Component (Used Everywhere)

### "Quick Register" Button
- **Location**: Any page using EventCard component
- **Button Text**: "Quick Register"
- **Modal Title**: "Join Event"
- **Shows**: Event details
- **Action**: Registers user for specific event
- **Note**: Button shows "Event Full" and is disabled when event is at capacity

## Modal Behavior

### With Event (Event Registration)
- **Title**: "Join Event"
- **Subtitle**: Event title
- **Shows**: 
  - Event date (full format)
  - Event time
  - Event location
  - Capacity status (X/Y registered)
- **Button**: "Register Now"
- **Success**: "Successfully registered for the event!"
- **Updates**: Event registered count

### Without Event (Community Join)
- **Title**: "Join Community"
- **Subtitle**: "Connect with your neighbors and discover local events"
- **Shows**: No event details
- **Button**: "Join Now"
- **Success**: "Thank you {name}! We'll contact you at {telephone} soon."

## Form Fields (Always the Same)

1. **Full Name** (Required)
   - Icon: 👤
   - Placeholder: "John Doe"
   - Type: text

2. **Telephone** (Required)
   - Icon: 📞
   - Placeholder: "+1 (555) 123-4567"
   - Type: tel
   - Note: "We'll send you event reminders and updates"

## Visual Summary

```
┌─────────────────────────────────────────┐
│  Home Page                              │
│  ┌─────────────────────────────────┐   │
│  │ [Join the Community] ← Opens    │   │
│  │                        Modal     │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Event Cards:                           │
│  ┌──────────┐ ┌──────────┐             │
│  │ Event 1  │ │ Event 2  │             │
│  │[Register→]│ │[Register→]← Opens      │
│  └──────────┘ └──────────┘   Modal     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Events Page                            │
│  ┌──────────┐ ┌──────────┐             │
│  │ Event 1  │ │ Event 2  │             │
│  │[Register]│ │[Register]│← Opens       │
│  └──────────┘ └──────────┘   Modal     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Event Detail Page                      │
│  ┌─────────────────────────────────┐   │
│  │ Event Details                   │   │
│  │ [✓ Join Event] ← Opens Modal    │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Home page "Join the Community" button opens modal
- [ ] Home page event cards "Register →" opens modal with event details
- [ ] Events page "Register" buttons open modal with event details
- [ ] Event detail page "✓ Join Event" button opens modal
- [ ] Modal shows correct title based on context
- [ ] Event details display correctly when registering for event
- [ ] Form validation works (required fields)
- [ ] Success messages appear after submission
- [ ] Event registered count updates after registration
- [ ] "Event Full" state works correctly
- [ ] Modal closes after successful submission
- [ ] Error messages display correctly

## API Endpoints Used

### Event Registration
```
POST /api/events/{id}/register/
Body: {
  "name": "John Doe",
  "telephone": "+1234567890"
}
```

### Community Join (Future)
Currently handled in frontend only. Can be connected to a backend endpoint later:
```
POST /api/community/join/
Body: {
  "name": "John Doe",
  "telephone": "+1234567890"
}
```
