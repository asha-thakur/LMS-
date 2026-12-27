import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React, { useState } from 'react'
import RichTextEditor  from '@/components/RichTextEditor';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const items = [
    { value: "web-development", label: "Web Development" },
    { value: "data-science", label: "Data Science" },
    { value: "mobile-apps", label: "Mobile Apps" },
    { value: "game-development", label: "Game Development" },
    { value: "cyber-security", label: "Cyber Security" },
];
const CourseTab = () => {
    const updateCourseHandler = () => {
console.log(input);
    }
    const isPublished = false;
    const isLoading = false;
    const [input, setInput] = useState({
        courseTitle: '',
        subTitle: '',
        description: '',
        category: '',
        courseLevel: '',
        coursePrice: '',
        courseThumbnail: ''
    });
    const [previewThumbnail, setPreviewThumbnail] = useState(null);
    const navigate = useNavigate();
    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setInput({...input, [name]: value });
    };
    const selectCategory = (value) => {
        setInput({...input, category: value });
    }
    const selectCourseLevel = (value) => {
        setInput({...input, courseLevel: value });
    }
    // get file
    const selectThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({...input, courseThumbnail: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewThumbnail(reader.result);
            };
            reader.readAsDataURL(file);
        }
        }
  return (
    <Card>
        <CardHeader className="flex flex-row justify-between items-center">
            <div>
                <CardTitle>Basic Course Information</CardTitle>
                <CardDescription>
                    Make Changes to your courses here. Click save to save changes.
                </CardDescription>
            </div>
            <div className='flex gap-2'>
                <Button variant="outline">
{
    isPublished ? "Unpublished" : "Publish"
}
                </Button>
                <Button>Remove Course</Button>
            </div>
        </CardHeader>
        <CardContent>
            <div className="space-y-4 mt-5">
<div>
    <Label>CourseTitle</Label>
    <Input
    type="text"
    name="courseTitle"
    value={input.courseTitle}
    onChange={changeEventHandler}
    placeholder="Enter course title"
    />
</div>

<div>
    <Label>SubTitle</Label>
    <Input
    type="text"
    name="SubTitle"
    value={input.SubTitle}
    onChange={changeEventHandler}
    placeholder="Enter course subtitle"
    />
</div>

<div>
    <Label>Description</Label>
    <RichTextEditor input={input} setInput={setInput} />
</div>
<div className="flex items-center gap-5">
    <div>
        <Label>Category</Label>
        <Select onValueChange={selectCategory} value={input.category}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue placeholder="Select category" />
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
    <div>
        <Label>Course Level</Label>
        <Select onValueChange={selectCourseLevel} value={input.courseLevel}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue placeholder="Select course level" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Course Level</SelectLabel>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
    </div>
    <div>
        <Label>Course Price</Label>
        <Input
        type="number"
        name="coursePrice"
        value={input.coursePrice}
        onChange={changeEventHandler}
        placeholder="Enter course price"
        className="w-fit"
        
        />
    
    </div>
    
</div>
<div>
        <Label>Course Thumbnail</Label>
        <Input
        type="file"
        onChange={selectThumbnail}
        accept="image/*"
        className="w-fit"
        />
        {
            previewThumbnail && (
                <img src={previewThumbnail} alt="Preview" className="mt-2 w-48 h-48 object-cover rounded-md" />
            )
        }
    </div>
    <div>
        <Button onClick={()=> navigate("/admin/course")} variant="outline">Cancel</Button>
        <Button disabled={isLoading} onClick={updateCourseHandler} className="ml-2">
            {
                isLoading ? (
                    <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    </>
                ) : (
                "Save Changes"
            )}
        </Button>
    </div>
            </div>
        </CardContent>
    </Card>
  )
}

export default CourseTab;