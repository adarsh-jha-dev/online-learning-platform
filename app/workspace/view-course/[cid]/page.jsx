import React from "react";
import EditCourse from "../../edit-course/[cid]/page";

export default function ViewCourse() {
  return (
    <div>
      <EditCourse viewCourse={true} />
    </div>
  );
}
