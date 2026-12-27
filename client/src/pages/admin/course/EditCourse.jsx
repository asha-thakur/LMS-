import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import CourseTab from './CourseTab'
export const EditCourse = () => {
  return (
    <div className="flex-1">
      <div className='flex justify-between items-center mb-5'>
        <h1 className='font-bold text-xl'>Add detail information regarding the course</h1>
        <Link to="lecture">
          <Button className="hover:text-blue-600" variant='link'>Go to Lectures Page</Button>
        </Link>
      </div>
<CourseTab/>
    </div>
  )
}
export default EditCourse;