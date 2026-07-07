-- ---------------------------------------------------------------------------
-- Abilix AI CRM - baseline seed data (roles, services, default settings).
-- The admin user is created separately by `npm run db:seed`
-- (backend/src/scripts/dbSeed.ts) because its password must be bcrypt-hashed.
-- This file only inserts rows that don't already exist (by unique key).
-- ---------------------------------------------------------------------------

INSERT INTO roles (name, description, permissions)
SELECT * FROM (SELECT 'admin' AS name, 'Full system access' AS description, JSON_ARRAY('*') AS permissions) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'admin');

INSERT INTO roles (name, description, permissions)
SELECT * FROM (SELECT 'manager' AS name, 'Manage leads, customers, projects and reports' AS description,
  JSON_ARRAY('leads.*','customers.*','projects.*','reports.view','proposals.*','appointments.*') AS permissions) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'manager');

INSERT INTO roles (name, description, permissions)
SELECT * FROM (SELECT 'sales' AS name, 'Work assigned leads and customers' AS description,
  JSON_ARRAY('leads.view','leads.update.own','customers.view','proposals.create','appointments.*') AS permissions) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'sales');

INSERT INTO roles (name, description, permissions)
SELECT * FROM (SELECT 'staff' AS name, 'Project and task execution' AS description,
  JSON_ARRAY('tasks.*','projects.view') AS permissions) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'staff');

INSERT INTO services (name, description, category, base_price)
SELECT * FROM (SELECT 'Web Development' AS name, 'Custom websites and web applications' AS description, 'Development' AS category, 1500.00 AS base_price) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Web Development');

INSERT INTO services (name, description, category, base_price)
SELECT * FROM (SELECT 'Mobile App Development' AS name, 'iOS and Android application development' AS description, 'Development' AS category, 3000.00 AS base_price) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Mobile App Development');

INSERT INTO services (name, description, category, base_price)
SELECT * FROM (SELECT 'AI Automation' AS name, 'Business process and workflow automation using AI' AS description, 'Automation' AS category, 2000.00 AS base_price) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'AI Automation');

INSERT INTO services (name, description, category, base_price)
SELECT * FROM (SELECT 'Digital Marketing' AS name, 'SEO, paid ads and social media management' AS description, 'Marketing' AS category, 800.00 AS base_price) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Digital Marketing');

INSERT INTO services (name, description, category, base_price)
SELECT * FROM (SELECT 'IT Consulting' AS name, 'Technology strategy and consulting services' AS description, 'Consulting' AS category, 1200.00 AS base_price) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'IT Consulting');

INSERT INTO settings (key_name, value, category)
SELECT * FROM (SELECT 'company_profile' AS key_name,
  JSON_OBJECT('name', 'Abilix', 'email', 'hello@abilix.local', 'phone', '', 'address', '', 'website', '') AS value,
  'company' AS category) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM settings WHERE key_name = 'company_profile');

INSERT INTO settings (key_name, value, category)
SELECT * FROM (SELECT 'lead_scoring' AS key_name,
  JSON_OBJECT('hot_threshold', 70, 'warm_threshold', 40) AS value,
  'automation' AS category) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM settings WHERE key_name = 'lead_scoring');

INSERT INTO settings (key_name, value, category)
SELECT * FROM (SELECT 'ai_config' AS key_name,
  JSON_OBJECT('provider', 'anthropic', 'model', 'claude-sonnet-5', 'enabled', true) AS value,
  'ai' AS category) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM settings WHERE key_name = 'ai_config');
