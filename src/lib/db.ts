import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initializeSchema() {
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
      candidate_name VARCHAR(255) NOT NULL,
      resume TEXT,
      title VARCHAR(255) NOT NULL,
      status VARCHAR(50) DEFAULT 'Applied',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await query(`
    ALTER TABLE applications
      ADD COLUMN IF NOT EXISTS candidate_name VARCHAR(255) NOT NULL DEFAULT 'Unknown',
      ADD COLUMN IF NOT EXISTS resume TEXT,
      ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'Applied'
  `);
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
