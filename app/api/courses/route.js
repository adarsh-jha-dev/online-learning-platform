import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cid = searchParams?.get("cid");
  const user = await currentUser();

  if (cid) {
    const result = await db
      .select()
      .from(coursesTable)
      .where(eq(coursesTable.cid, cid));

    if (result.length === 0) {
      throw new Error("Course not found");
    }

    return NextResponse.json(result[0]);
  }
  else{
    const result = await db
      .select()
      .from(coursesTable)
      .where(eq(coursesTable.userEmail, user.primaryEmailAddress?.emailAddress))
      .orderBy(desc(coursesTable.id));
      return NextResponse.json(result);
  }
}
