import { NextResponse } from "next/server";
import { ai } from "../generate-course-layout/route";
import axios from "axios";
import { coursesTable } from "@/config/schema";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";

const COURSE_GENERATION_PROMPT = `Generate content for each topic in valid JSON format based on the chapter name and topics provided. 

IMPORTANT: Return ONLY valid JSON without any markdown formatting or extra text.

Required JSON Schema:
{
  "chapterName": "string",
  "topics": [
    {
      "topic": "string",
      "content": "HTML formatted string"
    }
  ]
}

User Input:
`;

export async function POST(req) {
  const { cid, courseJson, courseTitle } = await req.json();

  const promises = courseJson?.chapters.map(async (chapter) => {
    const config = {
      responseModalities: ["TEXT"],
    };
    const model = "gemini-2.0-flash";
    const contents = [
      {
        role: "user",
        parts: [
          {
            text: COURSE_GENERATION_PROMPT + JSON.stringify(chapter),
          },
        ],
      },
    ];

    try {
      const response = await ai.models.generateContent({
        model,
        config,
        contents,
      });

      let rawJson = response.text.trim();

      rawJson = rawJson.replace(/```json\s*/gi, "").replace(/```\s*$/g, "");

      const jsonStart = rawJson.indexOf("{");
      const jsonEnd = rawJson.lastIndexOf("}");

      if (jsonStart === -1 || jsonEnd === -1) {
        throw new Error("No valid JSON object found in response");
      }

      rawJson = rawJson.substring(jsonStart, jsonEnd + 1);

      let jsonResponse;
      try {
        jsonResponse = JSON.parse(rawJson);
      } catch (parseError) {
        console.error("JSON Parse Error for chapter:", chapter?.chapterName);
        console.error("Raw JSON:", rawJson.substring(0, 500));
        console.error("Parse Error:", parseError.message);

        rawJson = rawJson
          .replace(/,(\s*[}\]])/g, "$1") // Remove trailing commas
          .replace(/\n/g, " ") // Remove newlines that might break strings
          .replace(/\r/g, ""); // Remove carriage returns

        jsonResponse = JSON.parse(rawJson);
      }

      const youtubeData = await getYoutubeVideo(chapter?.chapterName);

      console.log({
        youtubeVideo: youtubeData,
        courseData: jsonResponse,
      });

      return {
        youtubeVideo: youtubeData,
        courseData: jsonResponse,
      };
    } catch (error) {
      console.error(
        `Error processing chapter "${chapter?.chapterName}":`,
        error
      );

      return {
        youtubeVideo: [],
        courseData: {
          chapterName: chapter?.chapterName || "Unknown",
          topics: [],
          error: error.message,
        },
      };
    }
  });

  const courseContent = await Promise.all(promises);

  const dbResp = await db
    .update(coursesTable)
    .set({
      courseContent,
    })
    .where(eq(coursesTable.cid, cid));

  return NextResponse.json({
    courseName: courseTitle,
    courseContent,
  });
}

const YOUTUBE_BASE_URL = "https://www.googleapis.com/youtube/v3/search";

const getYoutubeVideo = async (topic) => {
  try {
    const params = {
      part: "snippet",
      q: topic,
      maxResults: 4,
      type: "video",
      key: process.env.YOUTUBE_API_KEY,
    };

    const response = await axios.get(YOUTUBE_BASE_URL, { params });
    const youtubeVideoListResponse = response.data.items;
    const youtubeVideoList = [];

    youtubeVideoListResponse.forEach((item) => {
      const data = {
        videoId: item.id?.videoId,
        title: item?.snippet?.title,
      };
      youtubeVideoList.push(data);
    });

    console.log("The youtubeVideoList is: ", youtubeVideoList);
    return youtubeVideoList;
  } catch (error) {
    console.error("YouTube API Error:", error.message);
    return [];
  }
};
