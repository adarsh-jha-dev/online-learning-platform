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
          className="fixed inset-0 bg-black/70 z-40 lg:hidden" // Darker overlay
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-80 sm:w-96 lg:w-80
          bg-gradient-to-b from-gray-900 to-gray-800 border-r border-gray-700/50 
          overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          ${
            isSidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Header: Styled like AppSidebar's header */}
        <div className="sticky top-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700/50 p-4 sm:p-5 z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="font-bold text-lg sm:text-xl text-white">
                Course Content
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {completedChapters.length} of {courseContent?.length} completed
              </p>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-white" />
            </button>
          </div>
        </div>

        {/* Content: Styled like AppSidebar's content area */}
        <div className="px-3 py-4">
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
                  {/* Trigger: Styled like AppSidebar's menu buttons */}
                  <AccordionTrigger
                    onClick={() => handleChapterSelect(index)}
                    className={`text-left font-medium rounded-lg px-4 py-3 text-[15px] transition-all duration-200 hover:no-underline w-full ${
                      isSelected
                        ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 border hover:text-white border-purple-500/30 shadow-lg shadow-purple-500/10"
                        : isCompleted
                        ? "text-green-400 hover:bg-green-600/10 hover:text-green-300 hover:border hover:border-green-500/20"
                        : "text-gray-400 hover:bg-purple-600/10 hover:text-white hover:shadow-md hover:shadow-purple-500/20 hover:border hover:border-purple-500/20"
                    }`}
                  >
                    {/* Icon and Text: Styled like AppSidebar's */}
                    <div className="flex items-center gap-3 w-full">
                      {isCompleted ? (
                        <CheckCircle2
                          className={`h-5 w-5 flex-shrink-0 ${
                            isSelected ? "text-purple-300" : "text-green-500"
                          }`}
                        />
                      ) : (
                        <Circle
                          className={`h-5 w-5 flex-shrink-0 ${
                            isSelected ? "text-purple-300" : "text-gray-500"
                          }`}
                        />
                      )}
                      <span className="text-xs sm:text-sm flex-1">
                        <span className="font-semibold">{index + 1}.</span>{" "}
                        {chapter?.courseData?.chapterName}
                      </span>
                    </div>
                  </AccordionTrigger>
                  
                  {/* Content: Styled for dark mode */}
                  <AccordionContent className="px-3 sm:px-4 pt-2 pb-0">
                    <div className="ml-8 space-y-1 border-l-2 border-gray-700 pl-4">
                      {chapter?.courseData?.topics?.map((topic, topicIndex) => (
                        <div
                          key={topicIndex}
                          className={`p-2 rounded text-xs sm:text-sm transition-colors duration-150 ${
                            isCompleted
                              ? "text-green-400 bg-green-900/20"
                              : "text-gray-400 hover:bg-gray-700/50 hover:text-gray-300"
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