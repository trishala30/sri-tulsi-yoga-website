# 🚀 CONNECT SUPABASE NOW – 3 Easy Steps

> Your Sri Tulsi Yoga app is ready! Follow these 3 simple steps to connect your database.

---

## **STEP 1️⃣ – Create Your Supabase Project (2 minutes)**

1. Open [supabase.com](https://supabase.com)
2. Click **"New Project"** button (top right)
3. Fill in these details:
   - **Project name:** `sri-tulsi-yoga`
   - **Database password:** Create any strong password (save it!)
   - **Region:** Choose your closest region
4. Click **"Create new project"**
5. ⏳ Wait 2-3 minutes for setup to complete

✅ **You now have a Supabase project!**

---

## **STEP 2️⃣ – Add Credentials to v0 (1 minute)**

### Find Your Credentials:
1. In Supabase, go to **Settings** ⚙️ (bottom left sidebar)
2. Click **API** tab
3. Copy these two values:
   ```
   📋 Project URL (labeled "URL") – starts with https://
   📋 anon public (under "API keys" section)
   ```

### Add to v0:
1. In v0, click **"Settings"** ⚙️ in the left sidebar
2. Find **"Integrations"** or click **"Vars"** 📋
3. Add two environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = [paste your Project URL]
   NEXT_PUBLIC_SUPABASE_ANON_KEY = [paste your anon key]
   ```
4. Save/Confirm

✅ **Environment variables are set!**

---

## **STEP 3️⃣ – Create Database Tables (2 minutes)**

### Run the SQL Setup Script:

1. In Supabase, go to **SQL Editor** (left sidebar)
2. Click **"New Query"** button
3. Open this file in your project: `/scripts/01-create-tables.sql`
4. **Copy ALL the SQL code**
5. Go back to Supabase SQL Editor and **paste** it
6. Click the **"Run"** button ▶️
7. ⏳ Wait for completion – you'll see green checkmarks ✓

✅ **Database is ready!**

---

## **🎉 You're Connected!**

Your app is now fully set up with Supabase. 

### Test It:

1. In v0 Preview, scroll down to **"Smart Therapy Assessment"** form
2. Fill it out with any test data
3. Click **"Get Therapy Plan"**
4. ✅ You should see a success message and recommendation card

5. Scroll to **"Contact Us"** section
6. Fill out the form
7. Click **"Send Message"**
8. ✅ You should see a success message

### Verify Data Saved:

1. Go to Supabase Dashboard
2. Click **"Table Editor"** (left sidebar)
3. Click on **`therapy_requests`** table
   - You should see your test submission!
4. Click on **`contact_messages`** table
   - You should see your test contact message!

---

## **📊 View Admin Dashboard**

1. In v0 Preview, look at the current URL
2. Change it to add `/admin` at the end
   - Example: `localhost:3000/admin` or `your-url/admin`
3. You'll see the **Admin Dashboard** with:
   - ✅ Overview stats
   - ✅ All therapy requests
   - ✅ All contact messages
   - ✅ Yoga classes management

---

## **🆘 If Something Goes Wrong**

### ❌ "Database configuration error"
**Fix:** 
- Check v0 Vars section – make sure both environment variables are added
- Copy exactly from Supabase (no extra spaces)
- Try refreshing the page

### ❌ "Failed to save to database"
**Fix:**
- Go to Supabase SQL Editor
- Run the `/scripts/01-create-tables.sql` script again
- Check that all tables are created (go to Table Editor)

### ❌ "Cannot find module @supabase/supabase-js"
**Fix:**
- The package should install automatically
- If not, wait a few seconds and refresh

### ❌ No data appears in tables
**Fix:**
- Open browser console (F12 key)
- Submit the form again
- Look for messages starting with `[v0]` in the console
- These will tell you what's wrong

---

## **📚 Need More Help?**

Read these files in your project:
- **`SUPABASE_SETUP.md`** – Detailed step-by-step guide
- **`QUICK_START.md`** – Checklist format
- **`DATABASE_SETUP_SUMMARY.md`** – Complete overview
- **`.env.example`** – Environment variable template

---

## **✨ What You Can Do Now**

✅ Users can submit yoga therapy assessments  
✅ App saves data to Supabase  
✅ Admins can view all submissions  
✅ Contact forms are saved  
✅ Yoga classes are stored  

---

## **🚀 Next Steps (Future)**

Want to add more features? You can:
- Add user login/signup (Supabase Auth)
- Let users enroll in classes
- Create user progress tracking
- Send email confirmations
- Add payment for premium classes

---

**That's it! Your Sri Tulsi Yoga app is now live with a real database! 🎉**

