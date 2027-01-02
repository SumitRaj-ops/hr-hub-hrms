import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  try {
    const { data: session } = await auth.getSession();
    const userId = session?.user?.id;
    if (!userId) {
      return NextResponse.json({ ok: false, reason: "server_session_missing" }, { status: 401 });
    }

    const rows = await sql`
      SELECT 1
      FROM public.hrms_user_profiles
      WHERE auth_user_id = ${userId}
        AND account_status = 'active'
      LIMIT 1
    `;

    if (rows.length === 0) {
      const emailRows = session?.user?.email
        ? await sql`
            SELECT 1
            FROM public.hrms_user_profiles
            WHERE lower(email) = lower(${session.user.email})
              AND account_status = 'active'
            LIMIT 1
          `
        : [];
      return NextResponse.json({
        ok: false,
        reason: emailRows.length > 0
          ? "profile_email_matches_but_auth_id_differs"
          : "active_hrms_profile_missing"
      }, { status: 403 });
    }

    return NextResponse.json({ ok: true, reason: "session_and_profile_valid" });
  } catch {
    return NextResponse.json({ ok: false, reason: "session_check_failed" }, { status: 500 });
  }
}
