-- Sri Tulsi Yoga - Database Schema
-- Run this SQL in Supabase SQL Editor to create the required tables

-- 1. Therapy Requests Table
-- Stores user therapy assessment submissions
CREATE TABLE IF NOT EXISTS therapy_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  age INTEGER NOT NULL,
  gender VARCHAR(50) NOT NULL,
  health_condition VARCHAR(100) NOT NULL,
  experience_level VARCHAR(50) NOT NULL,
  
  -- AI-generated recommendation (stored as JSON)
  recommendation JSONB,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_therapy_requests_created_at ON therapy_requests(created_at DESC);

-- 2. Contact Messages Table
-- Stores contact form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address VARCHAR(500),
  message TEXT NOT NULL,
  
  -- Status for admin tracking
  status VARCHAR(50) DEFAULT 'new', -- new, responded, archived
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at DESC);

-- 3. Yoga Classes Table
-- Stores yoga class information
CREATE TABLE IF NOT EXISTS yoga_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Class details
  schedule VARCHAR(100), -- e.g., "Mon, Wed, Fri at 10 AM"
  capacity INTEGER DEFAULT 20,
  current_enrollment INTEGER DEFAULT 0,
  instructor VARCHAR(255),
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pre-insert default yoga classes
INSERT INTO yoga_classes (name, description, schedule, capacity, instructor) VALUES
('Hatha Yoga', 'Traditional yoga focusing on strength and flexibility', 'Mon, Wed, Fri at 10 AM', 20, 'Priya Singh'),
('Prenatal Yoga', 'Safe gentle yoga designed for pregnant women', 'Tue, Thu at 2 PM', 15, 'Kavya Sharma'),
('Postnatal Yoga', 'Recovery and strengthening after pregnancy', 'Mon, Wed at 4 PM', 15, 'Deepa Verma'),
('Therapy Yoga', 'Therapeutic yoga for specific health conditions', 'Daily at 9 AM', 10, 'Rajesh Kumar')
ON CONFLICT DO NOTHING;

-- 4. Class Enrollments Table
-- Stores class enrollment submissions from users
CREATE TABLE IF NOT EXISTS class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  class_name VARCHAR(255) NOT NULL,
  message TEXT,
  
  -- Status for admin tracking
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, completed, cancelled
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_class_enrollments_class_name ON class_enrollments(class_name);
CREATE INDEX idx_class_enrollments_email ON class_enrollments(email);
CREATE INDEX idx_class_enrollments_status ON class_enrollments(status);
CREATE INDEX idx_class_enrollments_created_at ON class_enrollments(created_at DESC);

-- 5. Progress Tracker Table
-- Optional: Store user wellness progress
CREATE TABLE IF NOT EXISTS progress_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email VARCHAR(255) NOT NULL,
  weight DECIMAL(5, 2),
  stress_level INTEGER CHECK (stress_level >= 1 AND stress_level <= 10),
  flexibility_score INTEGER CHECK (flexibility_score >= 1 AND flexibility_score <= 10),
  
  -- Metadata
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for user tracking
CREATE INDEX idx_progress_tracking_user_email ON progress_tracking(user_email);
CREATE INDEX idx_progress_tracking_recorded_at ON progress_tracking(recorded_at DESC);

-- Enable Row Level Security (Optional - for future authentication)
ALTER TABLE therapy_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE yoga_classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_tracking ENABLE ROW LEVEL SECURITY;

-- Create public read policies (optional)
CREATE POLICY "Public can read yoga classes"
  ON yoga_classes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert therapy requests"
  ON therapy_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can insert class enrollments"
  ON class_enrollments FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can insert progress tracking"
  ON progress_tracking FOR INSERT
  WITH CHECK (true);
