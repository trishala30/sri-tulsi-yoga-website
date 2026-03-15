# Quick Start Checklist – Sri Tulsi Yoga Setup

Copy and paste this checklist. Check off each item as you complete it.

---

## **🔧 Initial Setup (5 minutes)**

- [ ] Go to [supabase.com](https://supabase.com) and create a NEW project
  - Name: `sri-tulsi-yoga`
  - Region: Closest to you
  - Save the database password!

- [ ] Get your credentials:
  - [ ] Copy **Project URL** from Supabase Settings → API
  - [ ] Copy **Anon Key** from Supabase Settings → API

- [ ] In v0, click **Settings** → Add Supabase integration OR
  - Go to **Vars** section in sidebar
  - Add two variables:
    ```
    NEXT_PUBLIC_SUPABASE_URL = [Your URL]
    NEXT_PUBLIC_SUPABASE_ANON_KEY = [Your Anon Key]
    ```

---

## **📊 Database Setup (5 minutes)**

- [ ] In Supabase, go to **SQL Editor**
- [ ] Create a **New Query**
- [ ] Go to `/scripts/01-create-tables.sql` in this project
- [ ] Copy ALL the SQL code
- [ ] Paste into Supabase SQL Editor
- [ ] Click **"Run"** button
- [ ] Wait for all queries to complete (green checkmarks)

---

## **✅ Verify Tables Created**

- [ ] In Supabase, go to **Table Editor**
- [ ] You should see these tables:
  - ✓ `therapy_requests`
  - ✓ `contact_messages`
  - ✓ `yoga_classes` (with 4 pre-loaded classes)
  - ✓ `progress_tracking`

---

## **🧪 Test Connection**

### Test Therapy Form:
- [ ] In v0 Preview, scroll to **"Smart Therapy Assessment"**
- [ ] Fill the form with any test data
- [ ] Click **"Get Therapy Plan"**
- [ ] You should see:
  - ✓ Green success card with recommendation
  - ✓ Console message: "Therapy request saved with ID: [UUID]"

### Test Contact Form:
- [ ] Scroll to **"Contact Us"** section
- [ ] Fill out name, phone, message
- [ ] Click **"Send Message"**
- [ ] You should see:
  - ✓ Success message: "Thank you for reaching out!"
  - ✓ Console message: "Contact message saved with ID: [UUID]"

---

## **📊 Verify Data in Supabase**

- [ ] In Supabase, go to **Table Editor**
- [ ] Click **`therapy_requests`** table
  - Should show 1 new row with your test data
- [ ] Click **`contact_messages`** table
  - Should show 1 new row with your test message
- [ ] Click **`yoga_classes`** table
  - Should show 4 pre-loaded yoga classes

---

## **👨‍💼 Access Admin Dashboard**

- [ ] In v0 Preview, add `/admin` to URL (e.g., `localhost:3000/admin`)
- [ ] You should see:
  - ✓ Admin Dashboard with sidebar
  - ✓ Overview with stats
  - ✓ "Therapy Requests" page showing your test data
  - ✓ "Contact Messages" page showing your test message
  - ✓ "Classes" page showing 4 yoga classes

---

## **✨ You're Done!**

Your Sri Tulsi Yoga app is now fully connected to Supabase!

### Next Features to Build:
- [ ] User authentication (sign up, login)
- [ ] Class enrollment system
- [ ] User dashboard to view own submissions
- [ ] Email notifications
- [ ] Payment integration for premium classes

---

## **🆘 Need Help?**

**Console Shows Errors?**
- Press `F12` → Console tab
- Look for `[v0]` prefixed messages
- Screenshot the error and check `SUPABASE_SETUP.md` troubleshooting section

**Supabase Dashboard Issues?**
- Check [status.supabase.com](https://status.supabase.com) for outages
- Try clearing browser cache (Ctrl+Shift+Delete)

**API Not Working?**
- Verify environment variables are set (check v0 Vars section)
- Run the SQL script again to recreate tables
- Check browser Network tab (F12 → Network) for API response

