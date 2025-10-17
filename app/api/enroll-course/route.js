import { db } from "@/config/db";
import { coursesTable, enrollCourseTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { cid } = await req.json();
  const user = await currentUser();

  const enrollCourses = await db
    .select()
    .from(enrollCourseTable)
    .where(
      and(
        eq(enrollCourseTable.userEmail, user?.primaryEmailAddress.emailAddress),
        eq(enrollCourseTable.cid, cid)
      )
    );

  if (enrollCourses?.length == 0) {
    const result = await db
      .insert(enrollCourseTable)
      .values({
        cid,
        userEmail: user?.primaryEmailAddress.emailAddress,
      })
      .returning(enrollCourseTable);

    return NextResponse.json(result);
  }

  return NextResponse.json({ resp: "Already Enrolled" });
}

export async function GET(req) {
  const user = await currentUser();
  const { searchParams } = new URL(req.url);
  const cid = searchParams.get("cid");
  if (cid) {
    const result = await db
      .select()
      .from(coursesTable)
      .innerJoin(enrollCourseTable, eq(coursesTable.cid, enrollCourseTable.cid))
      .where(
        and(
          eq(
            enrollCourseTable.userEmail,
            user?.primaryEmailAddress.emailAddress
          ),
          eq(enrollCourseTable.cid, cid)
        )
      )
      .orderBy(desc(enrollCourseTable.id));

    return NextResponse.json(result[0]);
  } else {
    const result = await db
      .select()
      .from(coursesTable)
      .innerJoin(enrollCourseTable, eq(coursesTable.cid, enrollCourseTable.cid))
      .where(
        eq(enrollCourseTable.userEmail, user?.primaryEmailAddress.emailAddress)
      )
      .orderBy(desc(enrollCourseTable.id));

    return NextResponse.json(result);
  }
}

export async function PUT(req) {
  const { completedChapters, cid } = await req.json();
  const user = await currentUser();
  const result = await db
    .update(enrollCourseTable)
    .set({ completedChapters })
    .where(
      and(
        eq(enrollCourseTable.userEmail, user?.primaryEmailAddress.emailAddress),
        eq(enrollCourseTable.cid, cid)
      )
    )
    .returning(enrollCourseTable);
  return NextResponse.json(result);
}
