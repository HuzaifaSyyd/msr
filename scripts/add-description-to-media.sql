-- Add description column to media table
ALTER TABLE media ADD COLUMN IF NOT EXISTS description TEXT;
