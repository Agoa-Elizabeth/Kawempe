# Community Hub - API Testing Guide

## Quick Start

The easiest way to test the API is through the built-in Swagger UI:
- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/

## Testing with Swagger UI

1. Start the backend server:
```bash
cd backend
python manage.py runserver
```

2. Open http://localhost:8000/swagger/ in your browser

3. Expand any endpoint and click "Try it out"

4. Fill in the parameters and click "Execute"

5. View the response below

## API Endpoints Reference

### Members API

#### List All Members
```http
GET /api/members/
```

**Query Parameters:**
- `search` - Search by name, email, or role
- `ordering` - Sort by field (e.g., `name`, `-joined_date`)
- `page` - Page number for pagination

**Example:**
```bash
curl http://localhost:8000/api/members/?search=sarah&ordering=-joined_date
```

**Response:**
```json
{
  "count": 5,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "name": "Sarah Jenkins",
      "email": "sarah.j@example.com",
      "role": "admin",
      "status": "active",
      "avatar": null,
      "location": "Portland, Oregon, USA",
      "phone": "+1 (503) 555-0198",
      "occupation": "Product Designer",
      "education": "Stanford University",
      "bio": "Passionate about fostering local connections...",
      "interests": ["Community Building", "Sustainable Gardening"],
      "joined_date": "2024-02-20T10:30:00Z"
    }
  ]
}
```

#### Get Member Details
```http
GET /api/members/{id}/
```

**Example:**
```bash
curl http://localhost:8000/api/members/1/
```

#### Create New Member
```http
POST /api/members/
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "role": "member",
  "status": "pending",
  "location": "New York, NY",
  "phone": "+1 (555) 123-4567",
  "occupation": "Developer",
  "bio": "Passionate about technology",
  "interests": ["Tech", "Gaming"]
}
```

**Example:**
```bash
curl -X POST http://localhost:8000/api/members/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "member",
    "status": "pending"
  }'
```

#### Update Member
```http
PUT /api/members/{id}/
Content-Type: application/json
```

**Example:**
```bash
curl -X PUT http://localhost:8000/api/members/1/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Jenkins",
    "email": "sarah.j@example.com",
    "role": "admin",
    "status": "active",
    "location": "Portland, Oregon, USA"
  }'
```

#### Partial Update Member
```http
PATCH /api/members/{id}/
Content-Type: application/json
```

**Example:**
```bash
curl -X PATCH http://localhost:8000/api/members/1/ \
  -H "Content-Type: application/json" \
  -d '{"status": "inactive"}'
```

#### Delete Member
```http
DELETE /api/members/{id}/
```

**Example:**
```bash
curl -X DELETE http://localhost:8000/api/members/1/
```

#### Get Member Statistics
```http
GET /api/members/stats/
```

**Response:**
```json
{
  "total_active_members": 242,
  "pending_approvals": 8,
  "community_moderators": 14
}
```

**Example:**
```bash
curl http://localhost:8000/api/members/stats/
```

### Events API

#### List All Events
```http
GET /api/events/
```

**Query Parameters:**
- `search` - Search by title, category, or location
- `ordering` - Sort by field (e.g., `date`, `-title`)
- `page` - Page number

**Example:**
```bash
curl http://localhost:8000/api/events/?search=yoga&ordering=date
```

**Response:**
```json
{
  "count": 7,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Morning Yoga in the Park",
      "description": "A refreshing outdoor session...",
      "category": "Sports",
      "date": "2024-02-23",
      "time": "08:30:00",
      "location": "Central Park West",
      "capacity": 30,
      "registered_count": 18,
      "status": "active",
      "image": null,
      "is_virtual": false,
      "created_at": "2024-02-20T10:00:00Z"
    }
  ]
}
```

#### Get Event Details
```http
GET /api/events/{id}/
```

**Example:**
```bash
curl http://localhost:8000/api/events/1/
```

#### Create New Event
```http
POST /api/events/
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Community Meetup",
  "description": "Monthly community gathering",
  "category": "Social",
  "date": "2024-03-15",
  "time": "18:00:00",
  "location": "Community Center",
  "capacity": 50,
  "registered_count": 0,
  "status": "active",
  "is_virtual": false
}
```

**Example:**
```bash
curl -X POST http://localhost:8000/api/events/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Community Meetup",
    "description": "Monthly gathering",
    "category": "Social",
    "date": "2024-03-15",
    "time": "18:00:00",
    "location": "Community Center",
    "capacity": 50,
    "status": "active"
  }'
```

#### Update Event
```http
PUT /api/events/{id}/
Content-Type: application/json
```

#### Delete Event
```http
DELETE /api/events/{id}/
```

#### Get Event Statistics
```http
GET /api/events/stats/
```

**Response:**
```json
{
  "active_events": 12,
  "total_members": 2450
}
```

### Announcements API

#### List All Announcements
```http
GET /api/announcements/
```

**Query Parameters:**
- `search` - Search by title or content
- `ordering` - Sort by field (e.g., `-created_at`)
- `page` - Page number

**Example:**
```bash
curl http://localhost:8000/api/announcements/?ordering=-created_at
```

**Response:**
```json
{
  "count": 6,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Community Center Maintenance",
      "content": "Please be advised that the main hall...",
      "category": "urgent",
      "is_read": false,
      "created_at": "2024-02-20T09:00:00Z"
    }
  ]
}
```

