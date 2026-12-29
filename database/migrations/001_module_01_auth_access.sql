-- HR HUB HRMS — Module 01: Authentication and Access Control
-- Neon Managed Better Auth owns identity and session tables in neon_auth.
-- These application tables store HR HUB roles, permissions, profiles and audit history.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.hrms_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_key text NOT NULL UNIQUE,
  role_name text NOT NULL,
  description text,
  is_system boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hrms_permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  permission_key text NOT NULL UNIQUE,
  module_key text NOT NULL,
  description text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hrms_role_permissions (
  role_id uuid NOT NULL REFERENCES public.hrms_roles(id) ON DELETE CASCADE,
  permission_id uuid NOT NULL REFERENCES public.hrms_permissions(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS public.hrms_user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id text NOT NULL UNIQUE,
  full_name text NOT NULL,
  email text NOT NULL UNIQUE,
  role_id uuid NOT NULL REFERENCES public.hrms_roles(id),
  account_status text NOT NULL DEFAULT 'active' CHECK (account_status IN ('active', 'inactive', 'locked')),
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hrms_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_auth_user_id text,
  action_key text NOT NULL,
  target_type text,
  target_id text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hrms_user_profiles_role_id ON public.hrms_user_profiles(role_id);
CREATE INDEX IF NOT EXISTS idx_hrms_user_profiles_status ON public.hrms_user_profiles(account_status);
CREATE INDEX IF NOT EXISTS idx_hrms_audit_logs_actor_created ON public.hrms_audit_logs(actor_auth_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_hrms_audit_logs_action_created ON public.hrms_audit_logs(action_key, created_at DESC);

INSERT INTO public.hrms_roles (role_key, role_name, description) VALUES
  ('super_admin', 'Super Administrator', 'Full access to HR HUB configuration and administration'),
  ('hr_admin', 'HR Administrator', 'Manage HR operations and employee records'),
  ('manager', 'Manager', 'Access team workflows and assigned approvals'),
  ('employee', 'Employee', 'Access own employee self-service features')
ON CONFLICT (role_key) DO NOTHING;

INSERT INTO public.hrms_permissions (permission_key, module_key, description) VALUES
  ('auth.manage_users', 'module_01', 'Create, update, suspend and manage user access'),
  ('auth.manage_roles', 'module_01', 'Manage roles and permissions'),
  ('auth.view_audit_logs', 'module_01', 'View authentication and access audit history'),
  ('employees.view', 'module_02', 'View employee records'),
  ('employees.manage', 'module_02', 'Create and update employee records'),
  ('attendance.view', 'module_03', 'View attendance records'),
  ('attendance.manage', 'module_03', 'Manage attendance records'),
  ('leave.view', 'module_04', 'View leave records'),
  ('leave.manage', 'module_04', 'Manage leave policies and requests'),
  ('expenses.view', 'module_05', 'View expense claims'),
  ('expenses.manage', 'module_05', 'Manage expense claims'),
  ('assets.view', 'module_06', 'View company assets'),
  ('assets.manage', 'module_06', 'Manage company assets'),
  ('performance.view', 'module_07', 'View performance records'),
  ('performance.manage', 'module_07', 'Manage performance cycles and reviews'),
  ('documents.view', 'module_08', 'View permitted HR documents'),
  ('documents.manage', 'module_08', 'Manage HR letters and documents'),
  ('copilot.use', 'module_09', 'Use HR AI Co-Pilot features'),
  ('workspace.use', 'module_10', 'Use employee and manager workspace'),
  ('reports.view', 'module_10', 'View HR reports'),
  ('settings.manage', 'module_01', 'Manage HR HUB system settings')
ON CONFLICT (permission_key) DO NOTHING;

INSERT INTO public.hrms_role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.hrms_roles r CROSS JOIN public.hrms_permissions p
WHERE r.role_key = 'super_admin' ON CONFLICT DO NOTHING;

INSERT INTO public.hrms_role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.hrms_roles r CROSS JOIN public.hrms_permissions p
WHERE r.role_key = 'hr_admin' AND p.permission_key NOT IN ('auth.manage_roles', 'settings.manage')
ON CONFLICT DO NOTHING;

INSERT INTO public.hrms_role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.hrms_roles r CROSS JOIN public.hrms_permissions p
WHERE r.role_key = 'manager' AND p.permission_key IN ('employees.view', 'attendance.view', 'leave.view', 'leave.manage', 'performance.view', 'performance.manage', 'workspace.use', 'reports.view')
ON CONFLICT DO NOTHING;

INSERT INTO public.hrms_role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM public.hrms_roles r CROSS JOIN public.hrms_permissions p
WHERE r.role_key = 'employee' AND p.permission_key IN ('attendance.view', 'leave.view', 'expenses.view', 'assets.view', 'performance.view', 'documents.view', 'copilot.use', 'workspace.use')
ON CONFLICT DO NOTHING;
