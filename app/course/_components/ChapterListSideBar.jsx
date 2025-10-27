"use client";
import React, { useContext } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";
import { CheckCircle2, Circle, X } from "lucide-react";

export default function ChapterListSideBar({ courseInfo }) {
  const course = courseInfo?.courses;
  const enrollCourse = courseInfo?.enrollCourse;
  const courseContent = courseInfo?.courses?.courseContent;
  let completedChapters = enrollCourse?.completedChapters ?? [];
  const {
    selectedChapterIndex,
    setSelectedChapterIndex,
    isSidebarOpen,
    setIsSidebarOpen,
  } = useContext(SelectedChapterIndexContext);

  const handleChapterSelect = (index) => {
    setSelectedChapterIndex(index);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-80 sm:w-96 lg:w-80
          bg-gray-50 border-r border-gray-200 
          overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          ${
            isSidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-5 z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="font-bold text-lg sm:text-xl text-gray-800">
                Course Content
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {completedChapters.length} of {courseContent?.length} completed
              </p>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-4">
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
                    onClick={() => handleChapterSelect(index)}
                    className={`text-left font-medium rounded-lg px-3 sm:px-4 py-3 transition-all duration-200 hover:no-underline ${
                      isSelected
                        ? "bg-purple-50 text-purple-700 border border-purple-200 shadow-sm"
                        : isCompleted
                        ? "bg-green-50 text-green-700 hover:bg-green-100"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-3 w-full">
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 flex-shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm flex-1">
                        <span className="font-semibold">{index + 1}.</span>{" "}
                        {chapter?.courseData?.chapterName}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 sm:px-4 pb-2">
                    <div className="ml-6 sm:ml-8 mt-2 space-y-1 border-l-2 border-gray-200 pl-3 sm:pl-4">
                      {chapter?.courseData?.topics?.map((topic, topicIndex) => (
                        <div
                          key={topicIndex}
                          className={`p-2 rounded text-xs sm:text-sm transition-colors duration-150 ${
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
    </>
  );
}
