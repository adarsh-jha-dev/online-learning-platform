"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import CourseInfo from "../_components/CourseInfo";
import ChapterTopicList from "../_components/ChapterTopicList";

const EditCourse = ({ viewCourse = false }) => {
  const { cid } = useParams();
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState();

  useEffect(() => {
    getCourseInfo();
  }, []);

  const getCourseInfo = async () => {
    try {
      setLoading(true);
      const result = await axios.get("/api/courses?cid=" + cid);
      setCourse(result.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <CourseInfo
          course={course}
          viewCourse={viewCourse}
          isLoading={loading}
        />
        <ChapterTopicList course={course} isLoading={loading} />
      </div>
    </div>
  );
};

export default EditCourse;
