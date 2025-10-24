import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import axios from "axios";
import {
  Book,
  Clock,
  Loader2,
  PlayCircle,
  Settings,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

const CourseInfo = ({ course, viewCourse, isLoading = false }) => {
  const courseLayout = course?.courseJson?.course;

  const totalDuration = course?.courseJson?.course.chapters.reduce(
    (total, chapter) => {
      const durationStr = chapter.duration || "";
      const hourMatch = durationStr.match(/(\d+)\s*hour/);
      const minuteMatch = durationStr.match(/(\d+)\s*minute/);

      const hours = hourMatch ? parseInt(hourMatch[1]) : 0;
      const minutes = minuteMatch ? parseInt(minuteMatch[1]) : 0;

      return total + hours + minutes / 60;
    },
    0
  );

  const formattedDuration = () => {
    const hours = Math.floor(totalDuration);
    const minutes = Math.round((totalDuration - hours) * 60);

    if (minutes === 0) {
      return `${hours} ${hours === 1 ? "Hour" : "Hours"}`;
    }
    return `${hours}h ${minutes}m`;
  };

  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  const generateCourseContent = async () => {
    setLoading(true);
    try {
      const result = await axios.post("/api/generate-course-content", {
        cid: course.cid,
        courseJson: courseLayout,
        courseTitle: courseLayout?.name,
      });
      router.replace("/workspace");
      console.log(result.data);
      toast.success("Course generated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Server side error , Try Again!");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50 overflow-hidden">
        <div className="flex flex-col md:flex-row gap-6 p-6">
          <div className="flex flex-col gap-4 flex-1">
            <Skeleton className="h-10 w-3/4 bg-gray-700/50" />
            <Skeleton className="h-5 w-full bg-gray-700/50" />
            <Skeleton className="h-5 w-5/6 bg-gray-700/50" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4"
                >
                  <Skeleton className="h-6 w-6 rounded-full bg-gray-700/50 mb-3" />
                  <Skeleton className="h-4 w-20 bg-gray-700/50 mb-2" />
                  <Skeleton className="h-4 w-16 bg-gray-700/50" />
                </div>
              ))}
            </div>

            <Skeleton className="h-11 w-64 bg-gray-700/50 mt-4" />
          </div>
          <Skeleton className="w-full md:w-[400px] h-[240px] rounded-xl bg-gray-700/50" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50 overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
      <div className="flex flex-col md:flex-row gap-6 p-6">
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            {courseLayout?.name}
          </h2>
          <p className="text-gray-400 leading-relaxed">
            {courseLayout?.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <div className="group bg-gradient-to-br from-blue-600/10 to-blue-500/5 border border-blue-500/30 rounded-xl p-4 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
              <Clock className="text-blue-400 h-6 w-6 mb-2 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="font-bold text-white text-sm mb-1">Duration</h2>
              <h2 className="text-blue-300 font-medium">
                {formattedDuration()}
              </h2>
            </div>

            <div className="group bg-gradient-to-br from-green-600/10 to-green-500/5 border border-green-500/30 rounded-xl p-4 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20">
              <Book className="text-green-400 h-6 w-6 mb-2 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="font-bold text-white text-sm mb-1">Chapters</h2>
              <h2 className="text-green-300 font-medium">
                {course?.noOfChapters}
              </h2>
            </div>

            <div className="group bg-gradient-to-br from-red-600/10 to-red-500/5 border border-red-500/30 rounded-xl p-4 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20">
              <TrendingUp className="text-red-400 h-6 w-6 mb-2 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="font-bold text-white text-sm mb-1">
                Difficulty Level
              </h2>
              <h2 className="text-red-300 font-medium capitalize">
                {courseLayout?.level}
              </h2>
            </div>
          </div>

          {!viewCourse ? (
            <Button
              onClick={generateCourseContent}
              disabled={loading}
              className="max-w-sm bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-[1.02] cursor-pointer mt-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <Settings className="mr-2 h-4 w-4" />
                  Generate Course Content
                </>
              )}
            </Button>
          ) : (
            <Link href={"/course/" + course?.cid}>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-[1.02] cursor-pointer mt-2">
                <PlayCircle className="mr-2 h-4 w-4" />
                Continue Learning
              </Button>
            </Link>
          )}
        </div>

        <div className="relative w-full md:w-[400px] h-[240px] rounded-xl overflow-hidden border border-gray-700/50 shadow-lg group">
          {course && course.bannerImageUrl ? (
            <Image
              src={course?.bannerImageUrl}
              alt="banner-image"
              width={400}
              height={240}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <Image
              src={"/default-course-placeholder.png"}
              alt="banner-image"
              width={400}
              height={240}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>
    </div>
  );
};

export default CourseInfo;
