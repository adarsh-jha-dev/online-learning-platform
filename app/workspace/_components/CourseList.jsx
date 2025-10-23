"use client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import AddNewCourseDialog from "./AddNewCourseDialog";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import CourseCard from "./CourseCard.jsx";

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
      <h2 className="font-bold text-xl text-gray-100 mb-2">Course List</h2>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-2">
          {[0, 1, 2, 3, 4, 5].map((item, index) => (
            <Skeleton key={index} className="w-full h-[240px] rounded-xl" />
          ))}
        </div>
      ) : courseList.length === 0 ? (
        <div className="flex flex-col p-7 items-center justify-center border rounded-xl mt-2 bg-secondary">
          <Image
            src={"/online-education.png"}
            alt="online-education"
            width={80}
            height={80}
          />
          <h2 className="my-2 text-lg font-bold">
            Looks like you haven't created any courses yet
          </h2>
          <AddNewCourseDialog>
            <Button className={"cursor-pointer"}>
              + Create your first course
            </Button>
          </AddNewCourseDialog>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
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
