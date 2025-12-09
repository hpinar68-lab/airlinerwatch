-- Row Level Security Policies
-- AirlinerWatch

-- ============================================
-- ENABLE RLS ON ALL TABLES
-- ============================================
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- ============================================
-- SOURCES POLICIES
-- ============================================

-- Anyone can read active sources
CREATE POLICY "Public can read active sources"
  ON sources FOR SELECT
  USING (is_active = true);

-- Only admins can manage sources
CREATE POLICY "Admins can manage sources"
  ON sources FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid() AND is_active = true
    )
  );

-- ============================================
-- STORIES POLICIES
-- ============================================

-- Anyone can read visible stories
CREATE POLICY "Public can read visible stories"
  ON stories FOR SELECT
  USING (is_hidden = false);

-- Only admins can manage stories
CREATE POLICY "Admins can manage stories"
  ON stories FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid() AND is_active = true
    )
  );

-- Service role can insert stories (for cron jobs)
CREATE POLICY "Service role can insert stories"
  ON stories FOR INSERT
  WITH CHECK (true);

-- ============================================
-- ADMIN_USERS POLICIES
-- ============================================

-- Admins can read admin_users
CREATE POLICY "Admins can read admin users"
  ON admin_users FOR SELECT
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid() AND role = 'admin' AND is_active = true
    )
  );

-- Only super admins can manage admin_users
CREATE POLICY "Super admins can manage admin users"
  ON admin_users FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid() AND role = 'admin' AND is_active = true
    )
  );
