import { Button } from "@/components/ui/button";
import axios from "axios";
import { Book, LoaderCircle, PlayCircle, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";

const CourseCard = ({ course }) => {
  const courseJson = course?.courseJson?.course;
  const [loading, setLoading] = useState(false);

  const onEnrollCourse = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/enroll-course", {
        cid: course?.cid,
      });
      if(result.data.resp){
        toast.warning('Already Enrolled!');
        setLoading(false);
        return;
      }
      toast.success("Enrolled!");
      console.log(result.data);
    } catch (e) {
      toast.error("Server side error");
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shodow rounded-2xl">
      <Image
        src={course?.bannerImageUrl}
        alt={course?.name}
        width={400}
        height={300}
        className="w-full aspect-video rounded-t-xl object-cover"
      />
      <div className="p-3 flex flex-col gap-3">
        <h2 className="font-bold text-lg">{courseJson?.name}</h2>
        <p className=" line-clamp-3 text-sm text-gray-400">
          {courseJson?.description}
        </p>
        <div className="flex justify-between items-center">
          <h2 className="flex gap-2 items-center text-sm">
            <Book className="text-primary h-5 w-5" />
            {courseJson?.noOfChapters} Chapters
          </h2>
          {course?.courseContent != {} ? (
            <Button
              size={"sm"}
              className="cursor-pointer"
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
            <Link href={"/workspace/edit-course/" + course?.cid}>
              <Button
                size={"sm"}
                className="cursor-pointer"
                variant={"outline"}
              >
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
