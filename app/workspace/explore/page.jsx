"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@clerk/nextjs";
import clsx from "clsx";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import CourseCard from "../_components/CourseCard";


function Explore() {
  const [courseList, setCourseList] = useState([]);
  const { user } = useUser();
  useEffect(() => {
    user && getCourseList();
  }, [user]);
  const getCourseList = async () => {
    const result = await axios.get("/api/courses?courseId=0");
    console.log(result.data);
    setCourseList(result.data);
  };
  return (
    <div>
      <h2 className="font-bold text-3xl mb-6">Explore More Courses</h2>
      <div className="flex gap-5 max-w-md">
        <Input placeholder="Search" />
        <Button>
          <Search></Search>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {courseList.length > 0
          ? courseList?.map((course, index) => (
              <CourseCard course={course} key={index}></CourseCard>
            ))
          : [0, 1, 2, 3].map((item, index) => (
              <Skeleton key={index} className="w-full h-[240px]" />
            ))}
      </div>
    </div>
  );
}

export default Explore;
