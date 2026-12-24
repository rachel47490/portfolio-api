-- Schema: one row per portfolio project
DROP TABLE IF EXISTS projects;

CREATE TABLE projects (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  tech_stack  TEXT[] NOT NULL,
  live_link   TEXT,
  repo_link   TEXT,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Seed data
INSERT INTO projects (title, description, tech_stack, live_link, repo_link) VALUES
('APESCO', 'School website for Arua Public Secondary School.',
  ARRAY['HTML','CSS'],
  'https://rachel47490.github.io/End-of-semester/',
  'https://github.com/rachel47490/End-of-semester'),
('Recipe Sharing Website', 'Submit recipes and filter them by cuisine.',
  ARRAY['HTML','CSS','JavaScript'],
  'https://rachel47490.github.io/your-repo/',
  'https://github.com/rachel47490/your-repo'),
('Portfolio Website', 'Responsive portfolio with a filterable gallery.',
  ARRAY['HTML','CSS','JavaScript'],
  'https://rachel47490.github.io/portfolio/',
  'https://github.com/rachel47490/portfolio');
  