"use client";
import React, { useState } from "react";
import WelcomeBanner from "./_components/WelcomeBanner";
import CourseList from "./_components/CourseList";
import EnrollCourseList from "./_components/EnrollCourseList";

const Workspace = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEnrollmentChange = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <WelcomeBanner />
      <EnrollCourseList key={`enroll-${refreshKey}`} />
      <CourseList
        key={`courses-${refreshKey}`}
        onEnrollmentChange={handleEnrollmentChange}
      />
    </div>
  );
};

export default Workspace;
