import React, { useState, useEffect } from 'react'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { DialogFooter, DialogHeader } from '@/components/ui/dialog';
import { Label } from '@radix-ui/react-dropdown-menu';
import { Input } from "@/components/ui/input";
import { Loader2 } from 'lucide-react';
import Course from "./Course";
import { useLoadUserQuery, useUpdateUserMutation } from '@/features/api/authApi';
import { toast } from 'sonner';
export const Profile = () => {
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");


  const { data, isLoading, refetch } = useLoadUserQuery();
  const [updateUser, { data: updateUserData, isLoading: updateUserIsLoading, error, isError, isSuccess }] = useUpdateUserMutation(); console.log(data);

  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  }

  const { user } = data || {};

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("profilephoto", profilePhoto);
    await updateUser(formData);

 };

 useEffect(() => {
  if (isSuccess) {
    refetch();
    toast.success(updateUserData?.message || "Profile is successfully.");
  }

  if (isError) {
    toast.error(error?.data?.message || "Profile is not updated.");
  }
}, [updateUserData, error, isSuccess, isError]);
   if (isLoading) return <h1>Profile Loading...</h1>

  return (
    <div className='max-w-4xl mx-auto px-4 my-24' >
      <h1 className='font-bold text-2xl text-center md:text-left'>PROFILE</h1>
      <div className='flex flex-col md:flex-row items-center md:items-start gap-8 my-5'>
        <div className='flex flex-col items-center'>
          <Avatar className="cursor-pointer h-24 w-24 md:h-32 md:w-32">
            <AvatarImage
              src={user?.photoUrl || "https://github.com/shadcn.png"}
              alt="@shadcn"
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
        <div>
          <div className='mb-2'>
            <h1 className='font-semibold text-gray-900 dark:text-gray-100'>
              Name:
              <span className='font-normal text-gray-700 dark:text-gray-300 ml-2'>
                {user?.name}
              </span>
            </h1>
          </div>
          <div className='mb-2'>
            <h1 className='font-semibold text-gray-900 dark:text-gray-100'>
              Email:
              <span className='font-normal text-gray-700 dark:text-gray-300 ml-2'>
                {user?.email}
              </span>
            </h1>
          </div>
          <div className='mb-2'>
            <h1 className='font-semibold text-gray-900 dark:text-gray-100'>
              Roll:
              <span className='font-normal text-gray-700 dark:text-gray-300 ml-2'>
                {user?.role?.toUpperCase()}
              </span>
            </h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button size='sm' className="mt-2">Edit Profile</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid grid-cols-4 items-center gap-4'>
                  <Label>Name</Label>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="cols-span-3" />
                </div>
                <div className='grid grid-cols-4 items-center gap-4'>
                  <Label> Profile Photo</Label>
                  <Input onChange={onChangeHandler} type="file" accept="image/*" className="cols-span-3" />
                </div>
              </div>
              <DialogFooter>

               <Button disabled={updateUserIsLoading} onClick={updateUserHandler}>
  {
    updateUserIsLoading ? (
      <>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Please wait
      </>
    ) : "Save Changes"
  }
</Button>

              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div>
        <h1 className='font-medium text-lg'>Courses you're enrolled in</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5'>

          {user?.enrolledCourses?.length === 0 ? (
            <h1>You haven't enrolled yet</h1>
          ) : (
            user?.enrolledCourses?.map((course, index) => (
              <Course key={course._id || index} course={course} />
            ))
          )}

        </div>
      </div>
    </div>
  );
};
export default Profile;