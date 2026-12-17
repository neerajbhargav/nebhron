-- Row-level security on every table.
-- The browser holds the anon key, so the Supabase REST API exposes these
-- tables to anyone. Policies decide what each role can see and write.
-- The service role bypasses RLS; only server code uses it.

ALTER TABLE publishers           ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources            ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundles              ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundle_resources     ENABLE ROW LEVEL SECURITY;
ALTER TABLE install_events       ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_submissions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundle_submissions   ENABLE ROW LEVEL SECURITY;

-- Public catalog: read-only, published rows only. Maintainers write with
-- the service role.
CREATE POLICY "public reads approved resources" ON resources
  FOR SELECT TO anon, authenticated USING (published AND status = 'approved');
CREATE POLICY "public reads published bundles" ON bundles
  FOR SELECT TO anon, authenticated USING (published);
CREATE POLICY "public reads links of published bundles" ON bundle_resources
  FOR SELECT TO anon, authenticated
  USING (EXISTS (SELECT 1 FROM bundles b WHERE b.id = bundle_id AND b.published));
CREATE POLICY "public reads published articles" ON articles
  FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public reads publishers" ON publishers
  FOR SELECT TO anon, authenticated USING (true);

-- publishers.email stays private: API roles may read every column but it.
REVOKE SELECT ON publishers FROM anon, authenticated;
GRANT SELECT (id, slug, name, github_org, avatar_url, verified, created_at, updated_at,
              user_id, github_username)
  ON publishers TO anon, authenticated;

-- install_events has no policy, so only the service role can read or write it.

-- Submissions: a signed-in user can create and read only their own rows.
-- New rows are always pending, and a user can never mark one verified;
-- the server sets verified through the service role after it checks
-- GitHub repo ownership.
CREATE POLICY "users insert own pending resource submissions" ON resource_submissions
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND status = 'pending' AND verified = false);
CREATE POLICY "users read own resource submissions" ON resource_submissions
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

CREATE POLICY "users insert own article submissions" ON article_submissions
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND status IN ('pending', 'draft'));
CREATE POLICY "users read own article submissions" ON article_submissions
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

CREATE POLICY "users insert own pending bundle submissions" ON bundle_submissions
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND status = 'pending');
CREATE POLICY "users read own bundle submissions" ON bundle_submissions
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
