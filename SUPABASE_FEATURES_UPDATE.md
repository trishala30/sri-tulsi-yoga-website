# Sri Tulsi Yoga - Supabase Features Update

## What's New ✨

This update adds complete Supabase integration for all forms and features:

### 1. **Class Details Modal with Full Content**
- Click "Learn More" on any yoga class card
- View detailed class information:
  - Complete course syllabus
  - Benefits breakdown
  - Instructor bio and credentials
  - Schedule and pricing
  - What you'll learn
- **Enroll directly** with name, email, phone, and special requests
- Enrollment data saves to Supabase `class_enrollments` table

### 2. **Enhanced Contact Form**
- Now includes:
  - Name (required)
  - Email (required) ✨ NEW
  - Phone (required)
  - Address (optional) ✨ NEW
  - Message (required)
- All data saves to Supabase `contact_messages` table with status tracking

### 3. **New Supabase Table: Class Enrollments**
- Stores all class enrollment submissions
- Fields:
  - `name`: Student name
  - `email`: Student email
  - `phone`: Student phone
  - `class_name`: Which class they're enrolling for
  - `message`: Special requests or questions
  - `status`: pending, confirmed, completed, cancelled
  - `created_at`: Timestamp
  - `updated_at`: Timestamp

### 4. **Updated Supabase Table: Contact Messages**
- Added new fields:
  - `email`: Contact email ✨ NEW
  - `address`: Optional address info ✨ NEW
- Existing fields:
  - `name`, `phone`, `message`
  - `status`: new, responded, archived
  - `created_at`, `updated_at`

---

## Step-by-Step Setup

### Step 1: Update Your Supabase Database

Run this SQL in your Supabase SQL Editor to update tables and add class_enrollments:

**Copy the contents of: `/scripts/01-create-tables.sql`**

Paste it in Supabase → SQL Editor → New Query → Run

**Important:** This will:
- Add `email` and `address` columns to `contact_messages`
- Create new `class_enrollments` table
- Add necessary indexes for performance
- Set up Row Level Security policies

### Step 2: Verify Your Environment Variables

In v0 sidebar → **Vars**, ensure you have:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 3: Test the Features

**Test Class Enrollment:**
1. Scroll to "Our Programs" section
2. Click "Learn More" on any class (e.g., "Hatha Yoga")
3. Fill in enrollment form
4. Click "Enroll for [Class Name]"
5. Check Supabase → `class_enrollments` table for the entry

**Test Contact Form:**
1. Scroll to "Get In Touch" section
2. Fill in all fields including NEW email and address
3. Click "Send Message"
4. Check Supabase → `contact_messages` table for the entry

### Step 4: View Admin Dashboard

1. Navigate to `/admin` in your app
2. View all therapy requests, contact messages, and classes
3. Manage status, view submissions in real-time

---

## API Endpoints

### POST /api/therapy
- **Purpose:** Submit therapy assessment + get AI recommendation
- **Fields:** name, age, gender, condition, level
- **Saves to:** `therapy_requests` table
- **Returns:** Personalized therapy plan + database ID

### POST /api/contact
- **Purpose:** Submit contact form
- **Fields:** name, email, phone, address (optional), message
- **Saves to:** `contact_messages` table
- **Returns:** Success confirmation + message ID

### POST /api/class-enrollment ✨ NEW
- **Purpose:** Enroll in a yoga class
- **Fields:** name, email, phone, class_name, message (optional)
- **Saves to:** `class_enrollments` table
- **Returns:** Enrollment confirmation + enrollment ID

### GET /api/classes
- **Purpose:** Fetch available yoga classes
- **Returns:** List of all classes with details

### GET /api/therapy-requests
- **Purpose:** Fetch all therapy requests (admin)
- **Returns:** All therapy requests with filters

### GET /api/contact-messages
- **Purpose:** Fetch all contact messages (admin)
- **Returns:** All contact messages with status

---

## Database Schema

### therapy_requests
```
id (UUID)
name (VARCHAR)
age (INTEGER)
gender (VARCHAR)
health_condition (VARCHAR)
experience_level (VARCHAR)
recommendation (JSONB) - AI-generated plan
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### contact_messages ✨ UPDATED
```
id (UUID)
name (VARCHAR)
email (VARCHAR) ✨ NEW
phone (VARCHAR)
address (VARCHAR) ✨ NEW
message (TEXT)
status (VARCHAR) - new, responded, archived
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### class_enrollments ✨ NEW
```
id (UUID)
name (VARCHAR)
email (VARCHAR)
phone (VARCHAR)
class_name (VARCHAR)
message (TEXT) - optional
status (VARCHAR) - pending, confirmed, completed, cancelled
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### yoga_classes
```
id (UUID)
name (VARCHAR)
description (TEXT)
schedule (VARCHAR)
capacity (INTEGER)
current_enrollment (INTEGER)
instructor (VARCHAR)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### progress_tracking
```
id (UUID)
user_email (VARCHAR)
weight (DECIMAL)
stress_level (INTEGER) - 1-10
flexibility_score (INTEGER) - 1-10
recorded_at (TIMESTAMP)
created_at (TIMESTAMP)
```

---

## Component Files Updated

- **components/class-details-modal.tsx** ✨ NEW - Modal for class details and enrollment
- **components/sections/classes.tsx** - Updated to use modal with full content
- **components/sections/contact.tsx** - Updated with email and address fields
- **app/api/class-enrollment/route.ts** ✨ NEW - Enrollment API endpoint
- **app/api/contact/route.ts** - Updated to accept email and address
- **scripts/01-create-tables.sql** - Updated database schema

---

## Features Summary

| Feature | Status | Supabase | API Route |
|---------|--------|----------|-----------|
| Therapy Assessment | ✅ | `therapy_requests` | `/api/therapy` |
| Contact Form | ✅ | `contact_messages` | `/api/contact` |
| Class Enrollment | ✅ NEW | `class_enrollments` | `/api/class-enrollment` |
| Class Details | ✅ NEW | `yoga_classes` | `/api/classes` |
| Progress Tracking | ✅ | `progress_tracking` | Ready to use |
| Admin Dashboard | ✅ | All tables | `/admin` |

---

## Next Steps

1. **Update SQL Schema:** Run the SQL script in Supabase
2. **Test Enrollment:** Try enrolling in a class
3. **Test Contact:** Submit a contact form with new email/address fields
4. **Monitor Admin:** Check `/admin` to see all submissions
5. **Set up Email Notifications (optional):** Configure Supabase triggers to send emails

---

## Troubleshooting

**Q: "Failed to submit enrollment" error?**
A: Check that `class_enrollments` table was created successfully in Supabase

**Q: Contact form not accepting email field?**
A: Ensure you updated the SQL schema - `contact_messages` table needs `email` column

**Q: Modal not opening when clicking "Learn More"?**
A: Check browser console for errors - should show class details data loading

**Q: Data not appearing in Supabase?**
A: Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set correctly in Vars

---

For more details, see:
- **START_HERE.md** - Quick overview
- **ARCHITECTURE.md** - System design
- **CONNECT_SUPABASE_NOW.md** - Connection guide
