# Sri Tulsi Yoga - Form Data Flow Diagram

## How Data Flows from Frontend to Supabase

### 1. THERAPY ASSESSMENT FORM FLOW

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    USER SUBMITS THERAPY FORM                            │
│                                                                         │
│  Components:                                                            │
│  - Name field          ──────┐                                         │
│  - Age field           ──────┤                                         │
│  - Gender dropdown     ──────┤                                         │
│  - Health Condition    ──────┼──> FormData Object                      │
│  - Experience Level    ──────┤                                         │
│                              │                                         │
│                              ↓                                         │
│                    [Client-Side Validation]                           │
│                    All fields required? ✓                             │
│                                                                         │
│                              ↓                                         │
│              POST /api/therapy with FormData                          │
│                                                                         │
│         [Backend: app/api/therapy/route.ts]                           │
│                         │                                             │
│         ┌───────────────┴───────────────┐                             │
│         │                               │                             │
│         ▼                               ▼                             │
│    Server Validation            Generate Recommendation               │
│    - Check all fields           - Rule-based engine                   │
│    - Validate formats           - Based on condition + level          │
│                                                                         │
│         └───────────────┬───────────────┘                             │
│                         │                                             │
│                         ▼                                             │
│         Initialize Supabase Client                                    │
│         - URL from env var                                            │
│         - API key from env var                                        │
│                                                                         │
│                         ▼                                             │
│         INSERT INTO therapy_requests TABLE                            │
│         {                                                              │
│           id: auto-generated UUID,                                    │
│           name: "User Name",                                          │
│           age: 30,                                                    │
│           gender: "Female",                                           │
│           health_condition: "back_pain",                              │
│           experience_level: "beginner",                               │
│           recommendation: { /* AI recommendation */ },                │
│           created_at: NOW(),                                          │
│           updated_at: NOW()                                           │
│         }                                                              │
│                                                                         │
│                         ▼                                             │
│         ✓ Row inserted into Supabase                                  │
│         ✓ Return success response to client                           │
│                                                                         │
│                         ▼                                             │
│         [Client receives success]                                     │
│         - Show success message                                        │
│         - Display recommendation card                                 │
│         - Option to submit another                                    │
│                                                                         │
│                         ▼                                             │
│         Admin can view in:                                            │
│         - Supabase Table Editor → therapy_requests                    │
│         - App Admin Dashboard → /admin/therapy-requests               │
└─────────────────────────────────────────────────────────────────────────┘
```

**Timing**: ~1-2 seconds (real-time save)
**Visible In Supabase**: Immediately refresh therapy_requests table
**Admin Can See**: Dashboard shows new submissions live


---

### 2. CLASS ENROLLMENT FORM FLOW

```
┌─────────────────────────────────────────────────────────────────────────┐
│                  USER CLICKS "LEARN MORE" ON CLASS                      │
│                                                                         │
│  Actions:                                                              │
│  - Modal opens showing full class details                             │
│  - Syllabus displayed (6-8 modules)                                   │
│  - Benefits listed                                                    │
│  - Instructor bio shown                                               │
│  - Schedule & pricing visible                                        │
│  - Enrollment form appears                                           │
│                                                                         │
│                              ↓                                         │
│           USER FILLS ENROLLMENT FORM                                  │
│           - Name field                                               │
│           - Email field                                              │
│           - Phone field                                              │
│           - Special requests (optional)                              │
│                                                                         │
│                              ↓                                         │
│           USER CLICKS "ENROLL NOW"                                    │
│                                                                         │
│                              ↓                                         │
│           Client-Side Validation                                     │
│           - Name required? ✓                                         │
│           - Email valid? ✓                                           │
│           - Phone format? ✓                                          │
│                                                                         │
│                              ↓                                         │
│           POST /api/class-enrollment                                 │
│           Payload:                                                   │
│           {                                                          │
│             name: "Student Name",                                    │
│             email: "student@email.com",                              │
│             phone: "+91 98765 43210",                                │
│             class_name: "Hatha Yoga",                                │
│             message: "I'm a beginner..."                             │
│           }                                                          │
│                                                                         │
│           [Backend: app/api/class-enrollment/route.ts]               │
│                         │                                            │
│                         ▼                                            │
│           Server Validation                                         │
│           - Check required fields                                    │
│           - Validate email format                                    │
│           - Check phone length                                       │
│                                                                         │
│                         ▼                                            │
│           Initialize Supabase Client                                 │
│                                                                         │
│                         ▼                                            │
│           INSERT INTO class_enrollments TABLE                        │
│           {                                                          │
│             id: UUID,                                               │
│             name: "Student Name",                                    │
│             email: "student@email.com",                              │
│             phone: "+91 98765 43210",                                │
│             class_name: "Hatha Yoga",                                │
│             message: "I'm a beginner...",                            │
│             status: "pending",  ← Admin reviews                      │
│             created_at: NOW(),                                       │
│             updated_at: NOW()                                        │
│           }                                                          │
│                                                                         │
│                         ▼                                            │
│           ✓ Enrollment saved to Supabase                             │
│           ✓ Return success to client                                 │
│                                                                         │
│                         ▼                                            │
│           Modal closes                                              │
│           Success message shown                                     │
│           "Thank you for enrolling!"                                │
│                                                                         │
│                         ▼                                            │
│           [Admin can see enrollment]                                 │
│           - Supabase: class_enrollments table                        │
│           - Admin Dashboard: /admin/classes                          │
│           - Can mark as: confirmed, completed, cancelled            │
└─────────────────────────────────────────────────────────────────────────┘
```

**Timing**: ~1-2 seconds
**Visible In Supabase**: Immediately in class_enrollments table
**Admin Features**: Can change status, filter by class, export data


---

### 3. CONTACT FORM FLOW

```
┌─────────────────────────────────────────────────────────────────────────┐
│                 USER SCROLLS TO "CONTACT US" SECTION                    │
│                                                                         │
│  Form fields displayed:                                               │
│  - Name field                                                        │
│  - Email field (NEW)                                                │
│  - Phone field                                                      │
│  - Address field (NEW - optional)                                   │
│  - Message field (textarea)                                         │
│                                                                         │
│                              ↓                                         │
│           USER FILLS OUT CONTACT FORM                                 │
│           Examples:                                                  │
│           Name: "Raj Kumar"                                          │
│           Email: "raj@example.com"                                   │
│           Phone: "+91 98765 43210"                                   │
│           Address: "Mumbai, Maharashtra"                             │
│           Message: "I want to join prenatal yoga"                    │
│                                                                         │
│                              ↓                                         │
│           USER CLICKS "SEND MESSAGE"                                  │
│                                                                         │
│                              ↓                                         │
│           Client Validation                                         │
│           - Name: required ✓                                        │
│           - Email: required, must contain @ ✓                       │
│           - Phone: required, min 10 chars ✓                         │
│           - Address: optional (can be empty)                        │
│           - Message: required ✓                                     │
│                                                                         │
│                              ↓                                         │
│           POST /api/contact                                          │
│           Payload:                                                  │
│           {                                                         │
│             name: "Raj Kumar",                                       │
│             email: "raj@example.com",                                │
│             phone: "+91 98765 43210",                                │
│             address: "Mumbai, Maharashtra",                          │
│             message: "I want to join prenatal yoga"                  │
│           }                                                         │
│                                                                         │
│           [Backend: app/api/contact/route.ts]                        │
│                         │                                           │
│                         ▼                                           │
│           Server Validation                                        │
│           - Check required fields                                   │
│           - Validate email format                                   │
│           - Check phone length                                      │
│                                                                         │
│                         ▼                                           │
│           Initialize Supabase Client                                │
│                                                                         │
│                         ▼                                           │
│           INSERT INTO contact_messages TABLE                        │
│           {                                                         │
│             id: UUID,                                              │
│             name: "Raj Kumar",                                       │
│             email: "raj@example.com",                                │
│             phone: "+91 98765 43210",                                │
│             address: "Mumbai, Maharashtra",  ← NEW                  │
│             message: "I want to join prenatal yoga",                │
│             status: "new",  ← Admin reviews                         │
│             created_at: NOW(),                                      │
│             updated_at: NOW()                                       │
│           }                                                         │
│                                                                         │
│                         ▼                                           │
│           ✓ Message saved to Supabase                               │
│           ✓ Return success response                                 │
│                                                                         │
│                         ▼                                           │
│           [Client receives success]                                 │
│           - Success animation plays                                 │
│           - "Thank you! We'll contact you soon"                     │
│           - Option to send another message                         │
│                                                                         │
│                         ▼                                           │
│           [Admin can respond]                                       │
│           - View in: Supabase contact_messages table               │
│           - Admin Dashboard: /admin/contacts                        │
│           - Can reply via Email field                               │
│           - Can mark as: new, responded, archived                  │
└─────────────────────────────────────────────────────────────────────────┘
```

**Timing**: ~1-2 seconds
**Visible In Supabase**: Immediately in contact_messages table
**Admin Can**: See all messages, mark responded, export for follow-up


---

## DATA PERSISTENCE GUARANTEE

### What Happens After Form Submission:

```
┌─ Form Submitted ─┐
│                   │
│   ↓              │
│ Server processes │
│   ↓              │
│ Data inserted    │
│   ↓              │
├─ Supabase ────────┤
│ (PostgreSQL DB)  │
│   ├─ data.table  │
│   ├─ indexed     │
│   ├─ backed up   │
│   └─ replicated  │
│                   │
│ Persistent ✓     │
│ Searchable ✓     │
│ Exportable ✓     │
│ Recoverable ✓    │
└───────────────────┘
```

### You Can Access Data Via:

1. **Supabase Table Editor** (easiest)
   - Login to Supabase
   - Click table name
   - See all records with live updates

2. **Supabase API** (programmatic)
   - Query via Supabase client
   - Export to CSV/JSON
   - Run custom SQL queries

3. **Admin Dashboard** (/admin)
   - View tables in app
   - Filter and sort
   - Mark status changes

4. **Backups** (automatic)
   - Supabase automatically backs up daily
   - Can restore previous versions


---

## ERROR HANDLING

If form submission fails:

```
Client Side Error:
  ├─ Validation error
  │   └─ Shows error message immediately
  │
  ├─ Network error
  │   └─ "Check your internet connection"
  │
  └─ Server error
      └─ Shows "Please try again later"

