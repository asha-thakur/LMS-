import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from "sonner";
import { useCreateCourseMutation } from '@/features/api/CourseApi';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,

} from "@/components/ui/select"
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
export const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");

  const [createCourse, { data, isLoading, error, isSuccess }] = useCreateCourseMutation();

  const navigate = useNavigate();
  const createCourseHandler = async () => {
    await createCourse({ courseTitle, category });
  };

  // for displaying toast
  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course created successfully.");
      navigate("/admin/course");
    }
  }, [isSuccess, error])

  const getSelectedCategory = (value) => {
    setCategory(value);
  }
  const items = [
    { value: "web-development", label: "Web Development" },
    { value: "data-science", label: "Data Science" },
    { value: "mobile-apps", label: "Mobile Apps" },
    { value: "game-development", label: "Game Development" },
    { value: "cyber-security", label: "Cyber Security" },
  ];
  return (
    <div className='flex-1 mx-10'>
      <div className='mb-4'>
        <h1 className='font-bold text-xl'>Lets add course, add some basic course details for your new course</h1>
        <p className='text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input type="text" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} placeholder="Your Course Name" />
        </div>
      </div>

      <div>
        <Label>Category</Label>

        <Select items={items} onValueChange={getSelectedCategory}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Category</SelectLabel>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

      </div>
      <div className='flex items-center gap-2'>
        <Button variant="outline" onClick={() => navigate("/admin/course")}>Back</Button>
        <Button disabled={isLoading} onClick={createCourseHandler}>
          {
            isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : "Create"
          }
        </Button>
      </div>
    </div>
  )
}
export default AddCourse;