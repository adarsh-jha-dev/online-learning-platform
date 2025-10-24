"use client";
import { Button } from "@/components/ui/button";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";
import axios from "axios";
import {
  Check,
  CheckCircle,
  Loader2Icon,
  X,
  PlayCircle,
  ArrowLeft,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useContext } from "react";
import YouTube from "react-youtube";
import { toast } from "sonner";

export default function ChapterContent({ courseInfo, refreshData }) {
  const { cid } = useParams();
  const router = useRouter();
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
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <div className="text-center">
          <Loader2Icon className="h-8 w-8 animate-spin text-purple-600 mx-auto mb-3" />
          <p className="text-gray-600">Loading content...</p>
        </div>
      </div>
    );
  }

  const markChapterAsComplete = async () => {
    setLoading(true);
    const updatedChapters = [...completedChapters, selectedChapterIndex];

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

    const result = await axios.put("/api/enroll-course", {
      cid,
      completedChapters: updatedChapters,
    });
    console.log(result);
    refreshData();
    toast.success("Chapter marked as incomplete!");
    setLoading(false);
  };

  const isCompleted = completedChapters?.includes(selectedChapterIndex);

  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="max-w-5xl mx-auto p-8">
        <Button
          onClick={() => router.push("/workspace/explore")}
          variant="ghost"
          className="mb-6 text-gray-600 hover:text-purple-600 hover:bg-purple-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Explore Courses
        </Button>
        {/* Chapter Header */}
        <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-200">
          <div className="flex-1">
            {chapterTitle && (
              <h1 className="font-bold text-3xl text-gray-900 mb-2">
                Chapter {(selectedChapterIndex ?? 0) + 1}: {chapterTitle}
              </h1>
            )}
            {isCompleted && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                <Check className="h-4 w-4" />
                Completed
              </div>
            )}
          </div>

          {!isCompleted ? (
            <Button
              onClick={() => markChapterAsComplete()}
              className="bg-green-600 hover:bg-green-700 text-white shadow-sm cursor-pointer"
              disabled={loading}
            >
              {loading ? (
                <Loader2Icon className="animate-spin h-4 w-4 mr-2" />
              ) : (
                <CheckCircle className="h-4 w-4 mr-2" />
              )}
              Mark as Complete
            </Button>
          ) : (
            <Button
              onClick={() => markChapterAsInComplete()}
              className="bg-gray-600 hover:bg-gray-700 text-white shadow-sm cursor-pointer"
              disabled={loading}
            >
              {loading ? (
                <Loader2Icon className="animate-spin h-4 w-4 mr-2" />
              ) : (
                <X className="h-4 w-4 mr-2" />
              )}
              Mark Incomplete
            </Button>
          )}
        </div>

        {/* Video Section */}
        {!!youtubeVideos?.length && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <PlayCircle className="h-5 w-5 text-purple-600" />
              <h2 className="font-bold text-xl text-gray-900">
                Related Videos
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {youtubeVideos.slice(0, 3).map((video, index) => (
                <div
                  key={video?.videoId || index}
                  className="space-y-3 bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-purple-300 transition-colors duration-200"
                >
                  <div className="aspect-video bg-gray-200">
                    <YouTube
                      videoId={video?.videoId}
                      opts={{ height: "100%", width: "100%" }}
                      className="h-full w-full"
                    />
                  </div>
                  {video?.title && (
                    <p className="text-sm text-gray-700 px-3 pb-3 line-clamp-2">
                      {video.title}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Topics Content */}
        <div className="space-y-8">
          {topics?.map((topic, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors duration-200"
            >
              <h2 className="font-bold text-2xl text-purple-700 mb-4">
                {topic?.topic}
              </h2>
              <div
                dangerouslySetInnerHTML={{ __html: topic?.content }}
                className="prose prose-slate max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-purple-600 prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700"
                style={{
                  lineHeight: "1.8",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
