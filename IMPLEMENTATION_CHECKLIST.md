# 🚀 Implementation Checklist - Supabase Integration

## Pre-Implementation Setup

- [ ] Have Supabase project created
- [ ] Have Project URL from Supabase Settings → API
- [ ] Have Anon Key from Supabase Settings → API
- [ ] Access to v0 Vars/Environment Variables section

---

## Phase 1: Database Setup (5 minutes)

### SQL Execution
- [ ] Go to Supabase Dashboard
- [ ] Open SQL Editor
- [ ] Create new query
- [ ] Copy from `/scripts/01-create-tables.sql`
- [ ] Paste into SQL editor
- [ ] Run query
- [ ] Wait for success messages

### Verify in Supabase
- [ ] therapy_requests table exists
- [ ] contact_messages table exists (with email, address columns)
- [ ] class_enrollments table exists (NEW)
- [ ] yoga_classes table exists
- [ ] progress_tracking table exists
- [ ] All indexes created
- [ ] Row Level Security enabled

---

## Phase 2: Environment Variables (2 minutes)

### Add to v0 Vars
- [ ] NEXT_PUBLIC_SUPABASE_URL = `https://your-project.supabase.co`
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY = `your_anon_key_here`

### Verify
- [ ] No typos in URLs
- [ ] Keys are not truncated
- [ ] Both variables visible in Vars section

---

## Phase 3: Code Review (5 minutes)

### New Components Created
- [ ] `/components/class-details-modal.tsx` exists
- [ ] Modal has enrollment form
- [ ] Modal shows syllabus, benefits, instructor info

### Updated Components
- [ ] `/components/sections/classes.tsx` imports modal
- [ ] `/components/sections/classes.tsx` has state for selected class
- [ ] `/components/sections/contact.tsx` has email field
- [ ] `/components/sections/contact.tsx` has address field

### New API Routes
- [ ] `/app/api/class-enrollment/route.ts` exists
- [ ] Validates name, email, phone, class_name
- [ ] Connects to Supabase

### Updated API Routes
- [ ] `/app/api/contact/route.ts` handles email, address
- [ ] Email validation added
- [ ] Both fields included in insert

---

## Phase 4: Testing (10 minutes)

### Test 1: Class Details Modal
```
1. [ ] App loads without errors
2. [ ] Navigate to "Our Programs" section
3. [ ] Scroll to see 4 class cards
4. [ ] Click "Learn More" on Hatha Yoga
5. [ ] Modal opens successfully
6. [ ] Modal shows:
   [ ] Class title and icon
   [ ] Full description
   [ ] Instructor name and bio
   [ ] Schedule and pricing
   [ ] Benefits list (6+ items)
   [ ] Syllabus list (numbered)
   [ ] Enrollment form
7. [ ] Close modal with X button
```

### Test 2: Class Enrollment Form
```
1. [ ] Open Hatha Yoga modal again
2. [ ] Fill form fields:
   [ ] Name: "John Doe"
   [ ] Email: "john@example.com"
   [ ] Phone: "+91 9876543210"
   [ ] Message: (optional - leave blank or add)
3. [ ] Click "Enroll for Hatha Yoga"
4. [ ] Loading animation appears
5. [ ] Success message shows
6. [ ] Modal closes automatically (2 seconds)
```

### Test 3: Supabase Class Enrollment Table
```
1. [ ] Open Supabase Dashboard
2. [ ] Go to class_enrollments table
3. [ ] Click on the table to view data
4. [ ] Verify your enrollment entry exists with:
   [ ] name: "John Doe"
   [ ] email: "john@example.com"
   [ ] phone: "+91 9876543210"
   [ ] class_name: "Hatha Yoga"
   [ ] status: "pending"
   [ ] created_at: timestamp
```

### Test 4: Contact Form with New Fields
```
1. [ ] Navigate to "Get In Touch" section
2. [ ] See contact form with fields:
   [ ] Name input
   [ ] Email input (NEW)
   [ ] Phone input
   [ ] Address input (NEW)
   [ ] Message textarea
3. [ ] Fill all required fields:
   [ ] Name: "Jane Smith"
   [ ] Email: "jane@example.com"
   [ ] Phone: "+91 9876543210"
   [ ] Address: "New Delhi, India" (optional but add for testing)
   [ ] Message: "I'm interested in prenatal yoga"
4. [ ] Click "Send Message"
5. [ ] Loading animation appears
6. [ ] Success message with checkmark shows
7. [ ] Form clears
```

### Test 5: Supabase Contact Messages Table
```
1. [ ] Go to Supabase → contact_messages table
2. [ ] Verify your entry with:
   [ ] name: "Jane Smith"
   [ ] email: "jane@example.com" (NEW field)
   [ ] phone: "+91 9876543210"
   [ ] address: "New Delhi, India" (NEW field)
   [ ] message: "I'm interested in prenatal yoga"
   [ ] status: "new"
   [ ] created_at: timestamp
```

