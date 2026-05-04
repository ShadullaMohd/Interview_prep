-- Interview Prep App Database Schema

-- Create database (run this separately if needed)
-- CREATE DATABASE interview_prep;

-- Interviews table - stores interview questions
CREATE TABLE IF NOT EXISTS interviews (
    id SERIAL PRIMARY KEY,
    role VARCHAR(50) NOT NULL,
    question TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Answers table - stores user answers
CREATE TABLE IF NOT EXISTS answers (
    id SERIAL PRIMARY KEY,
    interview_id INTEGER NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    user_answer TEXT NOT NULL,
    feedback TEXT,
    score INTEGER CHECK (score >= 0 AND score <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_interviews_role ON interviews(role);
CREATE INDEX IF NOT EXISTS idx_answers_interview_id ON answers(interview_id);
CREATE INDEX IF NOT EXISTS idx_answers_created_at ON answers(created_at);

-- Insert sample data
INSERT INTO interviews (role, question) VALUES
('frontend', 'Explain the difference between let, const, and var in JavaScript.'),
('frontend', 'What is the Virtual DOM and how does React use it?'),
('frontend', 'Describe CSS Box Model and its components.'),
('frontend', 'What are React Hooks? Give examples of commonly used hooks.'),
('frontend', 'Explain the concept of closures in JavaScript.'),

('backend', 'What is REST API and what are its main principles?'),
('backend', 'Explain the difference between SQL and NoSQL databases.'),
('backend', 'What is middleware in Express.js? Provide examples.'),
('backend', 'Describe authentication vs authorization.'),
('backend', 'What is the difference between synchronous and asynchronous programming?'),

('react', 'What is JSX and how does it differ from HTML?'),
('react', 'Explain the component lifecycle in React (class components) or useEffect in functional components.'),
('react', 'What is state lifting in React? When would you use it?'),
('react', 'Explain the difference between controlled and uncontrolled components.'),
('react', 'What are React Keys and why are they important?');
