"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import EnrollCourseCard from "./EnrollCourseCard";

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
      <div className="mt-3">
        <h2 className="font-bold text-gray-100 text-xl mb-2">
          Continue Learning your courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {[0, 1, 2].map((item, index) => (
            <Skeleton key={index} className="w-full h-[240px] rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (enrolledCourseList?.length === 0) {
    return (
      <div className="mt-3">
        <h2 className="font-bold text-xl mb-2">
          Continue Learning your courses
        </h2>
        <div className="flex flex-col p-7 items-center justify-center border rounded-xl mt-2 bg-secondary">
          <Image
            src={"/online-education.png"}
            alt="online-education"
            width={80}
            height={80}
          />
          <h2 className="my-2 text-lg font-bold">
            You haven't enrolled in any courses yet
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Start your learning journey by exploring available courses
          </p>
          <Button className={"cursor-pointer"} asChild>
            <Link href="/workspace/explore">Explore Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <h2 className="font-bold text-xl text-gray-100 mb-2">Continue Learning your courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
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
