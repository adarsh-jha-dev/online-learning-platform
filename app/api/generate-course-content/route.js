import { NextResponse } from "next/server";
import { ai } from "../generate-course-layout/route";
import axios from "axios";
import { coursesTable } from "@/config/schema";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";

const COURSE_GENERATION_PROMPT = `Depends on Chapter name and Topic Generate content for each topic in HTML and give response in JSON format. 
Schema:{

chapterName:<>,
{
topic:<>,
content:<>
}
}
: User Input:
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

    const response = await ai.models.generateContent({
      model,
      config,
      contents,
    });

    const rawJson = response.text.replace("```json", "").replace("```", "");
    const jsonResponse = JSON.parse(rawJson);

    const youtubeData = await getYoutubeVideo(chapter?.chapterName)
    console.log( {
      youtubeVideo: youtubeData,
      courseData: jsonResponse
    })
    return {
      youtubeVideo: youtubeData,
      courseData: jsonResponse
    };
  });

  const courseContent = await Promise.all(promises);

  const dbResp = await db.update(coursesTable).set({
    courseContent
  }).where(eq(coursesTable.cid, cid));

  return NextResponse.json({
    courseName: courseTitle,
    courseContent,
  });
}

const YOUTUBE_BASE_URL='https://www.googleapis.com/youtube/v3/search'
const getYoutubeVideo= async(topic)=>{
  const params={
    part:'snippet',
    q:topic,
    maxResult:4,
    type: 'video',
    key: process.env.YOUTUBE_API_KEY
  }



  const response = await axios.get(YOUTUBE_BASE_URL, {params});
  const youtubeVideoListResponse = response.data.items;
  const youtubeVideoList = []
  youtubeVideoListResponse.forEach(item => {
    const data = {
      videoId: item.id?.videoId,
      title: item?.snippet?.title
    }
    youtubeVideoList.push(data);
  });
  console.log("The youtubeVideoList is: ", youtubeVideoList)
  return youtubeVideoList;
}