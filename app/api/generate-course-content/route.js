import { NextResponse } from "next/server";
import { ai } from "../generate-course-layout/route";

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

    return jsonResponse;
  });

  const courseContent = await Promise.all(promises);

  return NextResponse.json({
    courseName: courseTitle,
    courseContent,
  });
}
