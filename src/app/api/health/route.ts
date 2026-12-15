import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "opero-site",
    timestamp: new Date().toISOString(),
  });
}