Server Side Error:
  ├─ Missing credentials
  │   └─ Check environment variables in v0 Settings
  │
  ├─ Database connection failed
  │   └─ Check Supabase project is running
  │
  └─ RLS policy blocked
      └─ Check SQL script included policies
```

---

## TESTING THE COMPLETE FLOW

### Full Integration Test (15 minutes):

```
1. Clear data (optional)
   - Delete all rows from tables

2. Test Therapy Form
   - Submit therapy assessment
   - Check Supabase: therapy_requests table
   - Verify all fields saved ✓

3. Test Class Enrollment
   - Click "Learn More" on a class
   - Fill enrollment form
   - Check Supabase: class_enrollments table
   - Verify all fields saved ✓

4. Test Contact Form
   - Submit contact form
   - Check Supabase: contact_messages table
   - Verify all fields saved including email & address ✓

5. Test Admin Dashboard
   - Visit /admin
   - See all submissions
   - Verify tables match Supabase ✓

Result: All data flows working perfectly! ✓
```

---

## CONCLUSION

Every form submission:
- ✓ Validates on client
- ✓ Validates on server
- ✓ Saves to Supabase PostgreSQL
- ✓ Persists permanently
- ✓ Is accessible via admin dashboard
- ✓ Can be exported anytime

Your data is safe, searchable, and always available!
