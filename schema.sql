CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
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

INSERT INTO jobs (title, company, location, salary, description, recruiter_id)
VALUES
  ('Frontend Developer', 'Acme Labs', 'Remote', 12, 'Build modern user interfaces with React and Next.js.', 1),
  ('Backend Engineer', 'Northwind', 'New York', 15, 'Develop scalable APIs and database services.', 1);
