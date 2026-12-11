-- Applied to the existing Nexora D1 database on 2026-12-11.
-- Adds a client-generated request key so a retry/repeated tap cannot create another enquiry.
ALTER TABLE enquiries ADD COLUMN request_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_enquiries_request_id
  ON enquiries(request_id) WHERE request_id IS NOT NULL;
