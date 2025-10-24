import { Button } from "@/components/ui/button";
import axios from "axios";
import { Book, LoaderCircle, PlayCircle, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";

const CourseCard = ({ course, onEnrollmentChange }) => {
  const courseJson = course?.courseJson?.course;
  const [loading, setLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const bannerUrl =
    course?.bannerImageUrl && course?.bannerImageUrl.trim() !== ""
      ? course.bannerImageUrl
      : "/default-course-placeholder.png";

  const onEnrollCourse = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/enroll-course", {
        cid: course?.cid,
      });
      if (result.data.resp) {
        toast.warning("Already Enrolled!");
        return;
      }
      toast.success("Enrolled!");
      if (onEnrollmentChange) onEnrollmentChange();
    } catch (e) {
      toast.error("Server side error");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden flex flex-col h-full border border-gray-300/50 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transform transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/50">
      <div className="relative w-full aspect-video overflow-hidden">
        {!imageLoaded && (
          <Image
            src="/default-course-placeholder.png"
            alt="Loading..."
            fill
            className="object-cover"
          />
        )}
        <Image
          src={bannerUrl}
          alt={course?.name || "Course banner"}
          fill
          className={`object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <h2 className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors duration-200">
          {courseJson?.name}
        </h2>
        <p className="line-clamp-3 text-sm text-gray-400">
          {courseJson?.description}
        </p>
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-700/50">
          <div className="flex gap-2 items-center text-sm text-purple-400 font-medium">
            <Book className="h-5 w-5" />
            <span>{courseJson?.noOfChapters} Chapters</span>
          </div>

          {course?.courseContent && Object.keys(course.courseContent).length ? (
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 cursor-pointer"
              onClick={onEnrollCourse}
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="animate-spin h-4 w-4" />
              ) : (
                <PlayCircle className="h-4 w-4" />
              )}
              Enroll Course
            </Button>
          ) : (
            <Link href={`/workspace/edit-course/${course?.cid}`}>
              <Button
                size="sm"
                className="bg-gray-700 hover:bg-gray-600 text-white border border-gray-600 hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
              >
                <Settings className="h-4 w-4" />
                Generate Course
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
