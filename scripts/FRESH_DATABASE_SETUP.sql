-- ==========================================
-- SRI TULSI YOGA - SUPABASE DATABASE SETUP
-- ==========================================
-- 
-- Copy and run this entire script in Supabase SQL Editor
-- Project: Sri Tulsi Yoga - Personalized Wellness & Therapy Platform
-- 
-- This script creates all necessary tables and indexes
-- Ready for production use
-- ==========================================

-- ==========================================
-- 1. THERAPY REQUESTS TABLE
-- ==========================================
-- Stores user therapy assessment submissions
-- Fields: User details + AI recommendation
-- Purpose: Track all therapy assessments and personalized plans

CREATE TABLE therapy_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User Information
  name VARCHAR(255) NOT NULL,
  age INTEGER NOT NULL,
  gender VARCHAR(50) NOT NULL,
  
  -- Health Assessment
  health_condition VARCHAR(100) NOT NULL, 
  -- Options: back_pain, pcos, stress, anxiety, obesity, pregnancy
  
  experience_level VARCHAR(50) NOT NULL,
  -- Options: beginner, intermediate, advanced
  
  -- AI-Generated Recommendation (stored as JSON object)
  recommendation JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for faster queries
CREATE INDEX idx_therapy_requests_created_at ON therapy_requests(created_at DESC);
CREATE INDEX idx_therapy_requests_health_condition ON therapy_requests(health_condition);

-- ==========================================
-- 2. CONTACT MESSAGES TABLE
-- ==========================================
-- Stores contact form submissions
-- Fields: Name, Email, Phone, Address, Message
-- Purpose: Admin receives and responds to user inquiries

CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Contact Information
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(500), -- Optional field
  
  -- Message
  message TEXT NOT NULL,
  
  -- Admin Status Tracking
  status VARCHAR(50) DEFAULT 'new',
  -- Options: new, responded, archived
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for efficient filtering
CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at DESC);

-- ==========================================
-- 3. YOGA CLASSES TABLE
-- ==========================================
-- Stores yoga class information
-- Pre-populated with 4 default classes
-- Purpose: Manage available classes and enrollment capacity

CREATE TABLE yoga_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Class Information
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  
  -- Schedule & Capacity
  schedule VARCHAR(255), -- e.g., "Mon, Wed, Fri at 7:00 AM"
  pricing VARCHAR(100), -- e.g., "₹299/month"
  
  -- Instructor
  instructor VARCHAR(255),
  instructor_bio TEXT,
  
  -- Capacity Management
  capacity INTEGER DEFAULT 20,
  current_enrollment INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pre-insert default yoga classes
INSERT INTO yoga_classes 
(name, description, schedule, pricing, instructor, instructor_bio, capacity) 
VALUES
(
  'Hatha Yoga',
  'Traditional yoga practice focusing on physical postures and breathing techniques. Perfect for building a strong foundation.',
  'Monday, Wednesday, Friday at 7:00 AM & 6:00 PM',
  '₹299/month or ₹4,999/year',
  'Priya Sharma',
  'Certified yoga instructor with 12+ years of experience in traditional Hatha practices.',
  20
),
(
  'Prenatal Yoga',
  'Safe, gentle yoga designed specifically for expecting mothers. Strengthens the body and calms the mind during pregnancy.',
  'Tuesday, Thursday at 10:00 AM & Saturday at 9:00 AM',
  '₹399/month or ₹5,999/year',
  'Dr. Meera Verma',
  'Certified prenatal yoga specialist and registered nurse with expertise in maternal health.',
  15
),
(
  'Postnatal Yoga',
  'Recovery-focused practice for new mothers. Rebuilds core strength, improves posture, and supports emotional healing.',
  'Monday, Wednesday, Friday at 10:00 AM & 4:00 PM',
  '₹349/month or ₹5,499/year',
  'Anjali Desai',
  'Postnatal recovery specialist with 8+ years experience helping new mothers heal and regain strength.',
  15
),
(
  'Therapy Yoga',
  'Condition-specific therapeutic yoga. Personalized practices for back pain, PCOS, stress, anxiety, and more.',
  'Daily sessions available - Choose your preferred time',
  '₹499/month or ₹7,999/year',
  'Dr. Rajesh Kumar',
  'Clinical yoga therapist and Ayurvedic doctor with 15+ years of therapeutic yoga specialization.',
  10
)
ON CONFLICT (name) DO NOTHING;

