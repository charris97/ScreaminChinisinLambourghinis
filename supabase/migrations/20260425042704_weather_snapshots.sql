/*
  # Weather Snapshots & Foraging Reports

  1. New Tables
    - `weather_snapshots`
      - `id` (uuid, primary key)
      - `captured_at` (timestamptz, when data was fetched)
      - `air_temp` (numeric)
      - `humidity` (integer)
      - `soil_temp_low` (numeric)
      - `soil_temp_high` (numeric)
      - `soil_moisture` (text: 'dry' | 'low' | 'optimal' | 'saturated')
      - `wind_speed` (numeric)
      - `wind_direction` (text)
      - `atmospheric_pressure` (numeric)
      - `pressure_trend` (text: 'rising' | 'falling' | 'steady')
      - `cloud_cover` (integer)
      - `cloud_type` (text)
      - `visibility` (numeric)
      - `dew_point` (numeric)
      - `uv_index` (integer)
      - `conditions_text` (text, human-readable conditions)
      - `overall_rating` (text: 'poor' | 'fair' | 'good' | 'excellent')
      - `overall_rating_score` (integer, 0-100)
      - `rainfall_7day` (numeric)
      - `rainfall_14day` (numeric)
      - `days_since_rain` (integer)
      - `raw_data` (jsonb, full snapshot for flexibility)
      - `created_at` (timestamptz)

    - `foraging_reports`
      - `id` (uuid, primary key)
      - `report_date` (date, the day this report covers)
      - `weather_snapshot_id` (uuid, FK to weather_snapshots)
      - `season_label` (text)
      - `season_note` (text)
      - `summary_text` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access (anyone can view reports)
    - No public write access (data is managed server-side via edge functions)
*/

CREATE TABLE IF NOT EXISTS weather_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  captured_at timestamptz NOT NULL DEFAULT now(),
  air_temp numeric DEFAULT 0,
  humidity integer DEFAULT 0,
  soil_temp_low numeric DEFAULT 0,
  soil_temp_high numeric DEFAULT 0,
  soil_moisture text DEFAULT 'optimal' CHECK (soil_moisture IN ('dry', 'low', 'optimal', 'saturated')),
  wind_speed numeric DEFAULT 0,
  wind_direction text DEFAULT '',
  atmospheric_pressure numeric DEFAULT 1013,
  pressure_trend text DEFAULT 'steady' CHECK (pressure_trend IN ('rising', 'falling', 'steady')),
  cloud_cover integer DEFAULT 0,
  cloud_type text DEFAULT '',
  visibility numeric DEFAULT 10,
  dew_point numeric DEFAULT 0,
  uv_index integer DEFAULT 0,
  conditions_text text DEFAULT '',
  overall_rating text DEFAULT 'fair' CHECK (overall_rating IN ('poor', 'fair', 'good', 'excellent')),
  overall_rating_score integer DEFAULT 50 CHECK (overall_rating_score >= 0 AND overall_rating_score <= 100),
  rainfall_7day numeric DEFAULT 0,
  rainfall_14day numeric DEFAULT 0,
  days_since_rain integer DEFAULT 0,
  raw_data jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE weather_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access on weather snapshots"
  ON weather_snapshots FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS foraging_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_date date NOT NULL DEFAULT CURRENT_DATE,
  weather_snapshot_id uuid REFERENCES weather_snapshots(id) ON DELETE SET NULL,
  season_label text DEFAULT '',
  season_note text DEFAULT '',
  summary_text text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE foraging_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access on foraging reports"
  ON foraging_reports FOR SELECT
  TO anon, authenticated
  USING (true);

-- Index for quick latest-snapshot lookup
CREATE INDEX IF NOT EXISTS idx_weather_snapshots_captured_at ON weather_snapshots (captured_at DESC);

-- Index for report date lookup
CREATE INDEX IF NOT EXISTS idx_foraging_reports_date ON foraging_reports (report_date DESC);
