import { Pool } from "pg";
import dotenv from "dotenv";
import { createPasswordHash } from "@/lib/auth";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initializeSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'candidate',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await query(`
    ALTER TABLE users
      ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'candidate'
  `);
  await query(`
    ALTER TABLE users
      ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'active'
  `);

  await query(`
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
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS companies (
      id SERIAL PRIMARY KEY,
      recruiter_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(255) NOT NULL,
      industry VARCHAR(100),
      website VARCHAR(255),
      description TEXT,
      location VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      company VARCHAR(255) NOT NULL,
      location VARCHAR(255),
      salary INTEGER,
      description TEXT,
      recruiter_id INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      job_id INTEGER NOT NULL,
      user_id INTEGER,
      candidate_name VARCHAR(255) NOT NULL,
      resume TEXT,
      title VARCHAR(255) NOT NULL,
      status VARCHAR(50) DEFAULT 'Applied',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await query(`
    ALTER TABLE applications
      ADD COLUMN IF NOT EXISTS user_id INTEGER,
      ADD COLUMN IF NOT EXISTS candidate_name VARCHAR(255) NOT NULL DEFAULT 'Unknown',
      ADD COLUMN IF NOT EXISTS resume TEXT,
      ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'Applied'
  `);
  await query(`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'applications_job_user_unique'
      ) THEN
        ALTER TABLE applications
          ADD CONSTRAINT applications_job_user_unique UNIQUE (job_id, user_id);
      END IF;
    END
    $$;
  `);

  await seed();
}

async function seed() {
  const { rows } = await query("SELECT COUNT(*)::int AS count FROM jobs");
  if (rows[0].count === 0) {
    await query(`
      INSERT INTO jobs (title, company, location, salary, description)
      VALUES
        ('Frontend Developer', 'Acme Labs', 'Remote', 12, 'Build modern user interfaces with React and Next.js.'),
        ('Backend Engineer', 'Northwind', 'New York', 15, 'Develop scalable APIs and database services.'),
        ('Product Designer', 'Pixelworks', 'Bengaluru', 10, 'Design delightful experiences for web and mobile.'),
        ('Data Scientist', 'Datamind', 'San Francisco', 22, 'Turn data into decisions with ML models and analytics.'),
        ('DevOps Engineer', 'Cloudsphere', 'Remote', 18, 'Own CI/CD pipelines, infrastructure, and reliability.'),
        ('HR Manager', 'GrowthCorp', 'Mumbai', 9, 'Own hiring, onboarding, and people operations.')
    `);
  }

  const admin = await query("SELECT id FROM users WHERE email = 'admin@smartjobs.dev'");
  if (admin.rows.length === 0) {
    await query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)`,
      ["Admin", "admin@smartjobs.dev", createPasswordHash("admin123"), "admin"]
    );
  }

  const candidate = await query("SELECT id FROM users WHERE email = 'candidate@smartjobs.dev'");
  let candidateId: number;
  if (candidate.rows.length === 0) {
    const inserted = await query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id`,
      ["Candidate", "candidate@smartjobs.dev", createPasswordHash("candidate123"), "candidate"]
    );
    candidateId = inserted.rows[0].id;
  } else {
    candidateId = candidate.rows[0].id;
  }
  const candidateProfile = await query(
    "SELECT id FROM candidate_profiles WHERE user_id = $1",
    [candidateId]
  );
  if (candidateProfile.rows.length === 0) {
    await query(
      `INSERT INTO candidate_profiles (user_id, phone, location, education, experience, skills, resume_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        candidateId,
        "+91 98765 43210",
        "Bengaluru",
        "B.Tech in Computer Science",
        "3 years as a full-stack developer",
        ["React", "Next.js", "TypeScript", "Node.js"],
        null,
      ]
    );
  }

  const recruiter = await query("SELECT id FROM users WHERE email = 'recruiter@smartjobs.dev'");
  let recruiterId: number;
  if (recruiter.rows.length === 0) {
    const inserted = await query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id`,
      ["Recruiter", "recruiter@smartjobs.dev", createPasswordHash("recruiter123"), "recruiter"]
    );
    recruiterId = inserted.rows[0].id;
  } else {
    recruiterId = recruiter.rows[0].id;
  }
  const company = await query(
    "SELECT id FROM companies WHERE recruiter_id = $1",
    [recruiterId]
  );
  if (company.rows.length === 0) {
    await query(
      `INSERT INTO companies (recruiter_id, name, industry, website, description, location)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        recruiterId,
        "Acme Labs",
        "Technology",
        "https://acmelabs.example",
        "Acme Labs builds modern web products and hires top engineering, design, and product talent.",
        "Remote",
      ]
    );
  }
}

export async function query(text: string, params?: unknown[]) {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

export async function ensureSchema() {
  await initializeSchema();
}

export { pool };
