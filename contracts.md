# KymnsCorp - API Contracts & Backend Integration Plan

## Current Frontend Implementation Status

### ✅ Completed Frontend Features
1. **Multi-language system** (FR, EN, DE, JP) with i18next
2. **Dark premium theme** with cyan accents (#00FFD1)
3. **3D Logo** (Cube SVG representing Tech/AI/Health)
4. **Spline 3D integration** (Neon balls in hero section)
5. **Responsive design** with mobile menu
6. **All sections**: Hero, Poles, Services, Why, Products, Contact, Footer
7. **Mock contact form** storing data in localStorage

### 📦 Mock Data Currently Used

#### Contact Form (mock.js)
```javascript
// Frontend: /app/frontend/src/mock.js
export const mockContactSubmit = async (formData) => {
  // Stores in localStorage: 'kymnscorp-contacts'
  // Fields: name, email, company, message, id, timestamp
}
```

**Data Structure:**
```json
{
  "name": "string",
  "email": "string", 
  "company": "string (optional)",
  "message": "string",
  "id": "number (timestamp)",
  "timestamp": "ISO string"
}
```

## Backend Implementation Plan

### 1. Database Schema

#### Collection: `contacts`
```python
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    company: Optional[str] = None
    message: str
    language: str = "fr"  # Track which language user submitted from
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"  # new, read, replied
```

### 2. API Endpoints to Implement

#### POST /api/contact
**Purpose:** Submit contact form
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Tech Corp",
  "message": "Interested in your AI solutions",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact form submitted successfully",
  "contact_id": "uuid"
}
```

#### GET /api/contacts (Admin only - optional)
**Purpose:** Retrieve all contact submissions
**Response:**
```json
{
  "contacts": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "company": "Tech Corp",
      "message": "...",
      "language": "en",
      "timestamp": "2025-01-01T10:00:00Z",
      "status": "new"
    }
  ]
}
```

### 3. Frontend Integration Changes

#### Files to Update:
1. **src/components/Contact.js**
   - Replace `mockContactSubmit` with actual API call
   - Update import from `../mock` to API service
   
```javascript
// Before (mock):
import { mockContactSubmit } from '../mock';
const result = await mockContactSubmit(formData);

// After (backend):
import axios from 'axios';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const result = await axios.post(`${BACKEND_URL}/api/contact`, {
  ...formData,
  language: currentLanguage
});
```

### 4. Backend Implementation Steps

1. **Create MongoDB model** in `server.py`
2. **Add POST /api/contact endpoint**
3. **Add email validation** using pydantic
4. **Optional: Email notification** when form submitted
5. **Test with curl** before frontend integration

### 5. Email Notification (Optional Enhancement)

If client wants email notifications when contact form is submitted:
- Use SMTP or SendGrid
- Send to: contact@kymnscorp.com
- Template: Include all form fields + timestamp

### 6. Testing Protocol

1. **Backend Testing:**
   ```bash
   curl -X POST http://localhost:8001/api/contact \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "email": "test@example.com",
       "message": "Test message"
     }'
   ```

2. **Frontend Testing:**
   - Submit form in each language
   - Verify data stored in MongoDB
   - Check success/error messages display correctly

### 7. Environment Variables

No new environment variables needed - using existing:
- `MONGO_URL` (already configured)
- `REACT_APP_BACKEND_URL` (already configured)

### 8. Files Structure

**Backend:**
- `/app/backend/server.py` - Add Contact model + endpoints

**Frontend:**
- `/app/frontend/src/components/Contact.js` - Update API call
- `/app/frontend/src/mock.js` - Can be removed after integration

## Notes

- Current implementation is **fully functional** with mock data
- Contact form submissions are stored in browser localStorage
- All UI interactions work (language switching, navigation, form validation)
- Ready for backend implementation when user requests it
- No blocking issues - frontend can be demonstrated immediately

## Next Steps (When Backend Requested)

1. Implement MongoDB Contact model
2. Create POST /api/contact endpoint
3. Update frontend Contact.js component
4. Test end-to-end flow
5. Remove mock.js file (optional cleanup)
