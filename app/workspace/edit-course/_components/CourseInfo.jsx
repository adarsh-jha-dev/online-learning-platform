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
      <div className="flex gap-5 justify-between p-5 rounded-2xl shadow">
        <div className="flex flex-col gap-3 flex-1">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-2">
            <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm">
              <Skeleton className="h-6 w-6 rounded-full" />
              <section className="flex-1">
                <Skeleton className="h-4 w-20 mb-2" />
                <Skeleton className="h-4 w-16" />
              </section>
            </div>
            <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm">
              <Skeleton className="h-6 w-6 rounded-full" />
              <section className="flex-1">
                <Skeleton className="h-4 w-20 mb-2" />
                <Skeleton className="h-4 w-16" />
              </section>
            </div>
            <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm">
              <Skeleton className="h-6 w-6 rounded-full" />
              <section className="flex-1">
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-4 w-20" />
              </section>
            </div>
          </div>

          <Skeleton className="h-10 w-64 mt-2" />
        </div>
        <Skeleton className="w-full max-w-[400px] h-[240px] rounded-2xl mt-5 md:mt-0" />
      </div>
    );
  }

  return (
    <div className="flex gap-5 justify-between p-5 rounded-2xl shadow">
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-3xl">{courseLayout?.name}</h2>
        <p className="line-clamp-2 text-gray-500">
          {courseLayout?.description}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm ">
            <Clock className="text-blue-500" />
            <section>
              <h2 className="font-bold">Duration</h2>
              <h2>{formattedDuration()}</h2>
            </section>
          </div>
          <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm ">
            <Book className="text-green-500" />
            <section>
              <h2 className="font-bold">Chapters</h2>
              <h2>{course?.noOfChapters}</h2>
            </section>
          </div>
          <div className="flex gap-5 items-center p-3 rounded-lg shadow-sm ">
            <TrendingUp className="text-red-500" />
            <section>
              <h2 className="font-bold">Difficulty Level</h2>
              <h2 className="capitalize">{courseLayout?.level}</h2>
            </section>
          </div>
        </div>
        {!viewCourse ? (
          <Button
            onClick={generateCourseContent}
            disabled={loading}
            className={"max-w-sm cursor-pointer"}
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Settings className="mr-2" />
            )}
            Generate Course Content
          </Button>
        ) : (
          <Link href={"/course/" + course?.cid}>
            <Button className={"cursor-pointer"}>
              {" "}
              <PlayCircle /> Continue Learning
            </Button>
          </Link>
        )}
      </div>
      {course && course.bannerImageUrl ? (
        <Image
          src={course?.bannerImageUrl}
          alt="banner-image"
          width={400}
          height={240}
          className="w-full max-w-[400px] h-[240px] rounded-2xl mt-5 md:mt-0 object-cover aspect-auto"
        />
      ) : (
        <Image
          src={"/default-course-placeholder.png"}
          alt="banner-image"
          width={400}
          height={240}
          className="w-full max-w-[400px] h-[240px] rounded-2xl mt-5 md:mt-0 object-cover aspect-auto"
        />
      )}
    </div>
  );
};

export default CourseInfo;
