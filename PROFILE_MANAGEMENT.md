# Profile Management Feature

## Overview
Complete profile management system allowing users to view, edit, and delete their profiles.

## Backend APIs

### 1. Get Profile
- **Endpoint**: `GET /api/members/profile/`
- **Authentication**: Required (Token)
- **Description**: Retrieve current user's profile information
- **Response**: Member profile data including name, phone, location, occupation, education, bio, and interests

### 2. Update Profile
- **Endpoint**: `PUT /api/members/profile/`
- **Authentication**: Required (Token)
- **Description**: Update current user's profile
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "phone": "+1234567890",
    "location": "New York, USA",
    "occupation": "Software Developer",
    "education": "Bachelor's Degree",
    "bio": "About me text...",
    "interests": ["Technology", "Sports", "Music"]
  }
  ```
- **Response**: Success message with updated member data

### 3. Delete Profile
- **Endpoint**: `DELETE /api/members/profile/`
- **Authentication**: Required (Token)
- **Description**: Delete current user's profile and account permanently
- **Response**: Success message
- **Warning**: This action cannot be undone

## Frontend Components

### Profile Page (`frontend/src/pages/Profile.jsx`)
- Displays user profile information
- Shows registered events
- Edit Profile button opens modal
- Delete Account button with confirmation
- Login required check with redirect

### Edit Profile Modal (`frontend/src/components/EditProfileModal.jsx`)
- Modal form for editing profile
- Fields: Name, Phone, Location, Occupation, Education, Bio, Interests
- Interests management (add/remove tags)
- Form validation
- Loading states
- Error handling

### Auth Context Updates (`frontend/src/context/AuthContext.jsx`)
- Added `updateMember()` function to update member state after profile edit
- Maintains authentication state consistency

## Features

### View Profile
- User avatar with first letter of name
- Member status and role display
- Contact information (email, phone, location)
- Occupation and education details
- Bio/About me section
- Interests displayed as tags
- Registered events list

### Edit Profile
- Click "Edit Profile" button to open modal
- Update any profile field
- Add/remove interests dynamically
- Real-time validation
- Success/error feedback
- Auto-updates profile display after save

### Delete Account
- Click "Delete Account" button
- Confirmation dialog before deletion
- Permanently removes profile and user account
- Clears authentication and redirects to home

## Testing

Run the test script to verify all profile APIs:

```bash
cd backend
python test_auth.py
```

The test script includes:
- Get profile test
- Update profile test
- Delete profile test (optional, commented out by default)

## Usage Flow

1. User logs in
2. Navigate to Profile page
3. View profile information
4. Click "Edit Profile" to make changes
5. Update fields and save
6. Profile updates immediately
7. Optionally delete account with confirmation

## Security

- All profile endpoints require authentication
- Token-based authentication
- Users can only view/edit/delete their own profile
- Delete action requires explicit confirmation
- Proper error handling for unauthorized access

## Files Modified

### Backend
- `backend/members/views.py` - Added ProfileView with GET, PUT, DELETE methods
- `backend/members/urls.py` - Added profile endpoint route
- `backend/test_auth.py` - Added profile API tests

### Frontend
- `frontend/src/pages/Profile.jsx` - Integrated edit modal and delete functionality
- `frontend/src/components/EditProfileModal.jsx` - Created edit profile modal
- `frontend/src/context/AuthContext.jsx` - Added updateMember function
