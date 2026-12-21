import { NextResponse } from "next/server";
import { z } from "zod";
import { ensureDemoRequestsTable, pool } from "@/lib/db";

const demoRequestSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().optional(),
  email: z.string().email(),
  company: z.string().min(2),
  businessType: z.string().optional(),
  jobTitle: z.string().optional(),
  locations: z.string().optional(),
  notes: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = demoRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, phone, email, company, businessType, jobTitle, locations, notes, source } =
      parsed.data;
    const requestId = `OPERO-${Date.now().toString(36).toUpperCase()}`;

    await ensureDemoRequestsTable();

    const result = await pool.query<{ id: number; request_id: string; created_at: string }>(
      `
        INSERT INTO demo_requests (
          request_id,
          full_name,
          phone,
          email,
          company,
          business_type,
          job_title,
          locations,
          notes,
          source
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING id, request_id, created_at
      `,
      [
        requestId,
        fullName.trim(),
        phone?.trim() || null,
        email.trim().toLowerCase(),
        company.trim(),
        businessType?.trim() || null,
        jobTitle?.trim() || null,
        locations?.trim() || null,
        notes?.trim() || null,
        source?.trim() || "website",
      ]
    );

    const row = result.rows[0];

    return NextResponse.json({
      ok: true,
      id: row.id,
      requestId: row.request_id,
      receivedAt: row.created_at,
    });
  } catch (err) {
    console.error("[api/demo] Failed to persist demo request:", err);
    return NextResponse.json({ ok: false, error: "Unable to process request" }, { status: 500 });
  }
}
