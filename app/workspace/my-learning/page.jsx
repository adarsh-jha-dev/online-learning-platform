import React from "react";
import EnrollCourseList from "../_components/EnrollCourseList";
import WelcomeBanner from "../_components/WelcomeBanner";
function MyLearning() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 h-screen p-6">
      <WelcomeBanner />
      <EnrollCourseList />
    </div>
  );
}

export default MyLearning;
