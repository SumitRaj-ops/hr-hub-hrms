import { redirect } from "next/navigation";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/lib/auth/server";

const sql = neon(process.env.DATABASE_URL!);

export type HrmsIdentity = {
  authUserId: string;
  name: string;
  email: string;
  roleKey: string;
  roleName: string;
};

export async function getCurrentHrmsIdentity(): Promise<HrmsIdentity | null> {
  const { data: session } = await auth.getSession();
  const user = session?.user;
  if (!user?.id) return null;

  const rows = await sql`
    SELECT p.auth_user_id, p.full_name, p.email, p.account_status,
           r.role_key, r.role_name
    FROM public.hrms_user_profiles p
    JOIN public.hrms_roles r ON r.id = p.role_id
    WHERE (
        p.auth_user_id = ${user.id}
        OR lower(p.email) = lower(${user.email ?? ""})
      )
      AND p.account_status = 'active'
    ORDER BY CASE WHEN p.auth_user_id = ${user.id} THEN 0 ELSE 1 END
    LIMIT 1
  `;

  const profile = rows[0] as {
    auth_user_id: string;
    full_name: string;
    email: string;
    account_status: string;
    role_key: string;
    role_name: string;
  } | undefined;

  if (!profile) return null;
  return {
    authUserId: profile.auth_user_id,
    name: profile.full_name || user.name || user.email,
    email: profile.email || user.email,
    roleKey: profile.role_key,
    roleName: profile.role_name
  };
}

export async function requireHrmsIdentity(): Promise<HrmsIdentity> {
  const identity = await getCurrentHrmsIdentity();
  if (!identity) redirect("/auth/sign-in");
  return identity;
}

export async function requireHrmsPermission(permissionKey: string): Promise<HrmsIdentity> {
  const identity = await requireHrmsIdentity();
  if (identity.roleKey === "super_admin") return identity;

  const rows = await sql`
    SELECT 1
    FROM public.hrms_user_profiles p
    JOIN public.hrms_role_permissions rp ON rp.role_id = p.role_id
    JOIN public.hrms_permissions perm ON perm.id = rp.permission_id
    WHERE p.auth_user_id = ${identity.authUserId}
      AND p.account_status = 'active'
      AND perm.permission_key = ${permissionKey}
    LIMIT 1
  `;
  if (rows.length === 0) {
    throw new Error("FORBIDDEN: Missing HRMS permission " + permissionKey);
  }
  return identity;
}
