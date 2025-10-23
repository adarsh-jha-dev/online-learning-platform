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
  return (
    <div className="shadow rounded-2xl border-2 border-black bg-gray-200 transform transition-all duration-300 hover:border-purple-600">
      {course && course.bannerImageUrl ? (
        <Image
          src={course?.bannerImageUrl}
          alt="banner-image"
          width={400}
          height={240}
          className="w-full aspect-video rounded-t-xl object-cover"
        />
      ) : (
        <Image
          src={"/default-course-placeholder.png"}
          alt="banner-image"
          width={400}
          height={240}
          className="w-full aspect-video rounded-t-xl object-cover"
        />
      )}
      <div className="p-3 flex flex-col gap-3">
        <h2 className="font-bold text-lg">{courseJson?.name}</h2>
        <p className=" line-clamp-3 text-sm text-gray-500">
          {courseJson?.description}
        </p>
        <div className="">
          <h2 className="flex justify-between text-sm text-primary font-medium">
            Progress <span>{calculatePerProgress()}%</span>
          </h2>
          <Progress value={calculatePerProgress()} />
          <Link href={"/workspace/view-course/" + course?.cid}>
            <Button className={"w-full mt-3 cursor-pointer"}>
              <PlayCircle /> Continue Learning
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EnrollCourseCard;
