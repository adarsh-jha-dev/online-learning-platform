import React from 'react'
import EditCourse from '../../edit-course/[cid]/page';

export default function ViewCourse() {
  // const {courseId} = useParams();
  return (
    <div>
      <EditCourse viewCourse={true} />
      </div>
  )
}
