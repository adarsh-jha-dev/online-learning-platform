"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import EnrollCourseCard from "./EnrollCourseCard";
import { GraduationCap } from "lucide-react";

function EnrollCourseList() {
  const [enrolledCourseList, setEnrolledCourseList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEnrolledCourse();
  }, []);

  const getEnrolledCourse = async () => {
    setLoading(true);
    try {
      const result = await axios.get("/api/enroll-course");
      console.log(result.data);
      setEnrolledCourseList(result.data);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="h-7 w-7 text-purple-400" />
          <h2 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Continue Learning your courses
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {[0, 1, 2].map((item, index) => (
            <Skeleton
              key={index}
              className="w-full h-[320px] rounded-2xl bg-gray-700/50"
            />
          ))}
        </div>
      </div>
    );
  }

  if (enrolledCourseList?.length === 0) {
    return (
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="h-7 w-7 text-purple-400" />
          <h2 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Continue Learning your courses
          </h2>
        </div>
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
            You haven't enrolled in any courses yet
          </h2>
          <p className="text-gray-400 mb-6 text-center max-w-md">
            Start your learning journey by exploring available courses
          </p>
          <Button
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-105 cursor-pointer"
            asChild
          >
            <Link href="/workspace/explore">Explore Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-4">
        <GraduationCap className="h-7 w-7 text-purple-400" />
        <h2 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Continue Learning your courses
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {enrolledCourseList?.map((course, index) => (
          <EnrollCourseCard
            course={course?.courses}
            enrollCourse={course?.enrollCourse}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

export default EnrollCourseList;
