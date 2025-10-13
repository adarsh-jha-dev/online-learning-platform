import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cid = searchParams.get("cid");

  const result = await db
    .select()
    .from(coursesTable)
    .where(eq(coursesTable.cid, cid));

  if (result.length === 0) {
    throw new Error("Course not found");
  }

  return NextResponse.json(result[0]);
}