-- Add indexes
CREATE INDEX idx_yoga_classes_name ON yoga_classes(name);
CREATE INDEX idx_yoga_classes_created_at ON yoga_classes(created_at DESC);

-- ==========================================
-- 4. CLASS ENROLLMENTS TABLE
-- ==========================================
-- Stores class enrollment submissions
-- Fields: Student info + class name + special requests
-- Purpose: Track all student enrollments for each class

CREATE TABLE class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Student Information
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  
  -- Class Information
  class_name VARCHAR(255) NOT NULL,
  
  -- Special Requests / Message
  message TEXT,
  
  -- Admin Status Tracking
  status VARCHAR(50) DEFAULT 'pending',
  -- Options: pending, confirmed, completed, cancelled
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for efficient filtering
CREATE INDEX idx_class_enrollments_class_name ON class_enrollments(class_name);
CREATE INDEX idx_class_enrollments_email ON class_enrollments(email);
CREATE INDEX idx_class_enrollments_status ON class_enrollments(status);
CREATE INDEX idx_class_enrollments_created_at ON class_enrollments(created_at DESC);

-- ==========================================
-- 5. PROGRESS TRACKING TABLE
-- ==========================================
-- Stores user wellness progress data
-- Fields: Weight, Stress Level, Flexibility Score
-- Purpose: Track user progress over time (optional feature)

CREATE TABLE progress_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- User Reference
  user_email VARCHAR(255) NOT NULL,
  
  -- Progress Metrics
  weight DECIMAL(5, 2),
  stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
  flexibility_score INTEGER CHECK (flexibility_score >= 1 AND flexibility_score <= 10),
  
  -- Notes
  notes TEXT,
  
  -- Timestamps
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for user tracking
CREATE INDEX idx_progress_tracking_user_email ON progress_tracking(user_email);
CREATE INDEX idx_progress_tracking_recorded_at ON progress_tracking(recorded_at DESC);

-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================
-- Enable RLS for all tables (optional, but recommended)

ALTER TABLE therapy_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE yoga_classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_tracking ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- PUBLIC READ/INSERT POLICIES
-- ==========================================
-- Allow public to read yoga classes
CREATE POLICY "Public can read yoga classes"
  ON yoga_classes FOR SELECT
  USING (true);

-- Allow public to insert therapy requests
CREATE POLICY "Anyone can insert therapy requests"
  ON therapy_requests FOR INSERT
  WITH CHECK (true);

-- Allow public to insert contact messages
CREATE POLICY "Anyone can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- Allow public to insert class enrollments
CREATE POLICY "Anyone can insert class enrollments"
  ON class_enrollments FOR INSERT
  WITH CHECK (true);

-- Allow public to insert progress tracking
CREATE POLICY "Anyone can insert progress tracking"
  ON progress_tracking FOR INSERT
  WITH CHECK (true);

-- ==========================================
-- SETUP COMPLETE
-- ==========================================
--
-- All tables created successfully!
-- 
-- Tables:
-- 1. therapy_requests - Therapy assessments
-- 2. contact_messages - Contact form submissions
-- 3. yoga_classes - Yoga classes (pre-populated with 4 classes)
-- 4. class_enrollments - Class enrollments
-- 5. progress_tracking - Wellness progress tracking
--
-- Now copy your Supabase credentials to v0 environment variables:
-- - NEXT_PUBLIC_SUPABASE_URL
-- - NEXT_PUBLIC_SUPABASE_ANON_KEY
--
-- ==========================================
