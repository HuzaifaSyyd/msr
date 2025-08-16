-- Add location and equipment fields to media table
ALTER TABLE media 
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS equipment TEXT,
ADD COLUMN IF NOT EXISTS description TEXT;

-- Update existing records to have empty strings instead of null for better UI handling
UPDATE media 
SET 
  location = COALESCE(location, ''),
  equipment = COALESCE(equipment, ''),
  description = COALESCE(description, '')
WHERE location IS NULL OR equipment IS NULL OR description IS NULL;
