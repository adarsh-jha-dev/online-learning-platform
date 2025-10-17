"use client"
import AppHeader from '@/app/workspace/_components/AppHeader'
import React, { useEffect, useState } from 'react'
import ChapterListSideBar from '../_components/ChapterListSideBar'
import ChapterContent from '../_components/ChapterContent'
import { useParams } from 'next/navigation'
import axios from 'axios'

export default function Course() {
  const {cid} = useParams();
  const [courseInfo, setCourseInfo] = useState();
  useEffect(() => {
      getEnrolledCourseById();
    }, []);
  
    const getEnrolledCourseById = async () => {
      const result = await axios.get("/api/enroll-course?cid=" + cid);
      console.log(result.data);
      setCourseInfo(result.data);
    };
  return (
    <div>
        <AppHeader hideSidebar={true} />
        <div className='flex gap-10'>
          <ChapterListSideBar courseInfo={courseInfo} />
          <ChapterContent courseInfo={courseInfo} />
        </div>
    </div>
  )
}
