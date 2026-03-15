# 🏗️ Sri Tulsi Yoga – Architecture Overview

Complete system architecture and data flow diagram.

---

## **System Architecture**

```
┌─────────────────────────────────────────────────────────────────┐
│                    SRI TULSI YOGA APPLICATION                   │
│                    (Full-Stack Next.js App)                      │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────┐          ┌──────────────────────────┐
│   FRONTEND LAYER         │          │   BACKEND LAYER          │
│  (React Components)      │          │  (API Routes)            │
├──────────────────────────┤          ├──────────────────────────┤
│                          │          │                          │
│  Hero Section            │──────┐   │  POST /api/therapy       │
│  ├─ CTA Buttons          │      │   │  ├─ Validate input       │
│  └─ Image                │      │   │  ├─ Generate plan        │
│                          │      └──>│  ├─ Save to Supabase     │
│  Therapy Assessment      │          │  └─ Return recommendation│
│  ├─ Form (name, age...)  │          │                          │
│  ├─ Submit button        │──────┐   │  POST /api/contact       │
│  └─ Result card          │      │   │  ├─ Validate input       │
│                          │      └──>│  ├─ Save to Supabase     │
│  Classes Section         │          │  └─ Return success       │
│  ├─ Card grid            │          │                          │
│  └─ Class details        │          │  GET /api/classes        │
│                          │          │  ├─ Query Supabase       │
│  Contact Form            │──────┐   │  └─ Return classes       │
│  ├─ Name, phone, message │      │   │                          │
│  ├─ Map & WhatsApp       │      └──>│  Admin APIs              │
│  └─ Submit button        │          │  ├─ Get therapy requests │
│                          │          │  ├─ Get contact messages │
│  Admin Dashboard         │          │  └─ Manage classes       │
│  ├─ Overview             │          │                          │
│  ├─ Tables               │──────┐   │                          │
│  ├─ Sidebar nav          │      └──>│                          │
│  └─ Multiple pages       │          │                          │
│                          │          │                          │
└──────────────────────────┘          └──────────────────────────┘
           │                                     │
           │                                     │
           └──────────────┬──────────────────────┘
                          │
                          │ HTTP/JSON
                          │
            ┌─────────────▼──────────────┐
            │   SUPABASE (PostgreSQL)    │
            ├────────────────────────────┤
            │                            │
            │  Tables:                   │
            │  ├─ therapy_requests       │
            │  ├─ contact_messages       │
            │  ├─ yoga_classes           │
            │  └─ progress_tracking      │
            │                            │
            │  Features:                 │
            │  ├─ Row Level Security     │
            │  ├─ Real-time updates      │
            │  └─ Built-in auth ready    │
            │                            │
            └────────────────────────────┘
```

---

## **Data Flow Diagrams**

### **Therapy Assessment Flow**

```
User fills form
├─ Name: John
├─ Age: 30
├─ Gender: Male
├─ Condition: Back Pain
└─ Level: Beginner
        │
        ▼
POST /api/therapy
        │
        ├─ Validate all fields
        │  └─ Check: Not empty, valid condition, valid level
        │
        ├─ Generate recommendation
        │  ├─ IF Back Pain + Beginner → Show beginner-friendly poses
        │  ├─ Include duration (30-45 min)
        │  ├─ Include precautions
        │  └─ Include modifications
        │
        ├─ Create Supabase client
        │  └─ Connect using env variables
        │
        ├─ Insert into therapy_requests table
        │  └─ Save: name, age, gender, condition, level, recommendation
        │
        └─ Return response
           ├─ success: true
           ├─ plan: { ... }
           └─ id: "uuid-of-record"
                │
                ▼
         Frontend receives response
                │
                ├─ Show green success card
                ├─ Display recommendation
                └─ Log to console: "Therapy request saved with ID: ..."
```

### **Contact Form Flow**

```
User fills contact form
├─ Name: John
├─ Phone: 9876543210
└─ Message: I want to join
       │
       ▼
POST /api/contact
       │
       ├─ Validate input
       │  └─ Check: Name, phone (10+ chars), message not empty
       │
       ├─ Create Supabase client
       │  └─ Connect using env variables
       │
       ├─ Insert into contact_messages table
       │  └─ Save: name, phone, message, status='new'
       │
       └─ Return response
          ├─ success: true
          └─ message: "Thank you for reaching out!"
               │
               ▼
        Frontend receives response
               │
               ├─ Show success toast
               ├─ Clear form
               └─ Admin dashboard auto-updates
```

### **Admin Fetch Flow**

