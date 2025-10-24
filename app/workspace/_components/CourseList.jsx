"use client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import AddNewCourseDialog from "./AddNewCourseDialog";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import CourseCard from "./CourseCard.jsx";
import { BookOpen } from "lucide-react";

const CourseList = ({ onEnrollmentChange }) => {
  const [courseList, setCourseList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  useEffect(() => {
    user && getCourseList();
  }, [user]);

  const getCourseList = async () => {
    setLoading(true);
    try {
      const result = await axios.get("/api/courses");
      console.log(result.data);
      setCourseList(result.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10">
      <div className="flex items-center gap-3 mb-4">
        <BookOpen className="h-7 w-7 text-purple-400" />
        <h2 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Course List
        </h2>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-2">
          {[0, 1, 2, 3, 4, 5].map((item, index) => (
            <Skeleton
              key={index}
              className="w-full h-[320px] rounded-2xl bg-gray-700/50"
            />
          ))}
        </div>
      ) : courseList.length === 0 ? (
        <div className="flex flex-col p-10 items-center justify-center border border-gray-700/50 rounded-2xl mt-2 bg-gradient-to-br from-gray-800 to-gray-900 shadow-xl">
          <div className="bg-purple-600/10 p-6 rounded-full mb-4">
            <Image
              src={"/online-education.png"}
              alt="online-education"
              width={80}
              height={80}
            />
          </div>
          <h2 className="my-2 text-xl font-bold text-white">
            Looks like you haven't created any courses yet
          </h2>
          <p className="text-gray-400 mb-6">
            Start your teaching journey today!
          </p>
          <AddNewCourseDialog>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-105 cursor-pointer">
              + Create your first course
            </Button>
          </AddNewCourseDialog>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {courseList?.map((course, index) => (
            <CourseCard
              course={course}
              key={index}
              onEnrollmentChange={onEnrollmentChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseList;
