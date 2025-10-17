import { Button } from "@/components/ui/button";
import axios from "axios";
import { Book, Clock, Loader2, PlayCircle, Settings, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

const CourseInfo = ({ course, viewCourse }) => {
  const courseLayout = course?.courseJson?.course;
  const totalDuration = course?.courseJson?.course.chapters.reduce((total, chapter) => {
  const hours = parseInt(chapter.duration);
  return total + hours;
}, 0);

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
      router.replace('/workspace');
      console.log(result.data);
      toast.success("Course generated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Server side error , Try Again!");
    } finally {
      setLoading(false);
    }
  };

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
              <h2>{totalDuration} Hours</h2>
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
       {!viewCourse ? 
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
         Generate Content
        </Button> : <Link href={"/course/" + course?.cid}><Button> <PlayCircle /> Continue Learning</Button></Link>}
      </div>
      <Image
        src={course?.bannerImageUrl}
        alt="banner-image"
        width={400}
        height={240}
        className="w-full max-w-[400px] h-[240px] rounded-2xl mt-5 md:mt-0 object-cover aspect-auto"
      />
    </div>
  );
};

export default CourseInfo;
