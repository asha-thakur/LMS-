import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const COURSE_API = "http://localhost:8080/api/v1/";

export const courseApi = createApi({
    reducerPath: "courseApi",
    tagTypes: ["Refetch_Creator_Course"],
    baseQuery: fetchBaseQuery({
        baseUrl: COURSE_API,
        credentials: "include",

    }),
    endpoints: (builder) => ({
        createCourse: builder.mutation({
            query: (courseData) => ({
                url: "/course",
                method: "POST",
                body: courseData,

            }),
            invalidatesTags: ["Refetch_Creator_Course"]
        }),
        getCreatorCourses: builder.query({
            query: () => ({
                url: "/course",
                method: "GET",


            }),
            invalidatesTags: ["Refetch_Creator_Course"]
        }),
    })
})

export const {
    useCreateCourseMutation,
    useGetCreatorCoursesQuery
} = courseApi; 