-- Script to promote a user to admin role
-- Replace 'your-email@example.com' with the actual email address you want to make admin

UPDATE profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';

-- Verify the update
SELECT id, email, role, created_at 
FROM profiles 
WHERE email = 'your-email@example.com';
