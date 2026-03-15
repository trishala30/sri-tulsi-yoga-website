# 🎯 START HERE – Sri Tulsi Yoga Supabase Connection Guide

> Everything is ready. Follow these simple steps to connect your database.

---

## **📋 What You Have**

Your Sri Tulsi Yoga web application is **100% built** and includes:

✅ Beautiful responsive frontend (8 major sections)  
✅ Backend API routes (5 routes)  
✅ Admin dashboard (4 pages)  
✅ Supabase-ready code (just needs connection)  
✅ Complete documentation  
✅ TypeScript for type safety  
✅ Business logic (rule-based recommendation engine)  

---

## **⚡ 3-Step Quick Connect**

### **STEP 1: Create Supabase Project**
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Name it: `sri-tulsi-yoga`
4. Create strong database password
5. Wait 2-3 minutes

### **STEP 2: Add Credentials to v0**
In v0 left sidebar:
1. Click **"Vars"** 📋
2. Add two environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = [copy from Supabase Settings→API]
   NEXT_PUBLIC_SUPABASE_ANON_KEY = [copy from Supabase Settings→API]
   ```

### **STEP 3: Run Database Setup**
In Supabase Dashboard:
1. Go to **SQL Editor**
2. Copy ALL code from `/scripts/01-create-tables.sql`
3. Paste it
4. Click **"Run"** button
5. ✅ Done!

---

## **🧪 Test It Works**

### Verify in Your App:
1. In v0 Preview, scroll to **"Smart Therapy Assessment"**
2. Fill with any test data
3. Submit
4. ✅ You should see success message

### Verify in Supabase:
1. Go to Supabase Dashboard
2. Click **"Table Editor"**
3. Click **`therapy_requests`**
4. ✅ You should see your test submission!

---

## **👨‍💼 Access Admin Dashboard**

In v0 Preview, add `/admin` to the URL:
```
Example: localhost:3000/admin
```

You'll see:
- Overview stats
- Table of all therapy assessments
- Table of all contact messages  
- Yoga classes management

---

## **📚 Documentation Files**

| File | Purpose | When to Read |
|------|---------|-------------|
| **CONNECT_SUPABASE_NOW.md** | 3 simple steps | First time only |
| **QUICK_START.md** | Checklist format | Visual learner |
| **SUPABASE_SETUP.md** | Detailed guide | Need deep explanation |
| **DATABASE_SETUP_SUMMARY.md** | Complete reference | API & schema docs |
| **ARCHITECTURE.md** | System design | Understand full flow |
| **SETUP_COMPLETE.md** | What was built | See everything |

---

## **✨ Key Features Already Built**

### Frontend
- ✅ Hero section with CTA
- ✅ Therapy assessment form
- ✅ Class cards display
- ✅ Progress tracker UI
- ✅ Gallery with zoom effect
- ✅ Contact form with map
- ✅ Responsive mobile design
- ✅ Smooth animations

### Backend
- ✅ `/api/therapy` → AI recommendation + saves to DB
- ✅ `/api/contact` → Saves contact to DB
- ✅ `/api/classes` → Fetches classes from DB
- ✅ Admin APIs for dashboard

### Database
- ✅ 4 tables with proper schema
- ✅ Row Level Security enabled
- ✅ Pre-populated yoga classes
- ✅ Timestamps on all records

### Admin Dashboard
- ✅ Sidebar navigation
- ✅ Overview page with stats
- ✅ View all therapy requests
- ✅ View all contact messages
- ✅ Manage yoga classes

---

## **🔧 What If Something Goes Wrong?**

### "Database configuration error"
```
👉 Check environment variables in v0 Vars
👉 Verify no extra spaces in credentials
👉 Credentials from: Supabase Dashboard → Settings → API
```

### "Failed to save to database"
```
👉 Verify tables exist (go to Supabase → Table Editor)
👉 Run SQL script again: /scripts/01-create-tables.sql
👉 Check browser console (F12) for error details
```

### "Cannot find module @supabase/supabase-js"
```
👉 Wait a few seconds (auto-installs)
👉 Refresh the page
👉 Check v0 is installing dependencies
```

### No data appears in database
```
👉 Open browser console (F12 → Console tab)
👉 Look for messages starting with [v0]
👉 These explain what went wrong
👉 Submit the form again after checking
```

---

## **📊 API Endpoints Reference**

```bash
# Therapy Assessment
POST /api/therapy
{
  "name": "John Doe",
  "age": 30,
  "gender": "Male",
  "condition": "back_pain",
  "level": "beginner"
}

# Contact Form
POST /api/contact
{
  "name": "John Doe",
  "phone": "9876543210",
  "message": "I want to join"
}

# Fetch Classes
GET /api/classes

# Admin: Therapy Requests
GET /api/therapy-requests?limit=50&offset=0

# Admin: Contact Messages
GET /api/contact-messages?limit=50&offset=0&status=new
```

---

## **💾 Database Tables**

### `therapy_requests` - Stores assessments
- id, name, age, gender, health_condition, experience_level
- recommendation (stores full AI plan as JSON)
- created_at, updated_at

### `contact_messages` - Stores contacts
- id, name, phone, message, status
- created_at, updated_at

### `yoga_classes` - Pre-loaded classes
- id, name, description, schedule
- capacity, current_enrollment, instructor
- 4 classes pre-loaded

### `progress_tracking` - Optional progress
- id, user_email, weight, stress_level, flexibility_score
- recorded_at, created_at

---

## **🎓 For Your College Project**

This is **perfect for submission** because:

✅ **Professional quality** – Looks like real startup  
✅ **Full-stack** – Frontend + Backend + Database  
✅ **Commented code** – Explains everything for learning  
✅ **Best practices** – TypeScript, React hooks, API routes  
✅ **Scalable** – Easy to add features later  
✅ **Documented** – 6+ docs explaining everything  
✅ **Production-ready** – Can be deployed to Vercel  
✅ **Academic value** – Shows understanding of web dev  

---

## **🚀 Next Steps**

1. **Follow CONNECT_SUPABASE_NOW.md** (3 steps)
2. **Test in v0 Preview** (submit a form)
3. **Check Supabase** (verify data saved)
4. **Access admin dashboard** (view submissions)
5. **Deploy to Vercel** (make it live)
6. **Add features** (authentication, payments, etc.)

---

## **✅ Checklist**

- [ ] Created Supabase project
- [ ] Added environment variables in v0
- [ ] Ran SQL script to create tables
- [ ] Tested therapy form submission
- [ ] Verified data in Supabase
- [ ] Tested contact form submission
- [ ] Accessed admin dashboard (`/admin`)
- [ ] Verified all forms save to database

---

## **📞 Quick Help**

**Stuck?** Check these files:
- `CONNECT_SUPABASE_NOW.md` ← Start here
- `QUICK_START.md` ← Use checklist
- `SUPABASE_SETUP.md` ← Detailed steps

**Error in console?** Messages start with `[v0]`:
- Look for messages starting with `[v0]`
- They explain what's wrong
- Usually just need to add env vars or run SQL

**API not working?**
- Check browser Network tab (F12 → Network)
- Look at API response
- Console shows detailed errors

---

## **🎉 You're Ready!**

Your **Sri Tulsi Yoga** application is complete and ready to connect to Supabase.

**Next Step:** Open `CONNECT_SUPABASE_NOW.md` and follow the 3 simple steps.

Good luck! 🚀

