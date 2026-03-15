# 🗄️ Sri Tulsi Yoga – Database Connection Setup

## **What's Been Done** ✅

Your app now has complete Supabase integration with:

1. **API Routes** that save data to database:
   - `POST /api/therapy` → Saves therapy assessments
   - `POST /api/contact` → Saves contact messages
   - `GET /api/classes` → Fetches yoga classes
   - `GET /api/therapy-requests` → Fetches all assessments (admin)
   - `GET /api/contact-messages` → Fetches all messages (admin)

2. **Supabase Utilities** (`/lib/supabase.ts`):
   - Reusable client initialization
   - TypeScript type definitions
   - Configuration helper functions

3. **Database Schema** (`/scripts/01-create-tables.sql`):
   - `therapy_requests` table
   - `contact_messages` table
   - `yoga_classes` table
   - `progress_tracking` table

4. **Documentation**:
   - `SUPABASE_SETUP.md` - Detailed step-by-step guide
   - `QUICK_START.md` - Checklist for setup
   - This file - Overview

---

## **⚡ Quick 3-Step Connection**

### Step 1️⃣ Create Supabase Project
```
1. Go to supabase.com
2. Click "New Project"
3. Name: sri-tulsi-yoga
4. Save database password
5. Wait for project to initialize
```

### Step 2️⃣ Add Environment Variables
In v0, go to **Vars** section (left sidebar):
```
NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Get these from Supabase: Settings → API

### Step 3️⃣ Create Database Tables
1. In Supabase, go to **SQL Editor**
2. Copy ALL code from `/scripts/01-create-tables.sql`
3. Click "Run"
4. Done! ✅

---

## **📊 Database Schema**

### `therapy_requests`
Stores yoga therapy assessments submitted by users.

| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Auto-generated |
| name | VARCHAR(255) | User name |
| age | INTEGER | User age |
| gender | VARCHAR(50) | Male/Female/Other |
| health_condition | VARCHAR(100) | Back Pain, PCOS, Stress, etc. |
| experience_level | VARCHAR(50) | Beginner/Intermediate/Advanced |
| recommendation | JSONB | AI-generated yoga plan (JSON) |
| created_at | TIMESTAMP | Auto-generated |
| updated_at | TIMESTAMP | Auto-generated |

### `contact_messages`
Stores contact form submissions.

| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Auto-generated |
| name | VARCHAR(255) | Sender name |
| phone | VARCHAR(20) | Phone number |
| message | TEXT | Message content |
| status | VARCHAR(50) | new / responded / archived |
| created_at | TIMESTAMP | Auto-generated |
| updated_at | TIMESTAMP | Auto-generated |

### `yoga_classes`
Pre-loaded with 4 yoga class types.

| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Auto-generated |
| name | VARCHAR(255) | Class name |
| description | TEXT | Class description |
| schedule | VARCHAR(100) | Schedule string |
| capacity | INTEGER | Max students |
| current_enrollment | INTEGER | Current enrollment |
| instructor | VARCHAR(255) | Instructor name |
| created_at | TIMESTAMP | Auto-generated |

### `progress_tracking`
Optional table for tracking user wellness progress.

| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Auto-generated |
| user_email | VARCHAR(255) | User email |
| weight | DECIMAL(5,2) | Weight in kg |
| stress_level | INTEGER | 1-10 scale |
| flexibility_score | INTEGER | 1-10 scale |
| recorded_at | TIMESTAMP | When recorded |
| created_at | TIMESTAMP | Auto-generated |

---

## **🔗 How It Works**

```
User Fills Form
    ↓
Frontend sends POST to /api/route
    ↓
API validates input
    ↓
API generates recommendation (if therapy)
    ↓
API creates Supabase client
    ↓
API inserts data into database
    ↓
Database returns ID
    ↓
API responds to frontend
    ↓
Frontend shows success message ✅
    ↓