### Test 6: Admin Dashboard
```
1. [ ] Navigate to /admin
2. [ ] Page loads with sidebar
3. [ ] View "Therapy Requests":
   [ ] Tab shows therapy request table
   [ ] Can see existing entries
4. [ ] View "Contact Messages":
   [ ] Shows contact entries
   [ ] See your test contact with email & address
5. [ ] View "Classes":
   [ ] Shows class management interface
   [ ] Lists 4 yoga classes
6. [ ] All data loads from Supabase
```

### Test 7: All Classes Modal
```
Test modal for each class:
- [ ] Prenatal Yoga - Modal opens, shows content
- [ ] Postnatal Yoga - Modal opens, shows content
- [ ] Therapy Yoga - Modal opens, shows content

For each:
- [ ] Unique syllabus content
- [ ] Different instructor info
- [ ] Different schedule/pricing
- [ ] Enrollment form works
```

---

## Phase 5: Data Verification (5 minutes)

### In Supabase Dashboard

#### therapy_requests Table
- [ ] Has rows from therapy assessments
- [ ] Contains all user data
- [ ] recommendation column has JSON data

#### contact_messages Table
- [ ] Has NEW columns: email, address
- [ ] Contains contact form submissions
- [ ] Email and address fields populated
- [ ] Status field present

#### class_enrollments Table (NEW)
- [ ] Table created successfully
- [ ] Contains enrollment entries
- [ ] All required columns present
- [ ] Data accessible

#### yoga_classes Table
- [ ] Has 4 pre-loaded classes
- [ ] Hatha Yoga, Prenatal Yoga, Postnatal Yoga, Therapy Yoga

---

## Phase 6: Performance Check

- [ ] Modal loads quickly (< 1 second)
- [ ] Forms submit without lag
- [ ] Admin dashboard loads data smoothly
- [ ] No console errors in browser

---

## Phase 7: Error Handling

- [ ] Submit empty form → validation error shows
- [ ] Invalid email → error message
- [ ] Invalid phone → error message
- [ ] Supabase down → graceful error message
- [ ] Missing env vars → meaningful error in console

---

## Success Criteria

All of the following must be true:

✅ Supabase tables created with all fields
✅ Environment variables configured
✅ Class details modal opens and displays content
✅ Class enrollment form submits to Supabase
✅ Contact form includes email and address fields
✅ Contact form data saves to Supabase with new fields
✅ Admin dashboard displays all submissions
✅ No console errors
✅ All validations working
✅ User experience is smooth

---

## Troubleshooting During Testing

### Issue: "Modal not opening"
- [ ] Check browser console for errors
- [ ] Verify classes section renders
- [ ] Check ClassDetailsModal component imports

### Issue: "Form shows 'Database configuration error'"
- [ ] Verify NEXT_PUBLIC_SUPABASE_URL is set
- [ ] Verify NEXT_PUBLIC_SUPABASE_ANON_KEY is set
- [ ] Check for typos in env vars
- [ ] Restart dev server

### Issue: "Data not appearing in Supabase"
- [ ] Check if SQL script fully executed
- [ ] Verify table names in SQL editor
- [ ] Check for RLS policy blocking inserts
- [ ] Verify API routes are called (check network tab)

### Issue: "Email field not appearing in contact form"
- [ ] Verify contact.tsx was updated
- [ ] Check if page refreshed after code changes
- [ ] Look for errors in console

### Issue: "class_enrollments table doesn't exist"
- [ ] Run SQL script again from `/scripts/01-create-tables.sql`
- [ ] Check if script execution completed successfully
- [ ] Verify in Supabase table list

---

## Post-Implementation

Once all tests pass:

- [ ] Deploy to production (if ready)
- [ ] Set up email notifications (optional)
- [ ] Monitor Supabase usage
- [ ] Create admin accounts for team
- [ ] Document business processes
- [ ] Train team on admin dashboard

---

## Documentation References

- 📖 **START_HERE.md** - Quick overview
- 📖 **QUICK_IMPLEMENTATION.md** - 3-step guide
- 📖 **SUPABASE_FEATURES_UPDATE.md** - Detailed features
- 📖 **CHANGES_SUMMARY.md** - What was changed
- 📖 **ARCHITECTURE.md** - System design
- 📖 **DATABASE_SETUP_SUMMARY.md** - API reference

---

## Final Approval

- [ ] All tests completed
- [ ] All checkboxes marked
- [ ] No blocking issues
- [ ] Ready for production
- [ ] Documentation complete

**Status:** ______ (READY / IN PROGRESS / NEEDS FIXES)

**Date:** _______________

**Completed By:** _______________

---

🎉 **Implementation Complete!**

Your Sri Tulsi Yoga platform is now fully integrated with Supabase!
