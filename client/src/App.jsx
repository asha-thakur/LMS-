import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { MainLayuot } from "./layout/MainLayuot";
import HeroSection from "./pages/student/HeroSection";
import Login from "./pages/Login";
import { Courses } from "./pages/student/Courses";
import MyLearning from "./pages/student/MyLearning";
import { Profile } from "./pages/student/Profile";
import  Dashboard  from "./pages/dashboard"; 
import AddCourse from "./pages/admin/course/AddCourse";
import { CourseTable } from "./pages/admin/CourseTable";
import Sidebar from "./pages/admin/Sidebar";
import { EditCourse } from "./pages/admin/course/EditCourse";
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayuot />,
    children: [
      {
        index: true,
        element: (
          <>
            <HeroSection />
            <Courses/>
          </>
        ),
      },
      {
        path: "login",
        element: <Login />,
      },
      {
     path:"my-learning",
     element:<MyLearning/>
  },
  {
    path:"profile",
    element:<Profile/>
  },
  {
    path: "dashboard",
    element: <Dashboard/>
  },

// admin routes start from here
{
  path:"admin",
  element:<Sidebar/>,
  children: [
    {
    path: "dashboard",
    element: <Dashboard/>,
    },
    {
      path: "course",
      element: <CourseTable/>,
    },

    {
      path: "course/create",
      element: <AddCourse/>,
    },

     {
      path: "course/:courseId",
      element: <EditCourse/>,
    },

      
    
  ]
}

    ],

  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;