```
Admin opens /admin page
       │
       ├─ Page loads
       │  └─ Layout renders sidebar
       │
       ├─ Admin clicks "Therapy Requests"
       │  └─ Navigates to /admin/therapy-requests
       │
       ├─ Component mounts
       │  └─ useEffect triggers
       │     │
       │     ▼
       │  GET /api/therapy-requests
       │     │
       │     └─ Query Supabase
       │        └─ SELECT * FROM therapy_requests
       │           ORDER BY created_at DESC
       │           LIMIT 50
       │
       └─ Response received
          ├─ Display table with all submissions
          ├─ Show: name, age, gender, condition, level
          ├─ Show: created_at timestamp
          └─ Admin can view full recommendations
```

---

## **Component Hierarchy**

```
RootLayout
├─ metadata, fonts, globals
└─ Page
   ├─ Navbar
   │  └─ Navigation links (smooth scroll)
   │
   ├─ HeroSection
   │  ├─ Heading & subtext
   │  ├─ CTA buttons
   │  └─ Hero image
   │
   ├─ TherapyAssessment
   │  ├─ Form (text, number, select inputs)
   │  ├─ Submit handler (calls /api/therapy)
   │  └─ Result card (displays recommendation)
   │
   ├─ ClassesSection
   │  └─ Class cards grid (4 cards)
   │
   ├─ ProgressTracker
   │  ├─ Sliders for inputs
   │  └─ Summary card (calculated scores)
   │
   ├─ GallerySection
   │  ├─ Image grid (6 images)
   │  └─ Lightbox modal on click
   │
   ├─ ContactSection
   │  ├─ Contact form (name, phone, message)
   │  ├─ Submit handler (calls /api/contact)
   │  ├─ Google Map embed
   │  └─ WhatsApp button
   │
   └─ Footer
      ├─ Social links
      ├─ Address
      └─ Copyright

AdminLayout
├─ Sidebar (navigation)
│  ├─ Home link
│  ├─ Therapy Requests link
│  ├─ Contact Messages link
│  └─ Classes link
│
├─ AdminPage (overview)
│  ├─ Stats cards
│  └─ Recent submissions
│
├─ TherapyRequestsPage
│  └─ Data table (fetched from API)
│
├─ ContactMessagesPage
│  └─ Data table (fetched from API)
│
└─ ClassesPage
   └─ Class management table
```

---

## **Database Schema**

```
SUPABASE
│
├─ therapy_requests
│  ├─ id (UUID, primary key)
│  ├─ name (VARCHAR)
│  ├─ age (INTEGER)
│  ├─ gender (VARCHAR)
│  ├─ health_condition (VARCHAR)
│  ├─ experience_level (VARCHAR)
│  ├─ recommendation (JSONB) ← Stores entire plan
│  ├─ created_at (TIMESTAMP)
│  └─ updated_at (TIMESTAMP)
│
├─ contact_messages
│  ├─ id (UUID, primary key)
│  ├─ name (VARCHAR)
│  ├─ phone (VARCHAR)
│  ├─ message (TEXT)
│  ├─ status (VARCHAR) ← 'new', 'responded', 'archived'
│  ├─ created_at (TIMESTAMP)
│  └─ updated_at (TIMESTAMP)
│
├─ yoga_classes
│  ├─ id (UUID, primary key)
│  ├─ name (VARCHAR)
│  ├─ description (TEXT)
│  ├─ schedule (VARCHAR)
│  ├─ capacity (INTEGER)
│  ├─ current_enrollment (INTEGER)
│  ├─ instructor (VARCHAR)
│  ├─ created_at (TIMESTAMP)
│  └─ updated_at (TIMESTAMP)
│
└─ progress_tracking
   ├─ id (UUID, primary key)
   ├─ user_email (VARCHAR)
   ├─ weight (DECIMAL)
   ├─ stress_level (INTEGER) ← 1-10
   ├─ flexibility_score (INTEGER) ← 1-10
   ├─ recorded_at (TIMESTAMP)
   └─ created_at (TIMESTAMP)
```

---

## **API Route Structure**

```
/app/api/
│
├─ therapy/route.ts
│  ├─ POST handler
│  ├─ Input validation
│  ├─ Recommendation generation
│  ├─ Supabase insert
│  └─ JSON response
│
├─ contact/route.ts
│  ├─ POST handler
│  ├─ Input validation
│  ├─ Supabase insert
│  └─ JSON response
│
├─ classes/route.ts
│  ├─ GET handler
│  ├─ Query Supabase
│  └─ Return classes list
│
├─ therapy-requests/route.ts
│  ├─ GET handler
│  ├─ Pagination support
│  ├─ Query Supabase
│  └─ Return requests list
│
└─ contact-messages/route.ts
   ├─ GET handler
   ├─ Pagination & filtering
   ├─ Query Supabase
   └─ Return messages list
```

---

## **Type System**

