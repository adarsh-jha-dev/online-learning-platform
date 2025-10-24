"use client";
import React, { useContext } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";
import { CheckCircle2, Circle } from "lucide-react";

export default function ChapterListSideBar({ courseInfo }) {
  const course = courseInfo?.courses;
  const enrollCourse = courseInfo?.enrollCourse;
  const courseContent = courseInfo?.courses?.courseContent;
  let completedChapters = enrollCourse?.completedChapters ?? [];
  const { selectedChapterIndex, setSelectedChapterIndex } = useContext(
    SelectedChapterIndexContext
  );

  return (
    <div className="w-80 bg-gray-50 h-screen border-r border-gray-200 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-5 z-10">
        <h2 className="font-bold text-xl text-gray-800">Course Content</h2>
        <p className="text-sm text-gray-500 mt-1">
          {completedChapters.length} of {courseContent?.length} completed
        </p>
      </div>

      <div className="p-4">
        <Accordion
          type="single"
          collapsible
          defaultValue={courseContent?.[0]?.courseData?.chapterName}
        >
          {courseContent?.map((chapter, index) => {
            const isCompleted = completedChapters.includes(index);
            const isSelected = selectedChapterIndex === index;

            return (
              <AccordionItem
                key={index}
                value={chapter?.courseData?.chapterName}
                className="border-none mb-2"
              >
                <AccordionTrigger
                  onClick={() => setSelectedChapterIndex(index)}
                  className={`text-left font-medium rounded-lg px-4 py-3 transition-all duration-200 hover:no-underline ${
                    isSelected
                      ? "bg-purple-50 text-purple-700 border border-purple-200 shadow-sm"
                      : isCompleted
                      ? "bg-green-50 text-green-700 hover:bg-green-100"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3 w-full">
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    )}
                    <span className="text-sm flex-1">
                      <span className="font-semibold">{index + 1}.</span>{" "}
                      {chapter?.courseData?.chapterName}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-2">
                  <div className="ml-8 mt-2 space-y-1 border-l-2 border-gray-200 pl-4">
                    {chapter?.courseData?.topics?.map((topic, topicIndex) => (
                      <div
                        key={topicIndex}
                        className={`p-2 rounded text-sm transition-colors duration-150 ${
                          isCompleted
                            ? "text-green-600 bg-green-50/50"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {topic?.topic}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
}
