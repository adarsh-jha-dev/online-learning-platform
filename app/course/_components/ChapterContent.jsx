"use client";
import EnrollCourseCard from "@/app/workspace/_components/EnrollCourseCard";
import { Button } from "@/components/ui/button";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";
import axios from "axios";
import { Check, CheckCircle, Loader2Icon, X } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useContext } from "react";
import YouTube from "react-youtube";
import { toast } from "sonner";

export default function ChapterContent({ courseInfo, refreshData }) {
  const { cid } = useParams();
  const enrollCourse = courseInfo?.enrollCourse;
  const courseContent = courseInfo?.courses?.courseContent;
  const { selectedChapterIndex } =
    useContext(SelectedChapterIndexContext) || {};

  const currentChapter = Array.isArray(courseContent)
    ? courseContent?.[selectedChapterIndex ?? 0]
    : undefined;

  const youtubeVideos = currentChapter?.youtubeVideo;
  const chapterTitle = currentChapter?.courseData?.chapterName;
  const topics = courseContent?.[selectedChapterIndex]?.courseData?.topics;
  const completedChapters = enrollCourse?.completedChapters ?? [];

  const [loading, setLoading] = React.useState(false);
  if (!courseContent) {
    return <div className="p-10">Loading content…</div>;
  }
  const markChapterAsComplete = async () => {
    setLoading(true);
    const updatedChapters = [...completedChapters, selectedChapterIndex];

    // Call API to update completedChapters in the database
    const result = await axios.put("/api/enroll-course", {
      cid,
      completedChapters: updatedChapters,
    });
    console.log(result);
    refreshData();
    toast.success("Chapter marked as complete!");
    setLoading(false);
  };

  const markChapterAsInComplete = async () => {
    setLoading(true);
    const completedChap = completedChapters.filter(
      (index) => index !== selectedChapterIndex
    );
    const updatedChapters = completedChap;

    // Call API to update completedChapters in the database
    const result = await axios.put("/api/enroll-course", {
      cid,
      completedChapters: updatedChapters,
    });
    console.log(result);
    refreshData();
    toast.success("Chapter marked as incomplete!");
    setLoading(false);
  };

  return (
    <div className="p-10 w-full">
      <div className="flex justify-between items-center">
        {chapterTitle && (
          <h2 className="font-bold text-2xl">
            {(selectedChapterIndex ?? 0) + 1}. {chapterTitle}
          </h2>
        )}
        {!completedChapters?.includes(selectedChapterIndex) ? (
          <Button
            onClick={() => markChapterAsComplete()}
            className={"cursor-pointer"}
            disabled={loading}
          >
            {" "}
            {loading ? (
              <Loader2Icon className="animate-spin" />
            ) : (
              <CheckCircle />
            )}{" "}
            Mark as complete
          </Button>
        ) : (
          <Button
            onClick={() => markChapterAsInComplete()}
            className={"cursor-pointer"}
            disabled={loading}
          >
            {loading ? <Loader2Icon className="animate-spin" /> : <X />}
            Mark Incomplete
          </Button>
        )}
      </div>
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
        {topics?.map((topic, index) => (
          <div key={index} className="mt-10 bg-secondary p-5 rounded-2xl">
            <h2 className="font-bold text-2xl text-primary">{topic?.topic}</h2>
            <div
              dangerouslySetInnerHTML={{ __html: topic?.content }}
              style={{
                lineHeight: "2.5",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