#### Get Announcement Details
```http
GET /api/announcements/{id}/
```

#### Create New Announcement
```http
POST /api/announcements/
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Event Announced",
  "content": "Join us for the upcoming community festival!",
  "category": "event",
  "is_read": false
}
```

**Example:**
```bash
curl -X POST http://localhost:8000/api/announcements/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Event",
    "content": "Join us!",
    "category": "event"
  }'
```

#### Update Announcement
```http
PUT /api/announcements/{id}/
Content-Type: application/json
```

**Example (Mark as Read):**
```bash
curl -X PATCH http://localhost:8000/api/announcements/1/ \
  -H "Content-Type: application/json" \
  -d '{"is_read": true}'
```

#### Delete Announcement
```http
DELETE /api/announcements/{id}/
```

## Testing with Postman

### Import Collection

1. Create a new collection in Postman
2. Add the base URL as a variable: `{{base_url}}` = `http://localhost:8000/api`
3. Create requests for each endpoint

### Sample Postman Requests

**Get All Members:**
- Method: GET
- URL: `{{base_url}}/members/`

**Create Member:**
- Method: POST
- URL: `{{base_url}}/members/`
- Body (JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "role": "member",
  "status": "pending"
}
```

## Testing with Python

```python
import requests

BASE_URL = "http://localhost:8000/api"

# Get all members
response = requests.get(f"{BASE_URL}/members/")
print(response.json())

# Create a new member
data = {
    "name": "Test User",
    "email": "test@example.com",
    "role": "member",
    "status": "pending"
}
response = requests.post(f"{BASE_URL}/members/", json=data)
print(response.json())

# Get member by ID
member_id = 1
response = requests.get(f"{BASE_URL}/members/{member_id}/")
print(response.json())

# Update member
data = {"status": "active"}
response = requests.patch(f"{BASE_URL}/members/{member_id}/", json=data)
print(response.json())

# Delete member
response = requests.delete(f"{BASE_URL}/members/{member_id}/")
print(response.status_code)
```

## Testing with JavaScript/Axios

```javascript
import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api';

// Get all events
const getEvents = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/events/`);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
};

// Create new event
const createEvent = async () => {
  try {
    const data = {
      title: "New Event",
      description: "Event description",
      category: "Social",
      date: "2024-03-15",
      time: "18:00:00",
      location: "Community Center",
      capacity: 50,
      status: "active"
    };
    const response = await axios.post(`${BASE_URL}/events/`, data);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
};

// Get event statistics
const getEventStats = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/events/stats/`);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
};
```

## Response Status Codes

- `200 OK` - Successful GET, PUT, PATCH
- `201 Created` - Successful POST
- `204 No Content` - Successful DELETE
- `400 Bad Request` - Invalid data
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Pagination

All list endpoints support pagination:

```bash
# Get page 2
curl http://localhost:8000/api/members/?page=2

# Response includes pagination info
{
  "count": 254,
  "next": "http://localhost:8000/api/members/?page=3",
  "previous": "http://localhost:8000/api/members/?page=1",
  "results": [...]
}
```

## Filtering and Searching

### Search
```bash
# Search members by name or email
curl http://localhost:8000/api/members/?search=sarah

# Search events by title or location
curl http://localhost:8000/api/events/?search=yoga
```

### Ordering
```bash
# Sort members by name (ascending)
curl http://localhost:8000/api/members/?ordering=name

# Sort members by joined date (descending)
curl http://localhost:8000/api/members/?ordering=-joined_date

# Sort events by date
curl http://localhost:8000/api/events/?ordering=date
```

### Combining Filters
```bash
# Search and sort
curl "http://localhost:8000/api/members/?search=admin&ordering=-joined_date"

# Pagination with search
curl "http://localhost:8000/api/events/?search=tech&page=2"
```

## Error Handling

### Validation Errors
```json
{
  "email": ["This field must be unique."],
  "date": ["Date has wrong format. Use YYYY-MM-DD."]
}
```

### Not Found
```json
{
  "detail": "Not found."
}
```

## Best Practices

1. **Always validate data** before sending to API
2. **Handle errors gracefully** in your application
3. **Use pagination** for large datasets
4. **Implement search** for better UX
5. **Cache responses** when appropriate
6. **Use HTTPS** in production
7. **Implement rate limiting** for production APIs

## Testing Checklist

- [ ] Test all CRUD operations for each resource
- [ ] Test pagination on list endpoints
- [ ] Test search functionality
- [ ] Test ordering/sorting
- [ ] Test validation errors
- [ ] Test 404 responses
- [ ] Test statistics endpoints
- [ ] Test with invalid data
- [ ] Test concurrent requests
- [ ] Test with large datasets

## Troubleshooting

### CORS Errors
If you get CORS errors when testing from a different origin:
- Check `CORS_ALLOW_ALL_ORIGINS` in settings.py
- Add your origin to `CORS_ALLOWED_ORIGINS`

### Connection Refused
- Ensure backend server is running: `python manage.py runserver`
- Check the correct port (default: 8000)

### 500 Internal Server Error
- Check Django console for error details
- Verify database is set up correctly
- Check all required fields are provided

## Additional Resources

- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/
- **Django REST Framework Docs**: https://www.django-rest-framework.org/
- **Postman Learning**: https://learning.postman.com/