Admin Dashboard shows new entry
```

---

## **🧪 Testing**

### Test Therapy Assessment:
```bash
# In browser, go to preview
# Scroll to "Smart Therapy Assessment" section
# Fill form with test data
# Click "Get Therapy Plan"
# Check console for success message
# Go to Supabase → therapy_requests table → see new row
```

### Test Contact Form:
```bash
# Scroll to "Contact Us" section
# Fill form with test data
# Click "Send Message"
# Check console for success message
# Go to Supabase → contact_messages table → see new row
```

### View Admin Dashboard:
```bash
# In preview URL, add /admin
# You'll see sidebar with links to:
#   - Overview
#   - Therapy Requests
#   - Contact Messages
#   - Classes
```

---

## **📁 File Structure**

```
app/
├── api/
│   ├── therapy/route.ts           ← Therapy assessment API
│   ├── contact/route.ts           ← Contact form API
│   ├── classes/route.ts           ← Fetch yoga classes
│   ├── therapy-requests/route.ts  ← Admin: get all assessments
│   └── contact-messages/route.ts  ← Admin: get all messages
├── admin/
│   ├── layout.tsx                 ← Admin sidebar layout
│   ├── page.tsx                   ← Admin overview
│   ├── therapy-requests/page.tsx  ← View all assessments
│   ├── contacts/page.tsx          ← View all messages
│   └── classes/page.tsx           ← Manage classes
└── page.tsx                       ← Main page
lib/
├── supabase.ts                    ← Supabase client utilities
├── therapy-data.ts                ← Rule-based recommendation engine
└── utils.ts
scripts/
└── 01-create-tables.sql           ← Database schema setup
```

---

## **🛠️ API Endpoints**

### POST /api/therapy
```javascript
// Request
{
  "name": "John Doe",
  "age": 30,
  "gender": "Male",
  "condition": "back_pain",
  "level": "beginner"
}

// Response
{
  "success": true,
  "user": { ... },
  "plan": { "title": "...", "poses": [...], ... },
  "id": "uuid-of-saved-record"
}
```

### POST /api/contact
```javascript
// Request
{
  "name": "John Doe",
  "phone": "9876543210",
  "message": "I want to join classes"
}

// Response
{
  "success": true,
  "message": "Thank you for reaching out!",
  "id": "uuid-of-saved-record"
}
```

### GET /api/classes
```javascript
// Response
{
  "success": true,
  "classes": [
    { "id": "...", "name": "Hatha Yoga", ... },
    { "id": "...", "name": "Prenatal Yoga", ... },
    ...
  ]
}
```

### GET /api/therapy-requests
```javascript
// Query params: ?limit=50&offset=0

// Response
{
  "success": true,
  "requests": [ ... ],
  "total": 5
}
```

### GET /api/contact-messages
```javascript
// Query params: ?limit=50&offset=0&status=new

// Response
{
  "success": true,
  "messages": [ ... ],
  "total": 3
}
```

---

## **🔐 Security Features**

- Row Level Security (RLS) policies enabled on all tables
- Public read access to `yoga_classes` (safe)
- Public insert access to submission tables (forms only)
- No sensitive data stored in frontend
- API validation on all inputs
- Environment variables for credentials

---

## **✨ Environment Variables Required**

```
# .env.local (already set in v0 Vars after integration)

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## **🚀 Next Steps**

1. **Follow QUICK_START.md** to complete setup
2. **Test all forms** to verify database saves
3. **Check admin dashboard** to view submissions
4. **Future enhancements:**
   - Add user authentication
   - Enable class enrollment
   - Create user profiles
   - Add payment integration
   - Send email notifications

---

## **❓ Troubleshooting**

| Issue | Solution |
|-------|----------|
| "Database configuration error" | Check environment variables in v0 Vars section |
| "Failed to save to database" | Verify tables exist in Supabase (run SQL script) |
| "Cannot find module @supabase/supabase-js" | Run `npm install @supabase/supabase-js` |
| Admin dashboard shows no data | Check browser console for errors (F12) |
| API returns empty arrays | Verify you've submitted forms and see console logs |

---

## **📞 Help Resources**

- Supabase Documentation: https://supabase.com/docs
- Project Setup: `/SUPABASE_SETUP.md` (detailed)
- Quick Checklist: `/QUICK_START.md` (step-by-step)
- Code Comments: Check `/app/api/*` for implementation examples

**Status: ✅ Ready to connect!**

