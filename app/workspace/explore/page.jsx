"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Search, X, Compass } from "lucide-react";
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Compass className="h-8 w-8 text-purple-400" />
            <h2 className="font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Explore All Courses
            </h2>
          </div>
          <p className="text-gray-400 text-sm ml-11">
            Discover and enroll in courses that interest you
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex gap-3 max-w-2xl mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search courses by name, category, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 h-11"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results Section */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[0, 1, 2, 3, 4, 5].map((item, index) => (
              <Skeleton
                key={index}
                className="w-full h-[320px] rounded-2xl bg-gray-700/50"
              />
            ))}
          </div>
        ) : filteredCourseList.length > 0 ? (
          <>
            <div className="mb-4 text-sm text-gray-400">
              Showing {filteredCourseList.length}{" "}
              {filteredCourseList.length === 1 ? "course" : "courses"}
              {searchQuery && ` for "${searchQuery}"`}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourseList?.map((course, index) => (
                <CourseCard course={course} key={index} />
              ))}
            </div>
          </>
        ) : searchQuery ? (
          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-2xl p-12 mt-4 shadow-xl">
            <div className="bg-purple-600/10 p-6 rounded-full mb-6">
              <Search className="h-12 w-12 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              No courses found
            </h2>
            <p className="text-gray-400 mb-6 text-center max-w-md">
              We couldn't find any courses matching "{searchQuery}". Try
              adjusting your search terms or browse all available courses.
            </p>
            <Button
              onClick={clearSearch}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-[1.02] cursor-pointer"
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 rounded-2xl p-12 mt-4 shadow-xl">
            <div className="bg-purple-600/10 p-6 rounded-full mb-6">
              <Image
                src={"/online-education.png"}
                alt="online-education"
                width={80}
                height={80}
              />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              No courses available yet
            </h2>
            <p className="text-gray-400">
              Check back later for new courses to explore
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Explore;
