import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function EnrollCourseCard({ course, enrollCourse }) {
  const courseJson = course?.courseJson?.course;
  const calculatePerProgress = () => {
    return (
      (enrollCourse?.completedChapters?.length ??
        0 / course?.courseContent?.length) * 100
    );
  };

  const progress = calculatePerProgress();

  return (
    <div className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-300/50 shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transform transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/50 overflow-hidden">
      <div className="relative w-full aspect-video overflow-hidden">
        {course && course.bannerImageUrl ? (
          <Image
            src={course?.bannerImageUrl}
            alt="banner-image"
            width={400}
            height={240}
            className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <Image
            src={"/default-course-placeholder.png"}
            alt="banner-image"
            width={400}
            height={240}
            className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="absolute top-3 right-3 bg-purple-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-semibold shadow-lg">
          {progress}% Complete
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <h2 className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors duration-200">
          {courseJson?.name}
        </h2>
        <p className="line-clamp-3 text-sm text-gray-400">
          {courseJson?.description}
        </p>

        <div className="mt-2">
          <div className="flex justify-between text-sm text-purple-400 font-medium mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-gray-700" />

          <Link href={"/workspace/view-course/" + course?.cid}>
            <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 cursor-pointer group">
              <PlayCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
              Continue Learning
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EnrollCourseCard;
