import { GoogleGenAI } from "@google/genai";
import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { auth, currentUser } from "@clerk/nextjs/server";
import { v4 as uuidv4 } from "uuid";
import { NextResponse } from "next/server";
import axios from "axios";
import { eq } from "drizzle-orm";

const PROMPT = `
Genrate Learning Course depends on following details. In which Make sure to add Course Name, Description, Course Banner Image Prompt (Create a modern, flat-style 2D digital illustration representing user Topic. Include UI/UX elements such as mockup screens, text blocks, icons, buttons, and creative workspace tools. Add symbolic elements related to user Course, like sticky notes, design components, and visual aids. Use a vibrant color palette (blues, purples, oranges) with a clean, professional look. The illustration should feel creative, tech-savvy, and educational, ideal for visualizing concepts in user Course) for Course Banner in 3d format Chapter Name,, Topic under each chapters, Duration for each chapters etc, in JSON format only Schema:
{
"course":{
"name": "string", "description": "string", "category": "string", "level": "string",
"include Video": "boolean", "noOfChapters": "number", "bannerImagePrompt": "string", "chapters": [
}
}
"chapterName": "string", "duration": "string",
"topics": [ "string"
].
User Input:`;

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  const formData = await req.json();
  const user = currentUser();
  const { has } = await auth();
  const hasPremiumAccess = has({ plan: "starter" });
  const config = {
    responseModalities: ["TEXT"],
  };
  const model = "gemini-2.0-flash";
  const contents = [
    {
      role: "user",
      parts: [
        {
          text: PROMPT + JSON.stringify(formData),
        },
      ],
    },
  ];

  if (!hasPremiumAccess) {
    const result = await db
      .select()
      .from(coursesTable)
      .where(
        eq(coursesTable.userEmail, user?.primaryEmailAddress.emailAddress)
      );

    if (result?.length >= 3) {
      return NextResponse.json({ resp: "limit exceed" });
    }
  }

  const response = await ai.models.generateContent({
    model,
    config,
    contents,
  });

  console.log(response.text);
  const result = response.text;
  const rawJson = result.replace("```json", "").replace("```", "");
  const jsonResponse = JSON.parse(rawJson);
  const cid = uuidv4();

  const imagePrompt = jsonResponse.course.bannerImagePrompt;
  const bannerImageUrl = await generateImage(imagePrompt);

  await db.insert(coursesTable).values({
    ...formData,
    cid,
    courseJson: jsonResponse,
    userEmail: (await user).primaryEmailAddress?.emailAddress,
    bannerImageUrl,
  });

  return NextResponse.json({ cid });
}

const generateImage = async (prompt) => {
  const BASE_URL = "https://aigurulab.tech";
  const imageResult = await axios.post(
    BASE_URL + "/api/generate-image",
    {
      width: 1024,
      height: 1024,
      input: prompt,
      model: "flux",
      aspectRatio: "16:9",
    },
    {
      headers: {
        "x-api-key": process.env.AI_GURU_LAB_API_KEY,
        "Content-Type": "application/json",
      },
    }
  );

  return imageResult.data.image;
};
