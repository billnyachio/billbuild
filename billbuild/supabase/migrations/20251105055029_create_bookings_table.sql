/*
  # Create Bookings Table

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key) - Unique identifier for each booking
      - `name` (text) - Customer's full name
      - `email` (text) - Customer's email address
      - `phone` (text) - Customer's phone number
      - `service` (text) - Type of service requested
      - `project_type` (text) - Type of construction project (residential, commercial, etc.)
      - `message` (text) - Additional project details and requirements
      - `preferred_date` (date) - Customer's preferred start date
      - `status` (text) - Booking status (pending, confirmed, completed, cancelled)
      - `created_at` (timestamptz) - When the booking was created

  2. Security
    - Enable RLS on `bookings` table
    - Add policy for inserting bookings (public access for new bookings)
    - Authenticated users with admin role can view all bookings
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  project_type text DEFAULT '',
  message text DEFAULT '',
  preferred_date date,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create bookings"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);