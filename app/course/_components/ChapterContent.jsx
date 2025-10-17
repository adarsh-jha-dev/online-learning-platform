"use client";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";
import React, { useContext } from "react";
import YouTube from "react-youtube";

export default function ChapterContent({ courseInfo }) {
  const courseContent = courseInfo?.courses?.courseContent;
  const { selectedChapterIndex } =
    useContext(SelectedChapterIndexContext) || {};

  const currentChapter = Array.isArray(courseContent)
    ? courseContent?.[selectedChapterIndex ?? 0]
    : undefined;

  const youtubeVideos = currentChapter?.youtubeVideo;
  const chapterTitle = currentChapter?.courseData?.chapterName;
  const topics = courseContent?.[selectedChapterIndex]?.courseData?.topics;
  if (!courseContent) {
    return <div className="p-10">Loading content…</div>;
  }

  return (
    <div className="p-10 w-full">
      {chapterTitle && (
        <h2 className="font-bold text-2xl">
          {(selectedChapterIndex ?? 0) + 1}. {chapterTitle}
        </h2>
      )}

      {!!youtubeVideos?.length && (
        <>
          <h3 className="font-bold text-lg my-4">Related Videos</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeVideos.slice(0, 3).map((video, index) => (
              <div key={video?.videoId || index} className="space-y-2">
                <YouTube
                  videoId={video?.videoId}
                  opts={{ height: "250", width: "100%" }}
                />
                {video?.title && (
                  <p className="text-sm text-muted-foreground">{video.title}</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      <div>
        {topics.map((topic, index) => (
          <div key={index} className="mt-10 bg-secondary p-5 rounded-2xl">
            <h2 className="font-bold text-2xl text-primary">{topic?.topic}</h2>
            <div dangerouslySetInnerHTML={{ __html: topic?.content }} 
            style={{
              lineHeight : '2.5'
            }} />
          </div>
        ))}
      </div>
    </div>
  );
}
