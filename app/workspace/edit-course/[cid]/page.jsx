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
    <div>
      <CourseInfo course={course} viewCourse={viewCourse} isLoading={loading} />
      <ChapterTopicList course={course} isLoading={loading} />
    </div>
  );
};

export default EditCourse;