```
TypeScript Types (lib/supabase.ts)
│
├─ TherapyRequest
│  ├─ id: string
│  ├─ name: string
│  ├─ age: number
│  ├─ gender: string
│  ├─ health_condition: string
│  ├─ experience_level: string
│  ├─ recommendation: Record<string, any>
│  ├─ created_at: string
│  └─ updated_at: string
│
├─ ContactMessage
│  ├─ id: string
│  ├─ name: string
│  ├─ phone: string
│  ├─ message: string
│  ├─ status: string
│  ├─ created_at: string
│  └─ updated_at: string
│
├─ YogaClass
│  ├─ id: string
│  ├─ name: string
│  ├─ description: string
│  ├─ schedule: string
│  ├─ capacity: number
│  ├─ current_enrollment: number
│  ├─ instructor: string
│  ├─ created_at: string
│  └─ updated_at: string
│
└─ ProgressTracking
   ├─ id: string
   ├─ user_email: string
   ├─ weight: number
   ├─ stress_level: number
   ├─ flexibility_score: number
   ├─ recorded_at: string
   └─ created_at: string
```

---

## **Business Logic Layer**

```
lib/therapy-data.ts
│
├─ getTherapyPlan(condition, level)
│  │
│  ├─ IF condition === 'back_pain'
│  │  └─ IF level === 'beginner' → Return beginner poses
│  │  └─ IF level === 'intermediate' → Return intermediate poses
│  │  └─ IF level === 'advanced' → Return advanced poses
│  │
│  ├─ IF condition === 'pcos'
│  │  └─ Return hormone-balancing poses
│  │
│  ├─ IF condition === 'stress'
│  │  └─ Return breathing exercises + meditation
│  │
│  ├─ IF condition === 'anxiety'
│  │  └─ Return calming sequences
│  │
│  ├─ IF condition === 'obesity'
│  │  └─ Return strengthening + flexibility
│  │
│  └─ IF condition === 'pregnancy'
│     └─ Return prenatal-safe poses
│
└─ Returns: TherapyPlan object
   ├─ title: string
   ├─ description: string
   ├─ duration: string (minutes)
   ├─ poses: Pose[] (with details)
   ├─ benefits: string[]
   ├─ precautions: string[]
   └─ modifications: string[]
```

---

## **Deployment Architecture**

```
Your Code
    │
    ▼
GitHub (Optional)
    │
    ▼
Vercel Deployment
    │
    ├─ Frontend (Next.js App)
    ├─ API Routes (Backend)
    └─ Static Assets
         │
         ▼
    Vercel CDN
         │
         ▼
    Users get fast delivery
         │
         ├─ Connected to...
         │
         ▼
    Supabase Database (Cloud)
         │
         ├─ PostgreSQL
         ├─ Authentication (optional)
         ├─ Real-time (optional)
         └─ Backups
```

---

## **Security Flow**

```
User Input
    │
    ▼
Frontend Validation
    ├─ Check required fields
    └─ Display error if invalid
         │
         ▼
API Route Receives Request
    │
    ├─ Server-side validation (not trusted)
    │  ├─ Check required fields again
    │  ├─ Sanitize input
    │  └─ Validate data types
    │
    ├─ IF invalid
    │  └─ Return error response
    │
    ├─ IF valid
    │  │
    │  ▼
    │ Create Supabase Client
    │  ├─ Use environment variables
    │  └─ Use anon key (safe for client operations)
    │
    ├─ INSERT into database
    │  │
    │  ▼
    │ Row Level Security (RLS) policies
    │  ├─ Database verifies permissions
    │  └─ Only allowed operations proceed
    │
    └─ Return success response
```

---

## **Error Handling Flow**

```
Error Occurs
    │
    ├─ IF validation error
    │  └─ Return 400 with message
    │
    ├─ IF Supabase config error
    │  └─ Return 500 with "Database configuration error"
    │
    ├─ IF database error
    │  ├─ Log error to console
    │  └─ Return 500 with generic message
    │
    └─ IF network error
       └─ Frontend catches error
          └─ Shows user-friendly message
```

---

## **Key Technologies**

```
Frontend
├─ Next.js 14+ (React)
├─ TypeScript
├─ Tailwind CSS
├─ Lucide Icons
└─ Shadcn/UI Components

Backend
├─ Next.js API Routes
└─ Node.js Runtime

Database
├─ Supabase (PostgreSQL)
├─ JSONB for complex data
└─ Real-time support

Utilities
├─ @supabase/supabase-js (SDK)
└─ Next.js Image optimization
```

---

## **Environment Setup**

```
.env.local
├─ NEXT_PUBLIC_SUPABASE_URL
│  └─ Public variable (safe to expose)
│
├─ NEXT_PUBLIC_SUPABASE_ANON_KEY
│  └─ Public key (safe for client-side)
│
└─ Optional:
   └─ SUPABASE_SERVICE_ROLE_KEY
      └─ Secret key (for server-side only)
         └─ Never expose to client
```

---

This architecture is **scalable, maintainable, and ready for production**!

