# Sri Tulsi Yoga – Supabase Database Setup Guide

This guide walks through connecting your Sri Tulsi Yoga application to Supabase for full-stack functionality.

---

## **Step 1: Create Supabase Project**

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click **"New Project"**
4. Fill in:
   - **Project Name**: `sri-tulsi-yoga`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Select closest to you
5. Click **"Create new project"**
6. Wait 2-3 minutes for initialization

---

## **Step 2: Get Supabase Credentials**

1. After project creation, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (labeled as "URL")
   - **anon public** key (under "API keys")
3. Keep these safe - you'll need them in the next step

Example:
```
URL: https://abcdefghijk.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## **Step 3: Add Supabase Integration to v0**

### Via v0 Sidebar:

1. In v0, click **Settings** ⚙️ in the left sidebar
2. Look for **"Integrations"** or **"Connect Services"**
3. Find **Supabase** and click to connect
4. Paste your credentials:
   - Project URL
   - Anon Key
5. v0 automatically adds these as environment variables

### Or Add Environment Variables Manually:

1. In v0 sidebar, click **"Vars"** 📋
2. Add two variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your-anon-key-here
   ```

---

## **Step 4: Create Database Tables**

### Option A: Using SQL Script (Recommended)

1. In Supabase, go to **SQL Editor**
2. Click **"New Query"**
3. Copy ALL SQL from `/scripts/01-create-tables.sql` in this project
4. Paste into Supabase SQL Editor
5. Click **"Run"** button
6. You should see success messages

### Option B: Using Supabase Dashboard

1. Go to **Table Editor** in Supabase
2. Manually create each table:

#### Table 1: `therapy_requests`
```sql
CREATE TABLE therapy_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  age INTEGER NOT NULL,
  gender VARCHAR(50) NOT NULL,
  health_condition VARCHAR(100) NOT NULL,
  experience_level VARCHAR(50) NOT NULL,
  recommendation JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table 2: `contact_messages`
```sql
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table 3: `yoga_classes`
```sql
CREATE TABLE yoga_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  schedule VARCHAR(100),
  capacity INTEGER DEFAULT 20,
  current_enrollment INTEGER DEFAULT 0,
  instructor VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table 4: `progress_tracking`
```sql
CREATE TABLE progress_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email VARCHAR(255) NOT NULL,
  weight DECIMAL(5, 2),
  stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
  flexibility_score INTEGER CHECK (flexibility_score >= 1 AND flexibility_score <= 10),
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## **Step 5: Pre-populate Yoga Classes**

Run this SQL to insert default yoga classes:

```sql
INSERT INTO yoga_classes (name, description, schedule, capacity, instructor) VALUES
('Hatha Yoga', 'Traditional yoga focusing on strength and flexibility', 'Mon, Wed, Fri at 10 AM', 20, 'Priya Singh'),
('Prenatal Yoga', 'Safe gentle yoga designed for pregnant women', 'Tue, Thu at 2 PM', 15, 'Kavya Sharma'),
('Postnatal Yoga', 'Recovery and strengthening after pregnancy', 'Mon, Wed at 4 PM', 15, 'Deepa Verma'),
('Therapy Yoga', 'Therapeutic yoga for specific health conditions', 'Daily at 9 AM', 10, 'Rajesh Kumar');
```

---

## **Step 6: Test the Connection**

### Test Therapy API:

1. In v0 Preview, go to **Therapy Assessment** section
2. Fill out the form:
   - Name: Test User
   - Age: 30
   - Gender: Female
   - Condition: Back Pain
   - Level: Beginner
3. Click "Get Therapy Plan"
4. Check the browser console (F12 → Console) for success messages
5. Go to Supabase **Table Editor** → `therapy_requests` to verify data was saved

### Test Contact API:

1. In v0 Preview, scroll to **Contact** section
2. Fill out:
   - Name: Test Name
   - Phone: 1234567890
   - Message: Test message
3. Click "Send Message"
4. Check Supabase `contact_messages` table for the entry

---

## **Step 7: Admin Dashboard**

Access the admin panel to view all submissions:

1. In v0 Preview, go to `/admin` (add `/admin` to the URL)
2. View:
   - **Overview**: Summary stats
   - **Therapy Requests**: All assessments submitted
   - **Contacts**: All contact form messages
   - **Classes**: Yoga class management

---

## **Troubleshooting**

### ❌ "Database configuration error"

- Check if environment variables are set in v0 Vars section
- Verify Project URL and Anon Key are correct
- Make sure there are no extra spaces in the values

### ❌ "Failed to save to database"

- Check Supabase Status: Go to [status.supabase.com](https://status.supabase.com)
- Verify tables exist: Go to Supabase → Table Editor
- Check Row Level Security (RLS): Should allow public INSERT (see Step 4 SQL script)

### ❌ "Cannot find module @supabase/supabase-js"

Run in terminal:
```bash
npm install @supabase/supabase-js
```

### ✅ Testing with Console Logs

The API routes include debug logs. To see them:
1. Open browser DevTools (F12)
2. Go to Console tab
3. You'll see `[v0]` prefixed debug messages

---

## **File Structure**

```
/app
  /api
    /therapy
      route.ts        ← Saves therapy assessments to DB
    /contact
      route.ts        ← Saves contact forms to DB
    /classes
      route.ts        ← Fetches yoga classes from DB
  /admin
    /layout.tsx       ← Admin sidebar layout
    page.tsx          ← Admin overview dashboard
    /therapy-requests
      page.tsx        ← View all therapy submissions
    /contacts
      page.tsx        ← View all contact messages
    /classes
      page.tsx        ← Manage yoga classes

/lib
  supabase.ts         ← Supabase client initialization
  therapy-data.ts     ← Rule-based recommendation engine

/scripts
  01-create-tables.sql  ← Database schema setup
```

---

## **API Routes Reference**

### POST /api/therapy
Receives assessment data, generates recommendation, saves to DB
```javascript
const response = await fetch('/api/therapy', {
  method: 'POST',
  body: JSON.stringify({
    name: 'John Doe',
    age: 30,
    gender: 'Male',
    condition: 'back_pain',
    level: 'beginner',
  }),
})
```

### POST /api/contact
Receives contact form, saves to DB
```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  body: JSON.stringify({
    name: 'John Doe',
    phone: '9876543210',
    message: 'Hello, interested in yoga classes',
  }),
})
```

### GET /api/classes
Fetches all yoga classes from DB
```javascript
const response = await fetch('/api/classes')
const { classes } = await response.json()
```

---

## **Next Steps**

1. **Authentication** (Future): Add Supabase Auth for user login
2. **User Profiles**: Store individual user preferences
3. **Class Enrollment**: Let users sign up for classes
4. **Progress Tracking**: Track user wellness metrics over time
5. **Email Notifications**: Send confirmations and reminders

---

## **Support**

- Supabase Docs: https://supabase.com/docs
- This Project: Check code comments for implementation details
- Issues: Check browser console (F12) for error messages

