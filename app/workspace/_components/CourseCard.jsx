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
    <div className="shadow rounded-2xl overflow-hidden flex flex-col h-full border-2 border-black bg-gray-200 transform transition-all duration-300 hover:border-purple-600">
      <div className="relative w-full aspect-video">
        {!imageLoaded && (
          <Image
            src="/default-course-placeholder.png"
            alt="Loading..."
            fill
            className="object-cover rounded-t-xl"
          />
        )}
        <Image
          src={bannerUrl}
          alt={course?.name || "Course banner"}
          fill
          className={`object-cover rounded-t-xl transition-opacity duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />
      </div>

      <div className="p-3 flex flex-col gap-3 flex-1">
        <h2 className="font-bold text-lg">{courseJson?.name}</h2>
        <p className="line-clamp-3 text-sm text-gray-500">
          {courseJson?.description}
        </p>
        <div className="flex justify-between items-center mt-auto">
          <h2 className="flex gap-2 items-center text-sm">
            <Book className="text-primary h-5 w-5" />
            {courseJson?.noOfChapters} Chapters
          </h2>

          {course?.courseContent && Object.keys(course.courseContent).length ? (
            <Button
              size="sm"
              className="cursor-pointer hover:bg-purple-700"
              onClick={onEnrollCourse}
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <PlayCircle />
              )}
              Enroll Course
            </Button>
          ) : (
            <Link href={`/workspace/edit-course/${course?.cid}`}>
              <Button size="sm" className="cursor-pointer hover:bg-gray-300" variant="outline">
                <Settings />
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
