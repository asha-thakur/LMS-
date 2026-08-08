import React from 'react'
import {Card, CardContent } from '@/components/ui/card'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
export const Course = () => {
  return (
    <Card className="Overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
<div className='relative'>
<img
src="https://img-c.udemycdn.com/course/480x270/3873464_403c_3.jpg?w=3840&q=75"
alt="course"
className='w-full h-36 object-cover rounded-t-lg'
/>


</div>
<CardContent className="px-5 py-4 space-y-3">
<h1 className='hover:underline font-bold text-lg truncate'>Nextjs Complete Course in Hindi 2026</h1>
<div className='flex items-center gap-2'>
<div className='flex items-center gap-3'>
<Avatar className="cursor-pointer h-8 w-8">
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <h1 className='font-medium text-sm'>Priya Mernstack</h1>
</div>
<Badge className={"bg-blue-600 text-white px-2 py-1 text-xs rounded-full inline-flex items-center whitespace-nowrap shrink-0"}>
    Advance
</Badge>
</div>
<div className='text-lg font-bold'>
    <span>₹499</span>
</div>
</CardContent>
    </Card>
  );
};
export default Course;