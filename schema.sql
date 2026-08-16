-- Smart Job Portal — Database Schema
-- Run: psql "$DATABASE_URL" -f schema.sql

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'candidate',
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS candidate_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  phone VARCHAR(50),
  location VARCHAR(255),
  education VARCHAR(255),
  experience VARCHAR(255),
  skills TEXT[] DEFAULT '{}',
  resume_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS companies (
  id SERIAL PRIMARY KEY,
  recruiter_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  website VARCHAR(255),
  description TEXT,
  location VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  salary INTEGER,
  description TEXT,
  recruiter_id INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  job_id INTEGER NOT NULL,
  user_id INTEGER,
  candidate_name VARCHAR(255) NOT NULL,
  resume TEXT,
  title VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'Applied',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT applications_job_user_unique UNIQUE (job_id, user_id)
);

-- Seed sample jobs (if the table is empty)
INSERT INTO jobs (title, company, location, salary, description)
SELECT * FROM (VALUES
  ('Frontend Developer', 'Acme Labs', 'Remote', 12, 'Build modern user interfaces with React and Next.js.'),
  ('Backend Engineer', 'Northwind', 'New York', 15, 'Develop scalable APIs and database services.'),
  ('Product Designer', 'Pixelworks', 'Bengaluru', 10, 'Design delightful experiences for web and mobile.'),
  ('Data Scientist', 'Datamind', 'San Francisco', 22, 'Turn data into decisions with ML models and analytics.'),
  ('DevOps Engineer', 'Cloudsphere', 'Remote', 18, 'Own CI/CD pipelines, infrastructure, and reliability.'),
  ('HR Manager', 'GrowthCorp', 'Mumbai', 9, 'Own hiring, onboarding, and people operations.')
) AS seed(title, company, location, salary, description)
WHERE NOT EXISTS (SELECT 1 FROM jobs);
