"use client";
import AppHeader from "@/app/workspace/_components/AppHeader";
import React, { useEffect, useState } from "react";
import ChapterListSideBar from "../_components/ChapterListSideBar";
import ChapterContent from "../_components/ChapterContent";
import { useParams } from "next/navigation";
import axios from "axios";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndexContext";

export default function Course() {
  const { cid } = useParams();
  const [courseInfo, setCourseInfo] = useState();
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    getEnrolledCourseById();
  }, []);

  const getEnrolledCourseById = async () => {
    const result = await axios.get("/api/enroll-course?cid=" + cid);
    console.log(result.data);
    setCourseInfo(result.data);
  };

  return (
    <SelectedChapterIndexContext.Provider
      value={{
        selectedChapterIndex,
        setSelectedChapterIndex,
        isSidebarOpen,
        setIsSidebarOpen,
      }}
    >
      <div className="h-screen flex flex-col bg-white">
        <AppHeader hideSidebar={true} />
        <div className="flex flex-1 overflow-hidden relative">
          <ChapterListSideBar courseInfo={courseInfo} />
          <ChapterContent
            courseInfo={courseInfo}
            refreshData={() => {
              getEnrolledCourseById();
            }}
          />
        </div>
      </div>
    </SelectedChapterIndexContext.Provider>
  );
}
