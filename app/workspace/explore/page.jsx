"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import Image from "next/image";
import CourseCard from "../_components/CourseCard";

function Explore() {
  const [courseList, setCourseList] = useState([]);
  const [filteredCourseList, setFilteredCourseList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  useEffect(() => {
    user && getCourseList();
  }, [user]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, courseList]);

  const getCourseList = async () => {
    setLoading(true);
    try {
      const result = await axios.get("/api/courses?courseId=0");
      console.log(result.data);
      setCourseList(result.data);
      setFilteredCourseList(result.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredCourseList(courseList);
      return;
    }

    const filtered = courseList.filter(
      (course) =>
        course.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredCourseList(filtered);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setFilteredCourseList(courseList);
  };

  return (
    <div>
      <h2 className="font-bold text-3xl text-gray-100 mb-6">Explore All Courses</h2>

      <div className="flex gap-3 max-w-md mb-6">
        <div className="relative flex-1">
          <Input
            placeholder="Search courses by name, category, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button className="pointer-events-none cursor-pointer">
          <Search className="h-4 w-4" />
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {[0, 1, 2, 3, 4, 5].map((item, index) => (
            <Skeleton key={index} className="w-full h-[240px] rounded-xl" />
          ))}
        </div>
      ) : filteredCourseList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredCourseList?.map((course, index) => (
            <CourseCard course={course} key={index}></CourseCard>
          ))}
        </div>
      ) : searchQuery ? (
        <div className="flex flex-col p-10 items-center justify-center border rounded-xl mt-4 bg-secondary">
          <Search className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-bold mb-2">
            No courses found for "{searchQuery}"
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Try adjusting your search terms or browse all available courses
          </p>
          <Button className={"cursor-pointer"} onClick={clearSearch}>
            Clear Search
          </Button>
        </div>
      ) : (
        <div className="flex flex-col p-10 items-center justify-center border rounded-xl mt-4 bg-secondary">
          <Image
            src={"/online-education.png"}
            alt="online-education"
            width={80}
            height={80}
          />
          <h2 className="my-2 text-xl font-bold">No courses available yet</h2>
          <p className="text-sm text-muted-foreground">
            Check back later for new courses
          </p>
        </div>
      )}
    </div>
  );
}

export default Explore;
