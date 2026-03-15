# Complete Supabase Setup Guide - Fresh Database

## Overview
This guide walks you through setting up a brand new Supabase project with the Sri Tulsi Yoga database from scratch.

---

## STEP 1: Create Supabase Account & Project (5 minutes)

### 1.1 Go to Supabase Website
- Visit: https://supabase.com
- Click **"Sign Up"** or **"Start Your Project"**
- Use Email or GitHub to create account
- Verify your email

### 1.2 Create New Project
- Click **"New Project"** in dashboard
- Fill in details:
  - **Project Name**: `sri-tulsi-yoga` (or your preferred name)
  - **Database Password**: Create a strong password (save this!)
  - **Region**: Choose closest to you (e.g., Asia: Singapore, India)
- Click **"Create new project"**
- Wait 2-3 minutes for initialization

### 1.3 Get Your Credentials
Once project is created, you'll see the dashboard. Get these two values:

**Step 1:** Go to **Settings** → **API**
- **Project URL**: Copy this (looks like: `https://xxxxx.supabase.co`)
- **Anon/Public Key**: Copy this (long string starting with `eyJ...`)

Save both values somewhere safe!

---

## STEP 2: Delete Old Tables (If Existing)

If you have old tables to delete:

### 2.1 Open SQL Editor
- In Supabase dashboard, click **"SQL Editor"** on left sidebar
- Click **"New Query"**

### 2.2 Run Drop Script (Optional)
```sql
-- Drop all tables if they exist
DROP TABLE IF EXISTS progress_tracking;
DROP TABLE IF EXISTS class_enrollments;
DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS therapy_requests;
DROP TABLE IF EXISTS yoga_classes;
```

Click **"Run"** button and wait for confirmation.

---

## STEP 3: Create Fresh Database Schema

### 3.1 Open SQL Editor Again
- Click **"SQL Editor"** → **"New Query"**

### 3.2 Copy the Fresh Setup Script
- Go to your project folder: `/scripts/FRESH_DATABASE_SETUP.sql`
- **Copy ALL the code** (279 lines)

### 3.3 Paste & Run in Supabase
- Paste the entire script into Supabase SQL Editor
- Click **"Run"** button
- Wait for completion (takes ~10 seconds)
- You should see green checkmarks ✓ for each table created

### What Gets Created:
- ✓ `therapy_requests` table (therapy assessments)
- ✓ `contact_messages` table (contact form submissions)
- ✓ `yoga_classes` table (4 pre-loaded classes)
- ✓ `class_enrollments` table (class enrollments)
- ✓ `progress_tracking` table (wellness tracking)

---

## STEP 4: Connect to Your Next.js App

### 4.1 Add Environment Variables in v0

**In v0 UI:**
1. Click **Settings** ⚙️ on left sidebar
2. Look for **"Vars"** or **"Environment Variables"**
3. Add two variables:

| Variable Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Paste your Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Paste your Anon Key |

Click **Save** after each one.

### 4.2 Verify Connection
- The app will automatically use these credentials
- No need to restart, changes take effect immediately

---

## STEP 5: Test Your Setup

### 5.1 Test Therapy Form
1. Open your app preview
2. Scroll to **"Smart Therapy Assessment"**
3. Fill out the form:
   - Name: Test User
   - Age: 30
   - Gender: Any
   - Health Condition: Back Pain
   - Experience Level: Beginner
4. Click **"Get Your Personalized Plan"**
5. Success message should appear ✓

### 5.2 Verify in Supabase
1. Go to Supabase dashboard
2. Click **"Table Editor"** on left
3. Click **`therapy_requests`** table
4. You should see your test submission! ✓

### 5.3 Test Class Enrollment
1. Scroll to **"Our Programs"** section
2. Click "Learn More" on any class (e.g., Hatha Yoga)
3. Modal opens with full details
4. Fill enrollment form and submit
5. Go to Supabase → `class_enrollments` table
6. Your enrollment should appear! ✓

### 5.4 Test Contact Form
1. Scroll to **"Contact Us"** section
2. Fill out form with:
   - Name, Email, Phone, Address
3. Click Submit
4. Go to Supabase → `contact_messages` table
5. Your message should appear! ✓

---

## STEP 6: View Your Data in Admin Dashboard

### 6.1 Access Admin Panel
- Visit: `https://yoursite.com/admin`
- Or click the **Admin Dashboard** link

### 6.2 View Submissions
- **Therapy Requests**: All therapy assessments
- **Contact Messages**: All contact submissions
- **Class Management**: All class enrollments

---

## TROUBLESHOOTING

### Issue: "Database configuration error"
**Solution**: Check that both environment variables are set correctly in v0 Vars section

### Issue: "Failed to save to database"
**Solution**: 
1. Verify credentials are correct
2. Check table names match in Supabase SQL Editor
3. Ensure RLS policies are created (script does this automatically)

### Issue: Data not appearing in Supabase
**Solution**:
1. Check browser console for errors (F12)
2. Go to Supabase → "SQL Editor" → check table exists
3. Refresh the page

---

## YOUR DATABASE STRUCTURE

```
therapy_requests
├── id (UUID)
├── name (string)
├── age (number)
├── gender (string)
├── health_condition (string)
├── experience_level (string)
├── recommendation (JSON)
└── timestamps

contact_messages
├── id (UUID)
├── name (string)
├── email (string) ← NEW
├── phone (string)
├── address (string) ← NEW
├── message (text)
├── status (string)
└── timestamps

yoga_classes
├── id (UUID)
├── name (string)
├── description (text)
├── schedule (string)
├── pricing (string)
├── instructor (string)
├── capacity (number)
└── timestamps

class_enrollments
├── id (UUID)
├── name (string)
├── email (string)
├── phone (string)
├── class_name (string)
├── message (text)
├── status (string)
└── timestamps

progress_tracking
├── id (UUID)
├── user_email (string)
├── weight (decimal)
├── stress_level (1-10)
├── flexibility_score (1-10)
└── timestamps
```

---

## NEXT STEPS

✅ Database is set up and connected!

Now you can:
1. **Deploy to Vercel**: Click "Publish" in v0
2. **Share with others**: Your live site works with real database
3. **Build admin features**: Use the admin dashboard to manage submissions
4. **Scale**: All data is persistent and backed up

---

## SUPPORT

For issues:
1. Check Supabase docs: https://supabase.com/docs
2. Check your database logs in Supabase "Logs" section
3. Verify credentials in v0 Settings → Vars

**You're all set! 🎉**
